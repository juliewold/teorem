import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const [, redirectScript] = html.match(/<script>([\s\S]*?)<\/script>/);
const legacyUrl = "https://juliewold.github.io/studienotater/";

function redirectsFor(url) {
  const location = new URL(url);
  const redirects = [];
  location.replace = (destination) => redirects.push(destination);
  runInNewContext(redirectScript, { window: { location }, URLSearchParams });
  return redirects;
}

test("the old homepage redirects to teorem.no", () => {
  assert.deepEqual(redirectsFor(legacyUrl), ["https://teorem.no/"]);
  assert.deepEqual(redirectsFor(legacyUrl + "#/"), ["https://teorem.no/#/"]);
});

test("old subject links retain their full hash route", () => {
  const route = "#/fag/tdt4120/notater?vis=alle";
  assert.deepEqual(redirectsFor(legacyUrl + route), ["https://teorem.no/" + route]);
  assert.deepEqual(
    redirectsFor(legacyUrl + "index.html" + route),
    ["https://teorem.no/" + route],
  );
});

test("Supabase callbacks stay on the origin where they were opened", () => {
  for (const callback of [
    "#access_token=example&refresh_token=example",
    "#/oppdater-passord#access_token=example&refresh_token=example",
    "#/logg-inn?access_token=example",
    "?code=example#/logg-inn",
    "?token_hash=example&type=recovery#/oppdater-passord",
    "#/oppdater-passord#error_code=otp_expired",
  ]) {
    assert.deepEqual(redirectsFor(legacyUrl + callback), [], callback);
  }
});

test("teorem.no, local development and other GitHub Pages paths stay put", () => {
  for (const url of [
    "https://teorem.no/#/fag/tdt4120",
    "http://localhost:5173/studienotater/#/",
    "https://juliewold.github.io/teorem/#/",
  ]) {
    assert.deepEqual(redirectsFor(url), [], url);
  }
});
