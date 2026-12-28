// The installable app: manifest and icons, a service worker that stores no content, and updates that lose nothing.
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import vm from "node:vm";
import { JSDOM } from "jsdom";

const {
  createUpdater, fetchDeployedBuild, hasOpenInput, hasUnsavedWork, isSafePage, isSignInAddress,
  RESUME_AFTER_MS, RETRY_AFTER_MS,
} = await import("../src/services/pwa/appUpdate.ts");
const { hasPendingWrites, trackWrites } = await import("../src/services/pwa/pendingWrites.ts");
const { appBuild, createBuildId } = await import("../scripts/pwa/appBuildPlugin.ts");

const file = path => new URL(`../${path}`, import.meta.url);
const read = path => readFileSync(file(path), "utf8");
const manifest = JSON.parse(read("public/manifest.webmanifest"));

function pngSize(path) {
  const bytes = readFileSync(file(path));
  assert.equal(bytes.subarray(1, 4).toString(), "PNG", path);
  return `${bytes.readUInt32BE(16)}x${bytes.readUInt32BE(20)}`;
}

test("the manifest makes an app that opens in its own window from the front page", () => {
  assert.equal(manifest.name, "Teorem");
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.lang, "nb");
  for (const key of ["id", "start_url", "scope"]) assert.equal(manifest[key], "/", key);
});

test("icons exist in the sizes the manifest states, with both ordinary and maskable versions", () => {
  for (const { src, sizes } of manifest.icons) assert.equal(pngSize(`public${src}`), sizes, src);
  for (const purpose of ["any", "maskable"]) {
    assert.deepEqual(manifest.icons.filter(icon => icon.purpose === purpose).map(icon => icon.sizes), ["192x192", "512x512"]);
  }
  assert.equal(pngSize("public/icons/apple-touch-icon.png"), "180x180");
});

test("the page links the manifest and the iPhone icon from the site root", () => {
  const html = read("index.html");
  assert.match(html, /<link rel="manifest" href="\/manifest\.webmanifest" crossorigin="use-credentials" \/>/);
  assert.match(html, /<link rel="apple-touch-icon" href="\/icons\/apple-touch-icon\.png" \/>/);
});

test("the version file and the service worker are never cached by the host", () => {
  const headers = read("public/_headers");
  assert.match(headers, /^\/sw\.js\n {2}Cache-Control: no-cache$/m);
  assert.match(headers, /^\/version\.json\n {2}Cache-Control: no-store$/m);
});

// ---- Service worker ----

const ORIGIN = "https://teorem.no";

/** Runs public/sw.js with a fake network and fake caches, and records everything it fetches and stores. */
function worker({ online = true } = {}) {
  const listeners = {};
  const stored = new Map();
  const fetched = [];
  const network = { online };
  const cacheFor = name => {
    if (!stored.has(name)) stored.set(name, new Map());
    const entries = stored.get(name);
    return { put: async (key, response) => { entries.set(key, response); } };
  };
  const caches = {
    open: async name => cacheFor(name),
    keys: async () => [...stored.keys()],
    delete: async name => stored.delete(name),
    match: async (key, { cacheName }) => stored.get(cacheName)?.get(key)?.clone(),
  };
  const revalidated = [];
  const fetch = async (input, init) => {
    const path = typeof input === "string" ? input : new URL(input.url).pathname;
    fetched.push(path);
    if (init?.cache === "no-cache") revalidated.push(path);
    if (!network.online) throw new TypeError("offline");
    return new Response(`network ${path}`);
  };
  const self = {
    location: { origin: ORIGIN },
    addEventListener: (type, listener) => { listeners[type] = listener; },
    skipWaiting: async () => {},
    clients: { claim: async () => {} },
  };
  vm.runInNewContext(read("public/sw.js"), { self, caches, fetch, Response, URL });
  const lifecycle = async type => {
    let done;
    listeners[type]({ waitUntil: promise => { done = promise; } });
    await done;
  };
  const request = async (path, { method = "GET", mode = "cors" } = {}) => {
    let answer;
    listeners.fetch({ request: { url: new URL(path, ORIGIN).href, method, mode }, respondWith: response => { answer = response; } });
    return answer && await (await answer).text();
  };
  const cachedPaths = () => [...stored.values()].flatMap(entries => [...entries.keys()]);
  return { lifecycle, request, cachedPaths, fetched, revalidated, network, stored };
}

test("installing stores only the offline page and its icon", async () => {
  const sw = worker();
  await sw.lifecycle("install");
  assert.deepEqual(sw.cachedPaths(), ["/offline.html", "/icons/icon-192.png"]);
});

