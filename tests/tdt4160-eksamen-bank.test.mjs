// Tester for eksamensbanken i TDT4160: alle fem eksamenssettene, med bank-id-er og poeng.
// Listene i koden skal stemme med kildefilene, slik at fremdriften i banken ikke driver fra oppgavene.

import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { test } from "node:test";
import ts from "typescript";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const eksamenMappe = join(root, "src/data/tdt4160-forelesninger/eksamen");
const tmp = mkdtempSync(join(tmpdir(), "t4160-bank-"));
const SETT = ["k24", "h24", "k25", "h25", "k26"];

// Kompilerer en TypeScript-fil uten avhengigheter til React, og importerer den.
async function importer(relativSti) {
  const kilde = readFileSync(join(eksamenMappe, relativSti), "utf8");
  const { outputText } = ts.transpileModule(kilde, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  });
  const mål = join(tmp, relativSti.replace(/[\/.]/g, "_") + ".mjs");
  writeFileSync(mål, outputText);
  return import(pathToFileURL(mål).href);
}

function oppgaveFiler(sett) {
  return readdirSync(join(eksamenMappe, sett))
    .filter(f => new RegExp(`^${sett}-oppgave-\\d+\\.tsx$`).test(f))
    .sort((a, b) => Number(a.match(/(\d+)\.tsx$/)[1]) - Number(b.match(/(\d+)\.tsx$/)[1]));
}

const bankliste = await importer("felles/bankliste.ts");
const sider = await importer("felles/eksamenssett.ts");
const SETT_KEY = { k24: "K24", h24: "H24", k25: "K25", h25: "H25", k26: "K26" };

test("bankliste inneholder akkurat bank-id-ene i kildefilene, for hvert sett", () => {
  for (const sett of SETT) {
    const fraKilde = oppgaveFiler(sett).flatMap(f =>
      [...readFileSync(join(eksamenMappe, sett, f), "utf8").matchAll(/bankId="([^"]+)"/g)].map(m => m[1]),
    );
    const fraListen = bankliste.BANK_IDS[SETT_KEY[sett]];
    assert.deepEqual([...fraListen].sort(), [...fraKilde].sort(), `${sett}: liste og kilde stemmer ikke`);
  }
});

test("bank-id-ene er unike på tvers av alle sett", () => {
  const alle = Object.values(bankliste.BANK_IDS).flat();
  assert.equal(new Set(alle).size, alle.length);
});

test("hver deloppgave har bank-id, og antallet deler er likt i kilde og liste", () => {
  for (const sett of SETT) {
    const filer = oppgaveFiler(sett);
    const deler = filer.flatMap(f => [...readFileSync(join(eksamenMappe, sett, f), "utf8").matchAll(/\bdel="([^"]+)"/g)]);
    assert.equal(deler.length, bankliste.BANK_IDS[SETT_KEY[sett]].length, `${sett}: antall deler og bank-id-er er ulikt`);
  }
});

test("poengene i oversikten er summen av deloppgavene i hver oppgave", () => {
  for (const sett of SETT) {
    const info = sider.SETT_INFO[SETT_KEY[sett]];
    const filer = oppgaveFiler(sett);
    assert.equal(info.oppgaver.length, filer.length, `${sett}: antall oppgaver`);
    info.oppgaver.forEach((o, i) => {
      const kilde = readFileSync(join(eksamenMappe, sett, filer[i]), "utf8");
      const sum = [...kilde.matchAll(/poeng=\{([\d.]+)\}/g)].reduce((s, m) => s + Number(m[1]), 0);
      assert.equal(o.poeng, sum, `${sett} oppgave ${o.nr}: poeng i oversikten er ${o.poeng}, men kildefilene gir ${sum}`);
    });
  }
});

test("hvert eksamenssett har 100 poeng", () => {
  for (const info of Object.values(sider.SETT_INFO)) {
    const total = info.oppgaver.reduce((s, o) => s + o.poeng, 0);
    assert.equal(total, 100, `${info.sett}: ${total} poeng`);
  }
});

test("nøklene i adressen er unike og bruker «eksamen-» med settet", () => {
  const nøkler = Object.values(sider.SETT_INFO).map(i => i.key);
  assert.equal(new Set(nøkler).size, nøkler.length);
  for (const info of Object.values(sider.SETT_INFO)) assert.equal(info.key, `eksamen-${info.sett.toLowerCase()}`);
  assert.equal(sider.eksamenSettFraKey("eksamen-h25"), "H25");
  assert.equal(sider.eksamenSettFraKey("eksamen-finnes-ikke"), undefined);
});

test("hver oppgavegruppe i kildefilene har et anker som lenkene i oversikten bruker", () => {
  for (const sett of SETT) {
    for (const f of oppgaveFiler(sett)) {
      const kilde = readFileSync(join(eksamenMappe, sett, f), "utf8");
      const nr = f.match(/(\d+)\.tsx$/)[1];
      assert.ok(kilde.includes(`sett="${SETT_KEY[sett]}" nummer={${nr}}`), `${f}: mangler OppgaveGruppe for ${SETT_KEY[sett]} nummer ${nr}`);
    }
  }
  assert.ok(existsSync(join(eksamenMappe, "felles/anker.ts")));
});
