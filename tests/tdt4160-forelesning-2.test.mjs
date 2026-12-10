// Tester for beregningene i TDT4160 forelesning 2. Tallene kommer fra lysarkene, eksamenenes sensorveiledninger
// (K26 oppgave 5.5, D24 oppgave 5.4 og oppgave 1) og fra øvingene. Formlene må stemme med disse kildene.

import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const modulUrl = new URL("../src/data/tdt4160-forelesninger/forelesning-02/beregninger.ts", import.meta.url);

async function lastBeregninger() {
  const source = await readFile(modulUrl, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  });
  return import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));
}

const b = await lastBeregninger();

test("klokkeperiode er 1 / frekvens, og gir 357 ps for 2,8 GHz (øving, rund ned)", () => {
  assert.equal(Math.floor(b.klokkeperiodeSekund(2.8) * 1e12), 357);
});

test("The Iron Law: 2·10^9 instruksjoner, CPI 1,5 og 2 GHz gir 1,5 s", () => {
  assert.ok(Math.abs(b.kjoretidSekund(2e9, 1.5, 2) - 1.5) < 1e-12);
});

test("vektet CPI for 60 % á 1 sykel, 20 % á 4, 15 % á 5 og 5 % á 100 er 7,15", () => {
  const cpi = b.vektetCpi([
    { andel: 0.6, sykler: 1 },
    { andel: 0.2, sykler: 4 },
    { andel: 0.15, sykler: 5 },
    { andel: 0.05, sykler: 100 },
  ]);
  assert.ok(Math.abs(cpi - 7.15) < 1e-12);
});

test("ytelsesforbedring når lavere tall er bedre: 35 → 31 sykler gir 12,9 % (K26 oppgave 5.5)", () => {
  assert.ok(Math.abs(b.ytelsesforbedring(35, 31, true) - 0.1290) < 1e-4);
});

test("ytelsesforbedring når lavere tall er bedre: 100 s → 90 s gir 11 % (lysark, Amdahl-quiz)", () => {
  assert.ok(Math.abs(b.ytelsesforbedring(100, 90, true) - 0.1111) < 1e-4);
});

test("ytelsesforbedring når høyere tall er bedre: 80 → 100 gir 25 %", () => {
  assert.ok(Math.abs(b.ytelsesforbedring(80, 100, false) - 0.25) < 1e-12);
});

test("Amdahl-quiz: 2× multiplikasjon (20 s) gir 90 s og speedup 100/90 (lysark)", () => {
  assert.ok(Math.abs(b.amdahlSpeedup(0.2, 2) - 100 / 90) < 1e-12);
  assert.ok(Math.abs(b.amdahlNyTid(100, 0.2, 2) - 90) < 1e-12);
});

test("Amdahl-quiz: 2× addisjon (30 s) gir 85 s og 18 % forbedring (lysark)", () => {
  assert.ok(Math.abs(b.amdahlNyTid(100, 0.3, 2) - 85) < 1e-12);
  assert.ok(Math.abs(b.ytelsesforbedring(100, 85, true) - 0.1765) < 1e-4);
});

test("Amdahl med 30 % minnevente og minnet 0,52 ganger så raskt gir speedup 1,17 (D24 oppgave 5.4)", () => {
  const s = b.amdahlSpeedup(0.3, 1 / 0.52);
  assert.ok(Math.abs(s - 1.17) < 0.005, `fikk ${s}`);
});

test("Amdahl: 40 % forbedret fire ganger gir speedup 1/0,7 ≈ 1,43", () => {
  assert.ok(Math.abs(b.amdahlSpeedup(0.4, 4) - 1 / 0.7) < 1e-12);
});

test("Amdahl: med 10 % seriell kode blir maksimal speedup nær 10", () => {
  assert.ok(Math.abs(b.amdahlSpeedup(0.9, 1e9) - 10) < 1e-6);
});

test("to's komplement: −5 med 8 bit er 1111 1011, og med 12 bit er 1111 1111 1011 (D24 oppgave 1.2)", () => {
  assert.equal(b.tilTwosComplement(-5, 8), "11111011");
  assert.equal(b.tilTwosComplement(-5, 12), "111111111011");
});

test("to's komplement: immediate 0xFF6 med 12 bit er −10 (K26 oppgave 1.2)", () => {
  assert.equal(b.fraTwosComplement("111111110110"), -10);
  assert.equal(b.bitsTilHex("111111110110"), "FF6");
});

test("to's komplement: 0x7FB med 12 bit er positiv, 2043 (D25 oppgave 1.1)", () => {
  assert.equal(b.fraTwosComplement("011111111011"), 2043);
});

test("to's komplement: 8 bit gir området −128 til 127, og 128 får ikke plass", () => {
  assert.deepEqual(b.tallOmfang(8), { min: -128, maks: 127 });
  assert.equal(b.tilTwosComplement(128, 8), null);
  assert.equal(b.tilTwosComplement(-128, 8), "10000000");
});

test("to's komplement: 32 bit har området som lysarkene viser", () => {
  assert.deepEqual(b.tallOmfang(32), { min: -2147483648, maks: 2147483647 });
});

test("hex: 0x2B er 0010 1011 i binær, og 43 i desimal", () => {
  assert.equal(b.bitsTilHex("00101011"), "2B");
  assert.equal(parseInt("00101011", 2), 43);
});