test("course content, application code and API requests are left to the browser and never stored", async () => {
  const sw = worker();
  await sw.lifecycle("install");
  const before = sw.cachedPaths();
  for (const path of [
    "/assets/index-abc.js", "/assets/forelesning-1-abc.js", "/assets/index-abc.css", "/version.json", "/tdt4160/figur.png",
    "https://project.supabase.co/rest/v1/notes", "https://project.supabase.co/auth/v1/user",
    "https://project.supabase.co/storage/v1/object/sign/pdfs/a.pdf",
  ]) assert.equal(await sw.request(path), undefined, path);
  assert.equal(await sw.request("/fag/tdt4120/", { method: "POST", mode: "navigate" }), undefined);
  assert.deepEqual(sw.cachedPaths(), before);
});

test("pages always come from the network, checked against the server, and are not stored", async () => {
  const sw = worker();
  await sw.lifecycle("install");
  assert.equal(await sw.request("/fag/tdt4120/", { mode: "navigate" }), "network /fag/tdt4120/");
  assert.deepEqual(sw.revalidated, ["/fag/tdt4120/"]);
  assert.deepEqual(sw.cachedPaths(), ["/offline.html", "/icons/icon-192.png"]);
});

test("without a network a page shows the offline message", async () => {
  const sw = worker();
  await sw.lifecycle("install");
  sw.network.online = false;
  assert.equal(await sw.request("/min-side", { mode: "navigate" }), "network /offline.html");
});

test("activating removes this app's older caches and nothing else", async () => {
  const sw = worker();
  sw.stored.set("teorem-shell-old", new Map());
  sw.stored.set("something-else", new Map());
  await sw.lifecycle("install");
  await sw.lifecycle("activate");
  assert.deepEqual([...sw.stored.keys()].sort(), ["something-else", "teorem-shell-__APP_BUILD__"]);
});

// ---- Build number ----

