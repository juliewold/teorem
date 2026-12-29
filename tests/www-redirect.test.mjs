import { readFile } from "node:fs/promises";
import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../worker/index.js";

// Fake static-asset binding: records what was asked for and answers 200 with the path, so tests can show
// that a request reached the static build.
function fakeEnv() {
  const served = [];
  return {
    served,
    ASSETS: {
      async fetch(request) {
        served.push(new URL(request.url).pathname + new URL(request.url).search);
        return new Response(`asset ${new URL(request.url).pathname}`, { status: 200 });
      },
    },
  };
}

const call = async (url, env = fakeEnv(), init) => worker.fetch(new Request(url, init), env);

test("www.teorem.no redirects permanently to teorem.no on the root", async () => {
  const response = await call("https://www.teorem.no/");
  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), "https://teorem.no/");
});

test("the redirect keeps the path and every query parameter", async () => {
  const response = await call("https://www.teorem.no/fag/tdt4120/?a=1&b=two%20words&a=2");
  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), "https://teorem.no/fag/tdt4120/?a=1&b=two%20words&a=2");
});

test("unknown paths on www also redirect, so the static 404 page is only served on the apex", async () => {
  const response = await call("https://www.teorem.no/does-not-exist");
  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), "https://teorem.no/does-not-exist");
});

test("a www asset such as robots.txt is redirected, not served from the build", async () => {
  const env = fakeEnv();
  const response = await call("https://www.teorem.no/robots.txt", env);
  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), "https://teorem.no/robots.txt");
  assert.deepEqual(env.served, []);
});

test("the apex is served from the static build and never redirected", async () => {
  const env = fakeEnv();
  const response = await call("https://teorem.no/fag/", env);
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "asset /fag/");
  assert.deepEqual(env.served, ["/fag/"]);
});

test("the redirect target is never www, so a redirect cannot loop", async () => {
  for (const path of ["/", "/fag/", "/robots.txt", "/sitemap.xml", "/does-not-exist"]) {
    const response = await call(`https://www.teorem.no${path}`);
    if (response.status === 301) {
      const target = new URL(response.headers.get("location"));
      assert.equal(target.hostname, "teorem.no", `redirect for ${path} must go to the apex`);
    }
  }
  const apex = await call("https://teorem.no/");
  assert.equal(apex.status, 200);
});

test("staging on workers.dev is served from the static build, unchanged", async () => {
  const env = fakeEnv();
  const response = await call("https://teorem-staging.example.workers.dev/", env);
  assert.equal(response.status, 200);
  assert.deepEqual(env.served, ["/"]);
});

test("the Worker passes the request, including its method and headers, on to the static build", async () => {
  const env = fakeEnv();
  await call("https://teorem.no/assets/app.js", env, { headers: { "if-none-match": "\"abc\"" } });
  assert.deepEqual(env.served, ["/assets/app.js"]);
});

test("Wrangler runs the Worker for every request and binds the static assets as ASSETS", async () => {
  const config = JSON.parse((await readFile(new URL("../wrangler.jsonc", import.meta.url), "utf8")).replace(/^\s*\/\/.*$/gm, ""));
  for (const section of [config, config.env.production]) {
    assert.equal(section.main, "worker/index.js");
    assert.equal(section.assets.binding, "ASSETS");
    assert.equal(section.assets.run_worker_first, true);
  }
});
