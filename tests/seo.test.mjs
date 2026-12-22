import assert from "node:assert/strict";
import { mkdtemp, readFile, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { build } from "vite";
import { publishedSubjects, staticSeo } from "../scripts/seo/pagesPlugin.ts";
import { subjects } from "../src/subjects/registry.ts";
import { publicPages } from "../src/seo/pages.ts";
import { appHref, appLocation } from "../src/seo/routing.ts";

test("each catalog entry has distinct search metadata and retains its visible introduction", () => {
  const pages = publicPages(subjects.map(subject => subject.id));
  assert.equal(pages.length, subjects.length + 2);
  for (const field of ["title", "description"]) {
    assert.equal(new Set(pages.map(page => page[field])).size, pages.length);
  }
  for (const subject of subjects) {
    const page = pages.find(item => item.path === `/fag/${subject.id}/`);
    assert.ok(page.title.includes(subject.code));
    assert.equal(page.heading, `${subject.code} – ${subject.name}`);
    assert.equal(page.introduction, subject.description);
    assert.equal(page.description, subject.seoDescription);
    assert.notEqual(page.description, page.introduction);
  }
});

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

const publicationEnv = {
  SEO_FETCH_PUBLICATIONS: "true",
  VITE_SUPABASE_URL: "https://supabase.example",
  VITE_SUPABASE_ANON_KEY: "public-test-key",
};

test("deployment uses only anonymous publication data and rejects an unavailable source", async t => {
  const fetch = t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url.pathname, "/rest/v1/subject_publications");
    assert.equal(url.searchParams.get("is_published"), "eq.true");
    assert.equal(options.headers.apikey, "public-test-key");
    return Response.json([{ subject_id: "tdt4120", is_published: true }]);
  });
  assert.deepEqual(await publishedSubjects({}), []);
  assert.equal(fetch.mock.callCount(), 0);
  assert.deepEqual(await publishedSubjects(publicationEnv), ["tdt4120"]);
  fetch.mock.mockImplementation(async () => new Response(null, { status: 503 }));
  await assert.rejects(publishedSubjects(publicationEnv), /503/);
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

test("publishing and unpublishing a subject creates and removes its SEO output on rebuild", async t => {
  const dir = await mkdtemp(join(tmpdir(), "teorem-seo-rebuild-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  await writeFile(join(dir, "index.html"),
    '<!doctype html><html><head><!-- seo:head --><title>Teorem</title><!-- /seo:head --></head>' +
    '<body><div id="root"><!-- seo:body --></div></body></html>');

  let published = true;
  t.mock.method(globalThis, "fetch", async () => Response.json([
    { subject_id: "tma4412", is_published: true },
    ...(published ? [{ subject_id: "tdt4120", is_published: true }] : []),
  ]));
  const rebuild = async () => build({
    root: await realpath(dir),
    configFile: false,
    logLevel: "silent",
    plugins: [staticSeo(await publishedSubjects(publicationEnv))],
  });

  const sitemap = join(dir, "dist/sitemap.xml");
  const catalog = join(dir, "dist/fag/index.html");
  const overview = join(dir, "dist/fag/tdt4120/index.html");
  await rebuild();
  assert.match(await readFile(sitemap, "utf8"), /<loc>https:\/\/teorem\.no\/fag\/tdt4120\/<\/loc>/);
  assert.match(await readFile(catalog, "utf8"), /href="\/fag\/tdt4120\/"/);
  assert.match(await readFile(overview, "utf8"), /rel="canonical" href="https:\/\/teorem\.no\/fag\/tdt4120\/"/);

  published = false;
  await rebuild();
  assert.doesNotMatch(await readFile(sitemap, "utf8"), /tdt4120/i);
  assert.doesNotMatch(await readFile(catalog, "utf8"), /tdt4120/i);
  await assert.rejects(readFile(overview), { code: "ENOENT" });
  assert.match(await readFile(sitemap, "utf8"), /<loc>https:\/\/teorem\.no\/fag\/tma4412\/<\/loc>/);
  assert.match(await readFile(catalog, "utf8"), /href="\/fag\/tma4412\/"/);
  assert.match(await readFile(join(dir, "dist/fag/tma4412/index.html"), "utf8"), /TMA4412/);
});
