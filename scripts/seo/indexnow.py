"""Compare the published SEO documents before deploy and notify after deploy."""

import json
import os
from pathlib import Path
import re
import sys
from urllib.request import Request, urlopen
import xml.etree.ElementTree as ET

SITE = "https://teorem.no"
PUBLIC_URL = re.compile(re.escape(SITE) + r"/(?:fag/(?:[a-z0-9-]+/)?)?")
NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
DIST = Path("dist")


def fetch(url):
    with urlopen(Request(url, headers={"Cache-Control": "no-cache"}), timeout=10) as response:
        if response.geturl() != url:
            raise ValueError("Unexpected redirect while comparing deployments")
        return response.read()


def public_urls(xml):
    root = ET.fromstring(xml)
    if root.tag != NS + "urlset":
        raise ValueError("Unexpected sitemap format")
    urls = {loc.text for loc in root.findall(f"{NS}url/{NS}loc")}
    if SITE + "/" not in urls:
        raise ValueError("Incomplete public sitemap")
    return {url for url in urls if url and PUBLIC_URL.fullmatch(url)}


def page_content(html):
    # Shared Vite bundles also change when only protected lessons change.
    return re.sub(rb'(src|href)="/assets/[^"]+\.(?:js|css)"', b'', html)


def changed_urls(dist, read_live):
    previous = public_urls(read_live(SITE + "/sitemap.xml"))
    current = public_urls((dist / "sitemap.xml").read_bytes())
    changed = previous ^ current
    for url in previous & current:
        built = dist / url[len(SITE) + 1:] / "index.html"
        if page_content(built.read_bytes()) != page_content(read_live(url)):
            changed.add(url)
    return sorted(changed)


def submit(urls):
    if not isinstance(urls, list) or not all(PUBLIC_URL.fullmatch(url) for url in urls):
        raise ValueError("Unexpected URL in deployment output")
    key_file, = (p for p in Path("public").glob("*.txt") if re.fullmatch("[0-9a-f]{32}", p.stem))
    key = key_file.stem
    if key_file.read_text() != key:
        raise ValueError("Invalid verification file")
    for start in range(0, len(urls), 10000):
        batch = urls[start:start + 10000]
        payload = {"host": "teorem.no", "key": key, "urlList": batch}
        request = Request("https://api.indexnow.org/indexnow", data=json.dumps(payload).encode(),
                          headers={"Content-Type": "application/json; charset=utf-8"})
        with urlopen(request, timeout=20) as response:
            if response.status not in (200, 202):
                raise ValueError(f"Unexpected IndexNow status {response.status}")
            print(f"IndexNow received {len(batch)} URLs (HTTP {response.status})")


if __name__ == "__main__":
    if sys.argv[1] == "compare":
        urls = changed_urls(DIST, fetch)
        with open(os.environ["GITHUB_OUTPUT"], "a") as output:
            print("urls=" + json.dumps(urls), file=output)
    elif sys.argv[1] == "submit":
        submit(json.loads(os.environ["CHANGED_URLS"]))
