import { readFile } from "node:fs/promises";
import { test } from "node:test";
import assert from "node:assert/strict";

const read = path => readFile(new URL(`../${path}`, import.meta.url), "utf8");

// wrangler.jsonc has comments, so strip whole-line comments before parsing.
const config = JSON.parse((await read("wrangler.jsonc")).replace(/^\s*\/\/.*$/gm, ""));

test("Cloudflare Workers serves the Vite build from dist as static assets", () => {
  assert.equal(config.assets.directory, "./dist");
  assert.equal(config.assets.html_handling, "auto-trailing-slash");
  assert.equal(config.assets.not_found_handling, "404-page");
});

test("preview URLs stay disabled, so only the protected workers.dev address serves the staging site", () => {
  assert.equal(config.preview_urls, false);
  assert.equal(config.workers_dev, true);
});

test("security headers are set for every path and keep the existing CI-checked build", async () => {
  const headers = await read("public/_headers");
  assert.match(headers, /^\/\*$/m);
  assert.match(headers, /X-Content-Type-Options: nosniff/);
  assert.match(headers, /X-Frame-Options: DENY/);
  assert.match(headers, /Referrer-Policy: strict-origin-when-cross-origin/);
});

test("staging deploy runs the existing checks and checks the Access gate before upload", async () => {
  const workflow = await read(".github/workflows/deploy-staging.yml");
  assert.match(workflow, /uses: \.\/\.github\/workflows\/checks\.yml/);
  assert.match(workflow, /on:\n {2}workflow_dispatch:/);
  const gate = workflow.indexOf("verify-access-gate.sh");
  const upload = workflow.indexOf("cloudflare/wrangler-action");
  assert.ok(gate > 0 && upload > gate, "the Access gate must run before the upload step");
});

test("production keeps deploying to GitHub Pages and is not touched by the staging workflow", async () => {
  const pages = await read(".github/workflows/deploy.yml");
  assert.match(pages, /Deploy to GitHub Pages/);
  assert.match(pages, /branches:\n {6}- main/);
});

test("production is a separate Worker on the public domains, with workers.dev and preview URLs off", () => {
  const production = config.env.production;
  assert.equal(production.name, "teorem");
  assert.equal(production.workers_dev, false);
  assert.equal(production.preview_urls, false);
  assert.deepEqual(production.routes.map(route => route.pattern), ["teorem.no", "www.teorem.no"]);
  assert.ok(production.routes.every(route => route.custom_domain === true));
  assert.equal(production.assets.directory, "./dist");
  assert.equal(production.assets.not_found_handling, "404-page");
});

test("production deploy cannot run until the repository owner enables it; no environment rules are needed", async () => {
  const workflow = await read(".github/workflows/deploy-production.yml");
  assert.match(workflow, /vars\.PRODUCTION_CLOUDFLARE_ENABLED == 'true'/);
  assert.doesNotMatch(workflow, /environment:/);
  assert.match(workflow, /--env production/);
  assert.doesNotMatch(workflow, /\bSTAGING_/);
});

test("the production build uses the production Supabase secrets, never the staging ones", async () => {
  const workflow = await read(".github/workflows/deploy-production.yml");
  assert.match(workflow, /VITE_SUPABASE_URL: \$\{\{ secrets\.VITE_SUPABASE_URL \}\}/);
  assert.match(workflow, /VITE_SUPABASE_ANON_KEY: \$\{\{ secrets\.VITE_SUPABASE_ANON_KEY \}\}/);
});
