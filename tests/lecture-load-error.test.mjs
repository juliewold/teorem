// A lecture page whose code cannot be downloaded shows an error with a retry, not an endless loading placeholder.
// Renders the page in jsdom with a stub for the lecture modules. No network calls.
import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { registerHooks } from "node:module";
import { existsSync, readFileSync } from "node:fs";
import ts from "typescript";
import { JSDOM } from "jsdom";

const fixture = name => new URL(`./fixtures/${name}`, import.meta.url).href;

registerHooks({
  resolve(specifier, context, next) {
    // The route's own download of the page fails. The tests import the page directly.
    if (context.parentURL?.endsWith("/LazyForelesningerPage.tsx") && specifier === "./ForelesningerPage") {
      throw new TypeError("Failed to fetch dynamically imported module");
    }
    if (specifier.endsWith("lib/supabase")) return next(fixture("exam-hub-supabase-stub.mjs"), context);
    if (specifier.endsWith("services/subjects/lectureApps")) return next(fixture("lecture-apps-stub.mjs"), context);
    if (specifier.endsWith(".css")) return next(fixture("empty-module.mjs"), context);
    if (specifier.startsWith(".")) {
      for (const extension of [".ts", ".tsx"]) {
        const url = new URL(`${specifier}${extension}`, context.parentURL);
        if (existsSync(url)) return next(url.href, context);
      }
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (!/\.tsx?$/.test(url)) return next(url, context);
    const { outputText } = ts.transpileModule(readFileSync(new URL(url), "utf8"), {
      fileName: url,
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
    });
    return { format: "module", source: outputText.replaceAll("import.meta.env", "({})"), shortCircuit: true };
  },
});

const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: "https://teorem.test/" });
// jsdom does not allow window.location.reload to be replaced, so the page gets a window with its own location.
let reloads = 0;
const pageWindow = new Proxy(dom.window, {
  get: (target, name) => name === "location" ? { reload: () => { reloads += 1; } } : Reflect.get(target, name, target),
});
for (const key of ["document", "HTMLElement", "Element", "Node", "localStorage", "MutationObserver"]) {
  Object.defineProperty(globalThis, key, { value: dom.window[key], configurable: true, writable: true });
}
Object.defineProperty(globalThis, "window", { value: pageWindow, configurable: true, writable: true });
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const { act, createElement: h, Suspense } = await import("react");
const { createRoot } = await import("react-dom/client");
const { MemoryRouter, Routes, Route, useNavigate } = await import("react-router-dom");
const { ForelesningerPage } = await import("../src/pages/subjects/ForelesningerPage/ForelesningerPage.tsx");
const { LazyForelesningerPage } = await import("../src/pages/subjects/ForelesningerPage/LazyForelesningerPage.tsx");

const lectureApp = { rootClassName: () => "lecture", lectureTitle: () => undefined, Page: () => h("p", null, "Innholdet i forelesningen") };
const failedImport = () => Promise.reject(new TypeError("Failed to fetch dynamically imported module"));
const settle = () => act(async () => { await new Promise(resolve => setTimeout(resolve, 20)); });

let root;
let navigate;
let container;
let unhandled;
const onUnhandled = reason => unhandled.push(reason);
const logError = console.error;

function Harness({ page }) {
  navigate = useNavigate();
  return h(Routes, null, h(Route, {
    path: "/fag/:subjectId/forelesninger/*",
    element: h(Suspense, { fallback: h("p", null, "Laster siden") }, h(page)),
  }));
}

async function open(page) {
  await act(async () => {
    root.render(h(MemoryRouter, { initialEntries: ["/fag/tdt4120/forelesninger/1"] }, h(Harness, { page })));
  });
  await settle();
}

function assertErrorWithRetry() {
  assert.match(container.querySelector('[role="alert"]')?.textContent ?? "", /Kunne ikke laste forelesningen/);
  assert.equal(container.querySelector('[role="status"]'), null, "the loading placeholder is gone");
  const retry = [...container.querySelectorAll("button")].find(button => button.textContent === "Prøv igjen");
  assert.ok(retry, "there is a retry button");
  retry.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true }));
  assert.equal(reloads, 1, "the retry reloads the page");
}

beforeEach(() => {
  reloads = 0;
  unhandled = [];
  process.on("unhandledRejection", onUnhandled);
  console.error = () => {}; // The page logs the expected error.
  container = document.getElementById("root");
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  console.error = logError;
  process.off("unhandledRejection", onUnhandled);
});

test("a lecture module that fails to download shows an error with a retry", async () => {
  globalThis.__loadLectureApp = failedImport;
  await open(ForelesningerPage);
  assertErrorWithRetry();
  assert.deepEqual(unhandled, []);
});

test("a lecture page that fails to download shows the same error", async () => {
  await open(LazyForelesningerPage);
  assertErrorWithRetry();
});

test("the loading placeholder is shown until the lecture is loaded", async () => {
  let finish;
  globalThis.__loadLectureApp = () => new Promise(resolve => { finish = () => resolve(lectureApp); });
  await open(ForelesningerPage);
  assert.equal(container.querySelector('[role="status"]')?.textContent, "Laster forelesningen");
  assert.equal(container.querySelector('[role="alert"]'), null);
  finish();
  await settle();
  assert.equal(container.textContent, "Innholdet i forelesningen");
});

test("an error in one subject does not follow the reader to another", async () => {
  globalThis.__loadLectureApp = subjectId => subjectId === "tdt4120" ? failedImport() : Promise.resolve(lectureApp);
  await open(ForelesningerPage);
  assert.ok(container.querySelector('[role="alert"]'));
  await act(async () => navigate("/fag/tdt4160/forelesninger/1"));
  await settle();
  assert.equal(container.textContent, "Innholdet i forelesningen");
});
