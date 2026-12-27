// Navigation phase 1: safe Google return addresses, the logo, and where the global private notes entry lives.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const store = new Map();
globalThis.sessionStorage = {
  getItem: key => (store.has(key) ? store.get(key) : null),
  setItem: (key, value) => store.set(key, String(value)),
  removeItem: key => store.delete(key),
};
const { internalReturnPath } = await import("../src/seo/routing.ts");
const { GOOGLE_RETURN_KEY, rememberGoogleSignInReturn, takeGoogleSignInReturn, clearGoogleSignInReturn } =
  await import("../src/services/auth/googleSignInReturn.ts");
const read = path => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("internal return addresses are accepted in clean and legacy form", () => {
  for (const path of ["/", "/min-side", "/fag/tdt4120/notater", "/fag/tdt4120?fra=din-side", "/#/fag/tdt4109", "/fag/tdt4120/notater/abc-1"]) {
    assert.equal(internalReturnPath(path), path, path);
  }
});

test("external, protocol-relative, malformed and sign-in addresses are refused", () => {
  const refused = [
    "https://evil.example/", "http://teorem.no/min-side", "//evil.example", "/\\evil.example", "javascript:alert(1)",
    "min-side", "", " /min-side", "/min side", "/min-side\n", "/logg-inn", "/registrer", "/glemt-passord",
    "/logg-inn?from=x", "/#/logg-inn", "/#/registrer", "/" + "a".repeat(600), null, undefined, 42, {},
  ];
  for (const value of refused) assert.equal(internalReturnPath(value), null, String(value));
});

test("a stored Google return goes to its address once, then is gone", () => {
  rememberGoogleSignInReturn("/fag/tdt4120?fra=din-side", 1_000);
  assert.equal(takeGoogleSignInReturn(2_000), "/fag/tdt4120?fra=din-side");
  assert.equal(takeGoogleSignInReturn(2_000), null);
});

test("without a stored address the sign-in goes to Min side", () => {
  rememberGoogleSignInReturn(undefined, 1_000);
  assert.equal(takeGoogleSignInReturn(2_000), "/min-side");
  rememberGoogleSignInReturn("https://evil.example/", 1_000);
  assert.equal(takeGoogleSignInReturn(2_000), "/min-side");
});

test("a tampered stored address is validated again on return", () => {
  store.set(GOOGLE_RETURN_KEY, JSON.stringify({ path: "//evil.example", startedAt: 1_000 }));
  assert.equal(takeGoogleSignInReturn(2_000), "/min-side");
  store.set(GOOGLE_RETURN_KEY, "not json");
  assert.equal(takeGoogleSignInReturn(2_000), null);
  store.set(GOOGLE_RETURN_KEY, JSON.stringify({ path: "/min-side" }));
  assert.equal(takeGoogleSignInReturn(2_000), null);
});

test("an abandoned Google attempt does not redirect a later sign-in", () => {
  rememberGoogleSignInReturn("/fag/tdt4120", 1_000);
  assert.equal(takeGoogleSignInReturn(1_000 + 16 * 60 * 1000), null);
  rememberGoogleSignInReturn("/fag/tdt4120", 1_000);
  clearGoogleSignInReturn();
  assert.equal(takeGoogleSignInReturn(2_000), null);
});

test("the logo always links to the front page", () => {
  const navbar = read("src/components/layout/Navbar/Navbar.tsx");
  assert.equal(navbar.match(/className="app-brand"/g).length, 2);
  assert.equal(navbar.match(/<Link to="\/" className="app-brand"/g).length, 2);
  assert.ok(!navbar.includes('user ? "/min-side" : "/"} className="app-brand"'));
});

test("the global private notes entry is in the admin area, not the top bar", () => {
  const navbar = read("src/components/layout/Navbar/Navbar.tsx");
  const admin = read("src/pages/admin/AdminPage/AdminPage.tsx");
  assert.ok(!navbar.includes('to="/mine-notater"'));
  assert.ok(admin.includes('to="/mine-notater"'));
  assert.ok(read("src/App.tsx").includes('["/mine-notater", "/fag/:subjectId/mine-notater"]'), "existing route kept");
  assert.ok(read("src/components/notes/NotesLayout/NotesLayout.tsx").includes('"Mine notater"'), "subject tabs kept");
});

test("the Google return handler is mounted inside the router and auth provider", () => {
  assert.ok(read("src/App.tsx").includes("<GoogleSignInReturn />"));
});
