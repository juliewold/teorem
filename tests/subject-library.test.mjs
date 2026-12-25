// The layers of the teaching content (docs/standarder/fagbibliotek.md): lecture -> subject library -> shared components.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const root = new URL("..", import.meta.url).pathname;
const modules = readdirSync(join(root, "src"), { recursive: true }).map(name => join("src", name)).filter(name => /\.tsx?$/.test(name));
const importsOf = name => [...readFileSync(join(root, name), "utf8").matchAll(/(?:from|import)\s*\(?\s*["'](\.[^"']+)["']/g)]
  .map(([, target]) => join(name, "..", target));
const leaks = (from, isAllowed) => modules.filter(name => from.test(name))
  .flatMap(name => importsOf(name).filter(target => !isAllowed(target, name)).map(target => `${name} -> ${target}`));

test("a subject library only uses itself and shared code", () => {
  const library = /^src\/subjects\/[^/]+\/bibliotek\//;
  assert.ok(modules.some(name => library.test(name)));
  assert.deepEqual(leaks(library, (target, name) => target.startsWith("src/components/") || target.startsWith(name.match(library)[0])), []);
});

test("pages take teaching content from the library, not from a lecture", () => {
  assert.deepEqual(leaks(/^src\/pages\//, target => !/^src\/subjects\/[^/]+\/lectures\//.test(target)), []);
});

// The lectures whose algorithms have moved to the library. The rest follow one group at a time.
const moved = /^src\/subjects\/tdt4120\/lectures\/forelesning-(?:02a|0[3-9]|1[012])\//;
test("the algorithm bank, the flashcards and the curriculum summary do not take content from a lecture that has moved", () => {
  const consumers = /^src\/subjects\/tdt4120\/(?:flashcards\/|lessons\/|lectures\/(?:algoritmebank\/|laeringsmal|oversikt))/;
  assert.ok(modules.filter(name => consumers.test(name)).length > 10);
  assert.deepEqual(leaks(consumers, target => !moved.test(target)), []);
});

test("every algorithm in the library is in the register", () => {
  const dir = "src/subjects/tdt4120/bibliotek/algoritmer/";
  const folders = readdirSync(join(root, dir), { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name);
  const registered = importsOf(dir + "register.ts").filter(target => target.endsWith("/fakta")).map(target => target.slice(dir.length, -"/fakta".length));
  assert.deepEqual(registered.filter(Boolean).sort(), folders.sort());
});

test("shared lesson components know nothing about a subject", () => {
  assert.deepEqual(leaks(/^src\/components\/lesson\//, target => !target.startsWith("src/subjects/")), []);
});
