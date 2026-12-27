// Offline tests for protected lecture delivery. Run with: npm test
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

async function load(path) {
  const output = ts.transpileModule(await readFile(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const module = { exports: {} };
  vm.runInNewContext(output, { module, exports: module.exports, URL, JSON });
  return module.exports;
}

const { rewriteModuleImports, relativeImportNames } = await load("src/services/content/rewriteModuleImports.ts");
const { lockedFeatureIds, offerScopeText } = await load("src/services/content/offerLabels.ts");
const BASE = "https://teorem.example/";

test("rewriteModuleImports: relative imports point at the public assets folder", () => {
  const source = 'import{a as C}from"./LectureOverview-CcJAjsP3.js";import("./kall-DmTqunpm.js");var x=import.meta.url;';
  const out = rewriteModuleImports(source, BASE);
  assert.match(out, /from"https:\/\/teorem\.example\/assets\/LectureOverview-CcJAjsP3\.js"/);
  assert.match(out, /import\("https:\/\/teorem\.example\/assets\/kall-DmTqunpm\.js"\)/);
  assert.match(out, /var x="https:\/\/teorem\.example\/assets\/protected-module\.js"/);
});

test("rewriteModuleImports: a shared part is used by name, other relative imports stay public", () => {
  const source = 'import{a}from"./figurer-abc.js";import{b}from"./index-xyz.js";';
  const out = rewriteModuleImports(source, BASE, { "figurer-abc.js": "blob:part-1" });
  assert.ok(out.includes('from"blob:part-1"'), "the part is replaced by its blob URL");
  assert.ok(out.includes(`from"${new URL("assets/index-xyz.js", BASE).href}"`), "the public chunk keeps its assets URL");
  assert.deepEqual([...relativeImportNames(source)], ["figurer-abc.js", "index-xyz.js"]);
});

test("rewriteModuleImports: bare package specifiers and absolute URLs are left alone", () => {
  const source = 'import React from"react";import{x}from"https://cdn.example/x.js";';
  assert.equal(rewriteModuleImports(source, BASE), source);
});

test("pilot offers only contain lectures that are protected", async () => {
  const seed = await readFile("supabase/pilot/seed.sql", "utf8");
  const manifest = await readFile("src/services/content/protectedManifest.ts", "utf8");
  // Items of paid offers must be protected. A free offer is a public sample, so its lecture is not protected.
  const prices = new Map([...seed.matchAll(/\('([a-z0-9-]+)', '[^']*', '[^']*', (\d+), true, \d+\)/g)].map(match => [match[1], Number(match[2])]));
  const items = [...seed.matchAll(/\('([a-z0-9-]+)', 'tdt4109', 'curriculum', '(f\d+)'\)/g)];
  assert.ok(items.some(([, offer]) => prices.get(offer) > 0), "the pilot seed offers at least one paid lecture");
  for (const [, offer, item] of items) {
    if (!(prices.get(offer) > 0)) continue;
    assert.ok(manifest.includes(`"tdt4109/${item}"`), `${item} is in a paid offer but not protected`);
  }
});

test("every protected lecture loads through the protected loader, not a public import", async () => {
  const folders = (await readdir("src/subjects/tdt4109/lectures")).filter(name => /^forelesning-\d\d$/.test(name));
  for (const folder of folders) {
    const number = Number(folder.slice(-2));
    const index = await readFile(`src/subjects/tdt4109/lectures/${folder}/index.ts`, "utf8");
    if (number < 1 || number > 12) continue;
    assert.ok(index.includes("loadProtectedLecture(PROTECTED_MODULES"), `${folder} must use the protected loader`);
    assert.equal(index.includes('import("./content.tsx")'), false, `${folder} must not import content.tsx publicly`);
  }
});

test("a feature is locked as a whole only when a feature-level item is not unlocked", () => {
  const offers = [
    { id: "a", price_ore: 19900, owned: false, items: [{ feature_id: "curriculum", item_id: null, unlocked: false }] },
    { id: "b", price_ore: 0, owned: true, items: [{ feature_id: "flashcards", item_id: null, unlocked: true }] },
    { id: "c", price_ore: 4900, owned: false, items: [{ feature_id: "curriculum", item_id: "f2", unlocked: false }] },
  ];
  assert.deepEqual([...lockedFeatureIds(offers)], ["curriculum"]);
  assert.deepEqual([...lockedFeatureIds([])], []);
});

test("offerScopeText says which lectures an offer includes", () => {
  const item = (item_id, feature_id = "curriculum") => ({ feature_id, item_id, unlocked: false });
  assert.equal(offerScopeText([]), undefined);
  assert.equal(offerScopeText([item(null, null)]), "Inkluderer hele faget");
  assert.equal(offerScopeText([item("f1")]), "Inkluderer forelesning 1");
  assert.equal(offerScopeText(["f2", "f3", "f4"].map(key => item(key))), "Inkluderer forelesning 2–4");
  assert.equal(offerScopeText(["f2", "f3", "f4", "f12"].map(key => item(key))), "Inkluderer forelesning 2, 3, 4, 12");
  assert.equal(offerScopeText([item("oppstart"), item("quiz")]), "Inkluderer 2 forelesninger");
  assert.equal(offerScopeText([item(null)]), "Inkluderer alt innhold i valgte deler av faget");
});
