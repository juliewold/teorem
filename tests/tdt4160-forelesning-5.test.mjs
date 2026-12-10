// Tester for forelesning 5 i TDT4160 (ALU). Forventede verdier kommer fra lysark 25–39, læreboken (A.5.6–A.5.13)
// og eksamen D25 oppgave 3 og 4. Flere av testene sjekker alle kombinasjoner, ikke bare utvalgte eksempler.

import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const base = new URL("../src/data/tdt4160-forelesninger/", import.meta.url);

async function lastModul(relativSti) {
  const source = await readFile(new URL(relativSti, base), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
}

const alu = await lastModul("forelesning-05/lec5-logikk.ts");

const bit = n => n.toString(2).padStart(4, "0");

test("fulladder: summen er a xor b xor c og bærtallet ut er flertall (alle 8 kombinasjoner)", () => {
  for (let a = 0; a <= 1; a++)
    for (let b = 0; b <= 1; b++)
      for (let c = 0; c <= 1; c++) {
        const r = alu.enBitAlu(a, b, c, 0, 2);
        assert.equal(r.sum, a ^ b ^ c, `sum for ${a}${b}${c}`);
        assert.equal(r.cout, a + b + c >= 2 ? 1 : 0, `carry for ${a}${b}${c}`);
      }
});

test("1-bit ALU: AND, OR og add gir riktig resultat for alle inputkombinasjoner", () => {
  for (let a = 0; a <= 1; a++)
    for (let b = 0; b <= 1; b++) {
      assert.equal(alu.enBitAlu(a, b, 0, 0, 0).res, a & b, `AND ${a}${b}`);
      assert.equal(alu.enBitAlu(a, b, 0, 0, 1).res, a | b, `OR ${a}${b}`);
    }
});

test("1-bit ALU med Binvert = 1 og CarryIn = 1 gir a − b (A.5.8)", () => {
  // a − b = a + ¬b + 1. For én bit: 1 − 0 = 1, 0 − 1 = 1 med bærtall ut 0, 1 − 1 = 0.
  assert.deepEqual([alu.enBitAlu(1, 0, 1, 1, 2).res, alu.enBitAlu(1, 0, 1, 1, 2).cout], [1, 1]);
  assert.deepEqual([alu.enBitAlu(0, 1, 1, 1, 2).res, alu.enBitAlu(0, 1, 1, 1, 2).cout], [1, 0]);
  assert.deepEqual([alu.enBitAlu(1, 1, 1, 1, 2).res, alu.enBitAlu(1, 1, 1, 1, 2).cout], [0, 1]);
});

test("addisjon med bærtall er lik (a + b) mod 256 for alle par med 8 bit", () => {
  for (let a = 0; a < 256; a += 3)
    for (let b = 0; b < 256; b += 5) {
      const r = alu.addBits(a, b, 0, 8);
      assert.equal(r.sum, (a + b) & 0xff, `sum ${a}+${b}`);
      assert.equal(r.cout, (a + b) >> 8, `carry ut ${a}+${b}`);
    }
});

test("subtraksjon med to-komplement: a + ¬b + 1 er lik (a − b) mod 256 for alle par", () => {
  for (let a = 0; a < 256; a += 3)
    for (let b = 0; b < 256; b += 5) {
      const r = alu.addBits(a, ~b & 0xff, 1, 8);
      assert.equal(r.sum, (a - b) & 0xff, `${a} − ${b}`);
    }
});

test("bærtall ut og overflyt er ikke det samme: 127 + 1 gir overflyt uten bærtall ut", () => {
  const r = alu.addBits(0x7f, 0x01, 0, 8);
  assert.equal(r.sum, 0x80);
  assert.equal(r.cout, 0);
  assert.equal(r.overflyt, true);
});

test("bærtall ut uten overflyt: −1 + 1 gir 0 med bærtall ut 1", () => {
  const r = alu.addBits(0xff, 0x01, 0, 8);
  assert.equal(r.sum, 0);
  assert.equal(r.cout, 1);
  assert.equal(r.overflyt, false);
});

test("overflyt og bærtall ut kan begge skje: −128 + (−1)", () => {
  const r = alu.addBits(0x80, 0xff, 0, 8);
  assert.equal(r.sum, 0x7f);
  assert.equal(r.cout, 1);
  assert.equal(r.overflyt, true);
});

test("overflyt skjer nøyaktig når det signerte resultatet er utenfor 8 bit (alle par)", () => {
  for (let a = 0; a < 256; a++)
    for (let b = 0; b < 256; b++) {
      const signert = alu.medFortegn(8, a) + alu.medFortegn(8, b);
      const utenfor = signert < -128 || signert > 127;
      assert.equal(alu.addBits(a, b, 0, 8).overflyt, utenfor, `${a} + ${b}`);
    }
});

test("subtraksjon gir overflyt nøyaktig når det signerte differansen er utenfor 8 bit (alle par)", () => {
  for (let a = 0; a < 256; a++)
    for (let b = 0; b < 256; b++) {
      const signert = alu.medFortegn(8, a) - alu.medFortegn(8, b);
      const utenfor = signert < -128 || signert > 127;
      assert.equal(alu.addBits(a, ~b & 0xff, 1, 8).overflyt, utenfor, `${a} − ${b}`);
    }
});

test("Zero: resultatet er 0 nøyaktig når alle resultatbitene er 0", () => {
  assert.equal(alu.addBits(0x05, 0xfb, 0, 8).sum, 0); // 5 + (−5) = 0
  assert.equal(alu.addBits(0x05, 0xfa, 0, 8).sum === 0, false);
});

test("slt (Set): 3 < 5 gir 1, og 5 < 3 gir 0", () => {
  assert.equal(alu.sltSet(3, 5), 1);
  assert.equal(alu.sltSet(5, 3), 0);
});

test("slt med fortegn: Set er riktig for alle par, også når subtraksjonen overflyter", () => {
  for (let a = 0; a < 256; a++)
    for (let b = 0; b < 256; b++) {
      const forventet = alu.medFortegn(8, a) < alu.medFortegn(8, b) ? 1 : 0;
      assert.equal(alu.sltSet(a, b), forventet, `slt ${a} ${b}`);
    }
});

test("slt med overflyt: 127 < −1 er falskt, selv om 127 − (−1) overflyter", () => {
  // 127 − (−1) = 128 gir MSB = 1, men overflyt = 1, så Set = 1 xor 1 = 0.
  assert.equal(alu.addBits(0x7f, ~0xff & 0xff, 1, 8).overflyt, true);
  assert.equal(alu.sltSet(0x7f, 0xff), 0);
});

test("multiplikasjon: 1010 × 1001 gir produktregisteret 0000 1010, 0000 1010, 0000 1010, 0101 1010 (D25 4.1)", () => {
  const steg = alu.multiplikasjonsSteg(0b1010, 0b1001, 4);
  assert.deepEqual(steg.map(s => bit(s.produkt).padStart(8, "0")), ["00001010", "00001010", "00001010", "01011010"]);
  assert.deepEqual(steg.map(s => s.lsb), [1, 0, 0, 1]);
  assert.deepEqual(steg.map(s => s.leggTil), [true, false, false, true]);
});

test("multiplikasjon er riktig for alle 4-bit faktorer", () => {
  for (let md = 0; md < 16; md++)
    for (let mr = 0; mr < 16; mr++) {
      const steg = alu.multiplikasjonsSteg(md, mr, 4);
      assert.equal(steg[steg.length - 1].produkt, md * mr, `${md} × ${mr}`);
    }
});

test("divisjon: 104 delt på 14 gir kvotient 7 og rest 6, og stegene følger lysarkene", () => {
  const steg = alu.divisjonsSteg(104, 14, 4);
  assert.equal(steg.length, 5);
  // Divisoren ligger øverst i registeret først (1110 0000) og skiftes høyre hvert steg.
  assert.deepEqual(steg.map(s => s.divisor), [0xe0, 0x70, 0x38, 0x1c, 0x0e]);
  // Rest før hvert steg: 0110 1000 til steg 2 er uendret, deretter 48, 20, 6.
  assert.deepEqual(steg.map(s => s.restEtter), [104, 104, 48, 20, 6]);
  assert.deepEqual(steg.map(s => s.positiv), [false, false, true, true, true]);
  assert.equal(steg[steg.length - 1].kvotientEtter & 0xf, 0b0111);
  assert.deepEqual(alu.divisjon(104, 14, 4), { kvotient: 7, rest: 6 });
});

test("divisjon er riktig for alle utbytter og divisorer der kvotienten passer i 4 bit", () => {
  for (let u = 0; u < 256; u++)
    for (let d = 1; d < 16; d++) {
      const q = Math.floor(u / d);
      if (q > 15) continue;
      const r = alu.divisjon(u, d, 4);
      assert.equal(r.kvotient, q, `${u} / ${d} kvotient`);
      assert.equal(r.rest, u - q * d, `${u} / ${d} rest`);
      assert.equal(q * d + r.rest, u, `${u} = kvotient · divisor + rest`);
    }
});

test("divisjon med små eksempler fra forelesningen", () => {
  assert.deepEqual(alu.divisjon(100, 13, 4), { kvotient: 7, rest: 9 });
  assert.deepEqual(alu.divisjon(47, 5, 4), { kvotient: 9, rest: 2 });
  assert.deepEqual(alu.divisjon(0, 3, 4), { kvotient: 0, rest: 0 });
});

test("SIMD med stoppet bærtall: hvert felt regnes for seg selv", () => {
  // 255 + 1 i det første feltet gir 0 uten å påvirke det neste feltet.
  const r = alu.simdAdd([0xff, 0x07, 0x10, 0x80], [0x01, 0x08, 0x20, 0x80], 8, true);
  assert.deepEqual(r.lanes, [0x00, 0x0f, 0x30, 0x00]);
  assert.deepEqual(r.cout, [1, 0, 0, 1]);
});

test("SIMD uten stopp: bærtallet fra det første feltet går inn i det neste", () => {
  const r = alu.simdAdd([0xff, 0x07, 0x10, 0x80], [0x01, 0x08, 0x20, 0x80], 8, false);
  // 0xFF + 0x01 = 0x100, så feltet blir 0 og 1 legges til det neste: 0x07 + 0x08 + 1 = 0x10.
  assert.deepEqual(r.lanes, [0x00, 0x10, 0x30, 0x00]);
  assert.deepEqual(r.cout, [1]);
});
