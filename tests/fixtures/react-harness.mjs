// Lets a Node test import the app's TS and TSX files and render them in jsdom, with the in-memory database.
// Import this file before any file from src.
import { registerHooks } from "node:module";
import { existsSync, readFileSync } from "node:fs";
import ts from "typescript";
import { JSDOM } from "jsdom";

const databaseUrl = new URL("./memory-supabase.mjs", import.meta.url).href;
const emptyUrl = new URL("./empty-module.mjs", import.meta.url).href;

registerHooks({
  resolve(specifier, context, next) {
    if (/lib\/supabase(\.ts)?$/.test(specifier)) return next(databaseUrl, context);
    if (/\.(css|png|svg)$/.test(specifier)) return next(emptyUrl, context);
    if (specifier.startsWith(".")) {
      for (const extension of [".ts", ".tsx"]) {
        const url = new URL(`${specifier}${extension}`, context.parentURL);
        if (existsSync(url)) return next(url.href, context);
      }
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (!url.endsWith(".ts") && !url.endsWith(".tsx")) return next(url, context);
    const { outputText } = ts.transpileModule(readFileSync(new URL(url), "utf8"), {
      fileName: url,
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
    });
    return { format: "module", source: outputText.replaceAll("import.meta.env", "({})"), shortCircuit: true };
  },
});

const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: "https://teorem.test/" });
for (const key of ["window", "document", "HTMLElement", "Element", "Node", "localStorage", "MutationObserver"]) {
  Object.defineProperty(globalThis, key, { value: dom.window[key] ?? dom.window, configurable: true, writable: true });
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const React = await import("react");
const { createRoot } = await import("react-dom/client");
const { AuthContext } = await import("../../src/context/AuthContext/AuthContext.tsx");

export const { act, createElement: h } = React;
export const page = () => document.getElementById("root");
export const wait = (ms = 0) => act(async () => { await new Promise(resolve => setTimeout(resolve, ms)); });

let root;
/** Renders an element for a user. Call again to render with new props or another user. */
export async function render(element, user) {
  root ??= createRoot(page());
  const auth = { user, role: "user", isAdmin: false, canEditCourseContent: false, isLoading: false, signOut: async () => {} };
  await act(async () => { root.render(h(AuthContext.Provider, { value: auth }, element)); });
}
export async function unmount() {
  await act(async () => { root?.unmount(); });
  root = undefined;
}

export const button = (name) => [...page().querySelectorAll("button")]
  .find(item => (item.getAttribute("aria-label") ?? item.textContent).trim() === name);
export const click = (target) => act(async () => { target.click(); });

/** A promise that a test resolves when it wants a delayed request to continue. */
export function gate() {
  let open;
  const promise = new Promise(resolve => { open = resolve; });
  return { promise, open: async () => { open(); await wait(); } };
}
