// Every address that matches no route must show a page, also behind the hash.
import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { createRoutesFromElements, matchRoutes, Route } from "react-router-dom";
import { createElement as h } from "react";
import { appLocation } from "../src/seo/routing.ts";

const source = readFileSync(new URL("../src/App.tsx", import.meta.url), "utf8");
const paths = [...source.matchAll(/<Route\s+path="([^"]+)"/g)].map(match => match[1]).filter(path => path.startsWith("/") || path === "*");
const routes = createRoutesFromElements(paths.map(path => h(Route, { key: path, path, id: path, element: null })));
const matched = hash => {
  const { pathname } = appLocation({ pathname: "/", search: "", hash, state: null, key: "" }, []);
  return matchRoutes(routes, pathname)?.at(-1).route.id;
};

test("unknown addresses reach the not-found page", () => {
  for (const hash of ["#/finnes-ikke", "#/fag/tdt4120/finnes-ikke", "#/admin/finnes-ikke", "#/fag/tdt4120/tema/a/b/c/d", "#/finnes-ikke?x=1#y"]) {
    assert.equal(matched(hash), "*", hash);
  }
});

test("known addresses and page anchors are unchanged", () => {
  assert.equal(matched("#/fag/tdt4120/studieplan"), "/fag/:subjectId/studieplan");
  assert.equal(matched("#/fag/tdt4120"), "/fag/:subjectId");
  assert.equal(matched("#innhold"), "/");
  assert.equal(matched(""), "/");
});
