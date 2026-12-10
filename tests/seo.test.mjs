import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { publishedSubjects, staticSeo } from "../scripts/seo/pagesPlugin.ts";
import { publicPages } from "../src/seo/pages.ts";
import { appHref, appLocation } from "../src/seo/routing.ts";

test("clean URLs coexist with old catalog, protected and password-recovery links", () => {
  const pages = publicPages(["tdt4120"]);
  assert.equal(appHref("/fag?sok=algoritmer", pages), "/fag/?sok=algoritmer");
  assert.equal(appHref("/fag/tdt4120?fagsok=TDT", pages), "/fag/tdt4120/?fagsok=TDT");
  assert.equal(appHref("/fag/tdt4109", pages), "/#/fag/tdt4109");
  assert.equal(appHref("/fag/tdt4120/notater", pages), "/#/fag/tdt4120/notater");
  const catalog = { pathname: "/fag", search: "?sok=algoritmer", hash: "", state: null };
  assert.deepEqual(appLocation({ ...catalog, pathname: "/fag/index.html" }, pages), catalog);
  assert.deepEqual(appLocation({ ...catalog, pathname: "/", search: "", hash: "#/fag?sok=algoritmer" }, pages), catalog);
  assert.deepEqual(appLocation({
    pathname: "/", search: "", hash: "#/oppdater-passord#access_token=example", state: null,
  }, pages), { pathname: "/oppdater-passord", search: "", hash: "#access_token=example", state: null });
});

test("deployment uses only anonymous publication data and rejects an unavailable source", async t => {
  const env = {
    SEO_FETCH_PUBLICATIONS: "true",
    VITE_SUPABASE_URL: "https://supabase.example",
    VITE_SUPABASE_ANON_KEY: "public-test-key",
  };
  const fetch = t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url.pathname, "/rest/v1/subject_publications");
    assert.equal(url.searchParams.get("is_published"), "eq.true");
    assert.equal(options.headers.apikey, "public-test-key");
    return Response.json([{ subject_id: "tdt4120", is_published: true }]);
  });
  assert.deepEqual(await publishedSubjects({}), []);
  assert.equal(fetch.mock.callCount(), 0);
  assert.deepEqual(await publishedSubjects(env), ["tdt4120"]);
  fetch.mock.mockImplementation(async () => new Response(null, { status: 503 }));
  await assert.rejects(publishedSubjects(env), /503/);
});

test("every sitemap URL has its own static HTML, matching metadata and public copy", async t => {
  const dir = await mkdtemp(join(tmpdir(), "teorem-seo-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  await writeFile(join(dir, "index.html"),
    '<head><!-- seo:head --><title>Teorem</title><!-- /seo:head --></head>' +
    '<div id="root"><!-- seo:body --></div><script src="./assets/index.js"></script>');
  await staticSeo(["tdt4120", "unknown"]).writeBundle({ dir });
  const sitemap = await readFile(join(dir, "sitemap.xml"), "utf8");
  const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]);
  assert.deepEqual(urls, ["https://teorem.no/", "https://teorem.no/fag/", "https://teorem.no/fag/tdt4120/"]);
  for (const url of urls) {
    const html = await readFile(join(dir, new URL(url).pathname, "index.html"), "utf8");
    assert.ok(html.includes(`rel="canonical" href="${url}"`));
    assert.ok(html.includes(`property="og:url" content="${url}"`));
    assert.ok(html.includes('src="/assets/index.js"'));
    assert.match(html, /<h1>[^<]+<\/h1>/);
    assert.doesNotMatch(html, /noindex|tdt4109|unknown/);
    assert.doesNotThrow(() => JSON.parse(html.match(/type="application\/ld\+json">([^<]+)/)[1]));
  }
  assert.match(await readFile(join(dir, "fag/index.html"), "utf8"), /href="\/fag\/tdt4120\/">TDT4120/);
  assert.match(await readFile(join(dir, "robots.txt"), "utf8"), /Sitemap: https:\/\/teorem\.no\/sitemap\.xml/);
  assert.match(await readFile(join(dir, "404.html"), "utf8"), /noindex/);
  await assert.rejects(readFile(join(dir, "fag/tdt4109/index.html")), { code: "ENOENT" });
});
