// Tester for forelesning 13 i TDT4160 (repetisjon). F13 bruker logikken i forelesning 5 og 10, og disse testene sjekker at verdiene i F13 stemmer.
// Forventede verdier står i kommentarene: AMAT-eksemplet står i F13-lysarket 9, og resten i Prøv selv-oppgavene i forelesning-13/lec13.tsx.

import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { test } from "node:test";
import ts from "typescript";

const base = new URL("../src/data/tdt4160-forelesninger/", import.meta.url);
const tmp = await mkdtemp(join(tmpdir(), "t4160-f13-"));

async function kompiler(relativSti) {
  const kilde = await readFile(new URL(relativSti, base), "utf8");
  const { outputText } = ts.transpileModule(kilde, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  });
  const mål = join(tmp, relativSti.replace(/\.ts$/, ".mjs"));
  await mkdir(dirname(mål), { recursive: true });
  await writeFile(mål, outputText);
  return mål;
}

const l10 = await import(pathToFileURL(await kompiler("forelesning-10/lec10-logikk.ts")).href);
const l5 = await import(pathToFileURL(await kompiler("forelesning-05/lec5-logikk.ts")).href);

test("AMAT-eksemplet i F13 (treffrate 90 %, treff 1 sykel, bom 10 sykler) gir 2", () => {
  // 0,9 · 1 + 0,1 · (1 + 10) = 2. Her er minnet 10 sykler bak hurtigbufferen.
  const r = l10.amat([{ navn: "Hurtigbuffer", latens: 1, bomrate: 0.1 }], 10);
  assert.equal(r.total, 2);
});

test("Prøv selv i F13: treffrate 95 %, treff 1 sykel, minne 20 sykler gir AMAT 2,0", () => {
  const r = l10.amat([{ navn: "Hurtigbuffer", latens: 1, bomrate: 0.05 }], 20);
  assert.equal(r.total, 2);
});

test("Adressefelt for 32 KiB, 32-byte blokker, 2-veis og 32-bit adresse: offset 5, indeks 9, tag 18", () => {
  // 32 KiB / 32 byte = 1024 blokker. 1024 / 2 = 512 sett, altså 9 indeksbit. Offset 5 bit. Tag = 32 − 9 − 5 = 18 bit.
  const b = l10.beregn({ adressebit: 32, kapasitet: 32 * 1024, blokk: 32, veier: 2 });
  assert.equal(b.gyldig, true);
  assert.equal(b.offsetBit, 5);
  assert.equal(b.indeksBit, 9);
  assert.equal(b.tagBit, 18);
});

test("Multiplikasjon 1010 × 1001 (4 bit) gir 90, altså 0101 1010", () => {
  const steg = l5.multiplikasjonsSteg(0b1010, 0b1001, 4);
  assert.equal(steg.length, 4);
  assert.equal(steg[steg.length - 1].produkt, 90);
});

test("Prøv selv i F13: 0011 × 0101 gir 15, altså 0000 1111", () => {
  const steg = l5.multiplikasjonsSteg(0b0011, 0b0101, 4);
  assert.equal(steg[steg.length - 1].produkt, 15);
});

test("Prøv selv i F13: 0111 delt på 0010 gir kvotient 3 og rest 1", () => {
  const d = l5.divisjon(0b0111, 0b0010, 4);
  assert.equal(d.kvotient, 3);
  assert.equal(d.rest, 1);
});

// Kontrollsignalene for add (R-type) og sw skal være de samme som i F4. F13 leser dem derfra.
const datasti = await import(pathToFileURL(await kompiler("forelesning-04/datasti.ts")).href);

test("add (R-type) og sw har kontrollsignalene fra F4", () => {
  const add = { Branch: 0, MemRead: 0, MemtoReg: 0, ALUOp: "10", MemWrite: 0, ALUSrc: 0, RegWrite: 1 };
  const sw = { Branch: 0, MemRead: 0, MemtoReg: "X", ALUOp: "00", MemWrite: 1, ALUSrc: 1, RegWrite: 0 };
  assert.deepEqual(datasti.KONTROLLORD.R, add);
  assert.deepEqual(datasti.KONTROLLORD.sw, sw);
});
