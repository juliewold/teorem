import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import vm from "node:vm";
import ts from "typescript";

const dir = new URL("../src/data/tdt4120-forelesninger/algoritmebank/", import.meta.url);

async function loadTs(name) {
  const source = await readFile(new URL(name, dir), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  });
  const mod = new vm.SourceTextModule(outputText);
  await mod.link(() => {});
  await mod.evaluate();
  return mod.namespace;
}

const bankSource = await readFile(new URL("algoritmebanken.tsx", dir), "utf8");
// Navnene i algoritmebanken: hver oppføring har n: "<navn>" og l: "<forelesning>".
const bankNames = [...bankSource.matchAll(/\{ n: "([^"]+)", (?:pal: \w+, )?l: "/g)].map(match => match[1]);
const { kjoretidRader, VARIABLER } = await loadTs("kjoretid.ts");
const { HV } = await loadTs("hvordan.ts");

test("the algorithm bank has unique entry names", () => {
  assert.equal(new Set(bankNames).size, bankNames.length);
});

test("every runtime, variable and explanation key names an entry in the bank", () => {
  const names = new Set(bankNames);
  for (const key of Object.keys(VARIABLER)) assert.ok(names.has(key), `VARIABLER: ukjent oppføring «${key}»`);
  for (const key of Object.keys(HV)) assert.ok(names.has(key), `HV: ukjent oppføring «${key}»`);
});

test("every entry in the bank has at least one runtime row", () => {
  const missing = bankNames.filter(name => kjoretidRader(name).length === 0);
  assert.deepEqual(missing, []);
});

test("Bellman-Ford is Θ(VE) with an edge list and O(V²+VE) with adjacency lists, as in lecture 10", () => {
  const rows = kjoretidRader("Bellman-Ford");
  assert.equal(rows.length, 2);
  assert.equal(rows.find(row => row.tilfelle === "Kantliste (som i pseudokoden)")?.formel, "$\\Theta(VE)$");
  assert.equal(rows.find(row => row.tilfelle === "Nabolister")?.formel, "$O(V^2+VE)$");
});

test("Heapsort keeps its best case and separates equal keys from distinct keys", () => {
  const rows = kjoretidRader("Heapsort");
  const ulike = rows.find(row => row.tilfelle === "Beste (ulike nøkler)");
  const like = rows.find(row => row.tilfelle === "Beste (alle nøkler like)");
  assert.equal(ulike?.formel, "$\\Theta(n \\lg n)$");
  assert.equal(like?.formel, "$\\Theta(n)$");
  assert.ok(rows.some(row => row.tilfelle === "Verste" && row.formel === "$\\Theta(n \\lg n)$"));
});
