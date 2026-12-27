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

const { rewriteModuleImports } = await load("src/services/content/rewriteModuleImports.ts");
const BASE = "https://teorem.example/";

test("rewriteModuleImports: relative imports point at the public assets folder", () => {
  const source = 'import{a as C}from"./LectureOverview-CcJAjsP3.js";import("./kall-DmTqunpm.js");var x=import.meta.url;';
  const out = rewriteModuleImports(source, BASE);
  assert.match(out, /from"https:\/\/teorem\.example\/assets\/LectureOverview-CcJAjsP3\.js"/);
  assert.match(out, /import\("https:\/\/teorem\.example\/assets\/kall-DmTqunpm\.js"\)/);
  assert.match(out, /var x="https:\/\/teorem\.example\/assets\/protected-module\.js"/);
});

test("rewriteModuleImports: bare package specifiers and absolute URLs are left alone", () => {
  const source = 'import React from"react";import{x}from"https://cdn.example/x.js";';
  assert.equal(rewriteModuleImports(source, BASE), source);
});

test("pilot offers only contain lectures that are protected", async () => {
  const seed = await readFile("supabase/pilot/seed.sql", "utf8");
  const manifest = await readFile("src/services/content/protectedManifest.ts", "utf8");
  const offered = [...seed.matchAll(/'tdt4109', 'curriculum', '(f\d+)'\)/g)].map(match => match[1]);
  assert.ok(offered.length > 0, "the pilot seed offers at least one lecture");
  for (const item of offered) {
    assert.ok(manifest.includes(`"tdt4109/${item}"`), `${item} is offered but not protected`);
  }
});

test("every protected lecture loads through the protected loader, not a public import", async () => {
  const folders = (await readdir("src/subjects/tdt4109/lectures")).filter(name => /^forelesning-\d\d$/.test(name));
  for (const folder of folders) {
    const number = Number(folder.slice(-2));
    const index = await readFile(`src/subjects/tdt4109/lectures/${folder}/index.ts`, "utf8");
    if (number < 2 || number > 12) continue;
    assert.ok(index.includes("loadProtectedLecture(PROTECTED_MODULES"), `${folder} must use the protected loader`);
    assert.equal(index.includes('import("./content.tsx")'), false, `${folder} must not import content.tsx publicly`);
  }
});