test("every build gets its own number, in version.json and in the service worker", async () => {
  assert.match(createBuildId("0123456789abcdef", 36 ** 3), /^01234567-1000$/);
  assert.match(createBuildId("", 1), /^local-/);
  const dir = mkdtempSync(join(tmpdir(), "teorem-pwa-"));
  try {
    writeFileSync(join(dir, "sw.js"), read("public/sw.js"));
    await appBuild("abc-1").writeBundle({ dir });
    assert.deepEqual(JSON.parse(readFileSync(join(dir, "version.json"), "utf8")), { build: "abc-1" });
    assert.match(readFileSync(join(dir, "sw.js"), "utf8"), /const BUILD = "abc-1";/);
    assert.ok(!existsSync(join(dir, "missing")));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

// ---- When the app may reload ----

test("only pages without the user's work may be reloaded", () => {
  for (const path of ["/", "/min-side", "/fag", "/fag/", "/fag/tdt4120", "/fag/tdt4120/", "/fag/tdt4120/pensum", "/personvern"]) {
    assert.ok(isSafePage(path), path);
  }
  for (const path of [
    "/fag/tdt4120/eksamen", "/fag/tdt4120/eksamen/forsok/abc", "/fag/tdt4120/eksamen/database/1/exam", "/fag/tdt4109/forelesninger/1",
    "/fag/tdt4120/notater/abc", "/fag/tdt4120/oppgaver", "/fag/tdt4120/flashcards", "/fag/tdt4120/mine-notater/1", "/mine-notater",
    "/logg-inn", "/registrer", "/oppdater-passord", "/innstillinger", "/kalender", "/admin/notater", "/programmering/js/1", "/en-ny-side",
  ]) assert.ok(!isSafePage(path), path);
});

test("a sign-in answer in the address blocks a reload", () => {
  assert.ok(isSignInAddress("https://teorem.no/#access_token=x&type=recovery"));
  assert.ok(isSignInAddress("https://teorem.no/?code=x"));
  assert.ok(!isSignInAddress("https://teorem.no/#/fag/tdt4120?fra=din-side"));
});

test("unsaved work that warns before closing also stops a reload", () => {
  const target = new EventTarget();
  assert.equal(hasUnsavedWork(target), false);
  const warn = event => event.preventDefault();
  target.addEventListener("beforeunload", warn);
  assert.equal(hasUnsavedWork(target), true);
});

test("an open dialog or a field in use stops a reload", () => {
  const check = body => hasOpenInput(new JSDOM(`<body>${body}</body>`).window.document);
  assert.equal(check('<input type="search"><dialog>closed</dialog><input type="checkbox" checked>'), false);
  assert.equal(check("<dialog open>Logg inn</dialog>"), true);
  assert.equal(check('<input type="search" value="algoritmer">'), true);
  assert.equal(check("<textarea>utkast</textarea>"), true);
  const { document } = new JSDOM("<body><input></body>").window;
  document.querySelector("input").focus();
  assert.equal(hasOpenInput(document), true);
});

test("writes are counted until they are answered, reads are not", async () => {
  let answer;
  const send = trackWrites(() => new Promise((resolve, reject) => { answer = { resolve, reject }; }));
  send("/rest/v1/notes");
  assert.equal(hasPendingWrites(), false);
  answer.resolve();
  const saved = send("/rest/v1/notes", { method: "POST" });
  assert.equal(hasPendingWrites(), true);
  answer.resolve("ok");
  assert.equal(await saved, "ok");
  assert.equal(hasPendingWrites(), false);
  const failed = send(new Request("https://example.invalid/", { method: "DELETE" }));
  assert.equal(hasPendingWrites(), true);
  answer.reject(new Error("no network"));
  await assert.rejects(failed);
  assert.equal(hasPendingWrites(), false);
});

test("a broken or missing version file means no update", async () => {
  assert.equal(await fetchDeployedBuild(async () => new Response('{"build":"b"}')), "b");
  assert.equal(await fetchDeployedBuild(async () => new Response("<html>", { status: 200 })), null);
  assert.equal(await fetchDeployedBuild(async () => new Response("", { status: 404 })), null);
  assert.equal(await fetchDeployedBuild(async () => { throw new TypeError("offline"); }), null);
});

function updater({ deployed = "new", quiet = true } = {}) {
  const state = { deployed, quiet, reloads: 0, time: 0 };
  const stored = new Map();
  const storage = { getItem: key => stored.get(key) ?? null, setItem: (key, value) => stored.set(key, value) };
  const make = () => createUpdater({
    current: "old",
    fetchBuild: async () => state.deployed,
    isQuiet: () => state.quiet,
    reload: () => { state.reloads += 1; },
    storage,
    now: () => state.time,
  });
  return { state, make, app: make() };
}

test("a new version is loaded when the user leaves a page without work on it", async () => {
  const { app, state } = updater();
  app.navigate("/", "/fag");
  assert.equal(state.reloads, 0, "not before a new version is known");
  await app.check();
  assert.equal(state.reloads, 0, "a check alone never reloads");
  app.navigate("/fag", "/fag/tdt4120");
  assert.equal(state.reloads, 1);
});

test("an exam in progress and other work pages are never reloaded", async () => {
  const { app, state } = updater();
  await app.check();
  app.navigate("/fag/tdt4120/eksamen/forsok/abc", "/fag/tdt4120");
  app.navigate("/fag/tdt4120/notater/abc", "/");
  await app.resume(RESUME_AFTER_MS * 100, () => "/fag/tdt4120/eksamen/forsok/abc");
  assert.equal(state.reloads, 0);
});

test("unsaved work or a save on its way postpones the update", async () => {
  const { app, state } = updater({ quiet: false });
  await app.check();
  app.navigate("/", "/fag");
  await app.resume(RESUME_AFTER_MS, () => "/");
  assert.equal(state.reloads, 0);
  state.quiet = true;
  app.navigate("/fag", "/");
  assert.equal(state.reloads, 1);
});

test("returning to the app loads the new version only after a longer pause", async () => {
  const { app, state } = updater();
  await app.resume(RESUME_AFTER_MS - 1, () => "/min-side");
  assert.equal(state.reloads, 0);
  await app.resume(RESUME_AFTER_MS, () => "/min-side");
  assert.equal(state.reloads, 1);
});

test("the same version is not reloaded again and again when the host still serves the old one", async () => {
  const { app, make, state } = updater();
  await app.check();
  app.navigate("/", "/fag");
  const afterReload = make();
  await afterReload.check();
  afterReload.navigate("/", "/fag");
  assert.equal(state.reloads, 1);
  state.time = RETRY_AFTER_MS;
  afterReload.navigate("/fag", "/");
  assert.equal(state.reloads, 2);
});

test("nothing happens while the deployed version is the running one or cannot be read", async () => {
  for (const deployed of ["old", null]) {
    const { app, state } = updater({ deployed });
    await app.resume(RESUME_AFTER_MS, () => "/");
    app.navigate("/", "/fag");
    assert.equal(state.reloads, 0, String(deployed));
  }
});
