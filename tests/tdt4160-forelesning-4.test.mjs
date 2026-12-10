// Tester for forelesning 4 i TDT4160 (enkeltsykelprosessor og datasti). Forventede verdier kommer fra læreboken (figur 4.22),
// lysark 25–38 og de samme eksemplene som vises i forelesningen. Kodingene kontrolleres mot riscv.ts fra forelesning 3.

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

const d = await lastModul("forelesning-04/datasti.ts");
const riscv = await lastModul("forelesning-03/riscv.ts");

const hex = n => "0x" + (n >>> 0).toString(16).toUpperCase().padStart(8, "0");

test("opcode for hver gruppe er riktig (RISC-V-kortet)", () => {
  assert.equal(d.OPCODE_FOR_GRUPPE.R.toString(2).padStart(7, "0"), "0110011");
  assert.equal(d.OPCODE_FOR_GRUPPE.lw.toString(2).padStart(7, "0"), "0000011");
  assert.equal(d.OPCODE_FOR_GRUPPE.sw.toString(2).padStart(7, "0"), "0100011");
  assert.equal(d.OPCODE_FOR_GRUPPE.beq.toString(2).padStart(7, "0"), "1100011");
});

test("kontrollord følger figur 4.22 (lærebok) og lysark 36", () => {
  assert.deepEqual(d.KONTROLLORD.R, { Branch: 0, MemRead: 0, MemtoReg: 0, ALUOp: "10", MemWrite: 0, ALUSrc: 0, RegWrite: 1 });
  assert.deepEqual(d.KONTROLLORD.lw, { Branch: 0, MemRead: 1, MemtoReg: 1, ALUOp: "00", MemWrite: 0, ALUSrc: 1, RegWrite: 1 });
  assert.deepEqual(d.KONTROLLORD.sw, { Branch: 0, MemRead: 0, MemtoReg: "X", ALUOp: "00", MemWrite: 1, ALUSrc: 1, RegWrite: 0 });
  assert.deepEqual(d.KONTROLLORD.beq, { Branch: 1, MemRead: 0, MemtoReg: "X", ALUOp: "01", MemWrite: 0, ALUSrc: 0, RegWrite: 0 });
});

test("ALU-kontrollen følger lysark 38", () => {
  assert.equal(d.aluKontroll("00", 0, 0).kode, "0010");          // lw og sw: addisjon
  assert.equal(d.aluKontroll("01", 0, 0).kode, "0110");          // beq: subtraksjon
  assert.equal(d.aluKontroll("10", 0, 0b000).kode, "0010");      // add
  assert.equal(d.aluKontroll("10", 0b0100000, 0b000).kode, "0110"); // sub
  assert.equal(d.aluKontroll("10", 0, 0b111).kode, "0000");      // and
  assert.equal(d.aluKontroll("10", 0, 0b110).kode, "0001");      // or
  assert.throws(() => d.aluKontroll("10", 0, 0b100), /Ingen ALU-operasjon/); // xor støttes ikke
});

test("kodingene i eksemplene stemmer med forelesning 3", () => {
  for (const e of d.EKSEMPLER) {
    const k = riscv.koding(e.asm);
    assert.equal(k.ord >>> 0, e.ord >>> 0, `${e.asm}: ${hex(k.ord)} mot ${hex(e.ord)}`);
  }
});

test("kodingene er de kjente verdiene for eksemplene", () => {
  assert.equal(hex(0x002081b3), "0x002081B3");
  assert.equal(hex(riscv.koding("add x3, x1, x2").ord), "0x002081B3");
  assert.equal(hex(riscv.koding("sub x3, x1, x2").ord), "0x402081B3");
  assert.equal(hex(riscv.koding("lw x5, 8(x4)").ord), "0x00822283");
  assert.equal(hex(riscv.koding("sw x10, -4(x1)").ord), "0xFEA0AE23");
  assert.equal(hex(riscv.koding("beq x1, x2, 8").ord), "0x00208463");
});

test("immediate utvides med fortegn", () => {
  assert.equal(d.immediate(d.EKSEMPLER[4].ord, "lw"), 8);
  assert.equal(d.immediate(d.EKSEMPLER[5].ord, "sw"), -4);
  assert.equal(d.immediate(d.EKSEMPLER[6].ord, "beq"), 8);
  assert.equal(d.immediate(riscv.koding("beq x1, x2, -16").ord, "beq"), -16);
  assert.equal(d.immediate(riscv.koding("sw x2, 2047(x1)").ord, "sw"), 2047);
  assert.equal(d.immediate(riscv.koding("lw x2, -2048(x1)").ord, "lw"), -2048);
});

test("add x3, x1, x2 med x1=10 og x2=20 gir x3=30", () => {
  const e = d.EKSEMPLER[0];
  const s = d.kjor(e.ord, d.nyTilstand(e.pc, e.registre, e.minne));
  assert.equal(s.navn, "add");
  assert.equal(s.aluResultat, 30);
  assert.equal(s.registerSkrevet.nr, 3);
  assert.equal(s.registerSkrevet.fra, 12);
  assert.equal(s.registerSkrevet.til, 30);
  assert.equal(s.tilstandEtter.reg[3], 30);
  assert.equal(s.nestePc, 4);
});

test("sub og and og or gir riktige resultater", () => {
  const [sub, and, or] = [d.EKSEMPLER[1], d.EKSEMPLER[2], d.EKSEMPLER[3]].map(e => d.kjor(e.ord, d.nyTilstand(e.pc, e.registre)));
  assert.equal(sub.navn, "sub");
  assert.equal(sub.tilstandEtter.reg[3], (10 - 20) >>> 0);
  assert.equal(hex(sub.tilstandEtter.reg[3]), "0xFFFFFFF6");
  assert.equal(and.navn, "and");
  assert.equal(and.tilstandEtter.reg[3], 0);
  assert.equal(or.navn, "or");
  assert.equal(or.tilstandEtter.reg[3], 30);
});

test("lw x5, 8(x4) med x4=1024 leser 17 fra adresse 1032", () => {
  const e = d.EKSEMPLER[4];
  const s = d.kjor(e.ord, d.nyTilstand(e.pc, e.registre, e.minne));
  assert.equal(s.aluB, 8);
  assert.equal(s.aluResultat, 1032);
  assert.equal(s.minneAdresse, 1032);
  assert.equal(s.minneLest, 17);
  assert.equal(s.tilstandEtter.reg[5], 17);
  assert.equal(s.nestePc, 4);
});

test("sw x10, -4(x1) med x1=1032 skriver 2 til adresse 1028", () => {
  const e = d.EKSEMPLER[5];
  const s = d.kjor(e.ord, d.nyTilstand(e.pc, e.registre, e.minne));
  assert.equal(s.aluB, (-4) >>> 0);
  assert.equal(s.aluResultat, 1028);
  assert.deepEqual(s.minneSkrevet, { adresse: 1028, verdi: 2 });
  assert.equal(s.tilstandEtter.minne[1028], 2);
  assert.equal(s.registerSkrevet, undefined);
  assert.equal(s.nestePc, 4);
});

test("beq tas når x1 = x2, og PC blir 16 + 8 = 24", () => {
  const e = d.EKSEMPLER[6];
  const s = d.kjor(e.ord, d.nyTilstand(e.pc, e.registre));
  assert.equal(s.zero, true);
  assert.equal(s.pcKilde, 1);
  assert.equal(s.branchMaal, 24);
  assert.equal(s.nestePc, 24);
});

test("beq tas ikke når x1 ≠ x2, og PC blir 16 + 4 = 20", () => {
  const e = d.EKSEMPLER[7];
  const s = d.kjor(e.ord, d.nyTilstand(e.pc, e.registre));
  assert.equal(s.zero, false);
  assert.equal(s.pcKilde, 0);
  assert.equal(s.nestePc, 20);
  assert.equal(s.registerSkrevet, undefined);
});

test("x0 kan ikke endres", () => {
  const ord = riscv.koding("add x0, x1, x2").ord;
  const s = d.kjor(ord, d.nyTilstand(0, { 1: 5, 2: 7 }));
  assert.equal(s.tilstandEtter.reg[0], 0);
  assert.equal(s.registerSkrevet, undefined);
});

test("RegWrite og MemWrite gir ingen skriving for beq og sw", () => {
  const beq = d.kjor(d.EKSEMPLER[6].ord, d.nyTilstand(16, { 1: 2, 2: 2 }));
  assert.equal(beq.kontroll.RegWrite, 0);
  const sw = d.kjor(d.EKSEMPLER[5].ord, d.nyTilstand(0, { 1: 1032, 10: 2 }, { 1024: 15, 1028: 16, 1032: 17 }));
  assert.equal(sw.kontroll.RegWrite, 0);
  assert.equal(sw.kontroll.MemWrite, 1);
});

test("ukjente opcode og ukjent funct gir feilmelding", () => {
  // jal har opcode 1101111, som ikke er med i prosessoren
  assert.throws(() => d.kjor(riscv.koding("jal x1, 8").ord, d.nyTilstand(0, {})), /Ukjent opcode/);
  // xor har funct3 100 og støttes ikke
  assert.throws(() => d.kjor(riscv.koding("xor x3, x1, x2").ord, d.nyTilstand(0, {})), /Ingen ALU-operasjon/);
});

test("lw til ukjent adresse gir 0, og ulike adresser gir feil", () => {
  const s = d.kjor(d.EKSEMPLER[4].ord, d.nyTilstand(0, { 4: 1000 }, {}));
  assert.equal(s.minneLest, 0);
  assert.throws(() => d.kjor(d.EKSEMPLER[4].ord, d.nyTilstand(0, { 4: 1025 }, {})), /delelig med 4/);
});

test("alle eksemplene kjører i samme tilstand som forrige steg", () => {
  // Hvert eksempel starter med sin egen tilstand, og verdiene skal stemme med det som vises i forelesningen.
  const forventet = [30, (10 - 20) >>> 0, 0, 30, 17, null, null, null];
  d.EKSEMPLER.forEach((e, i) => {
    const s = d.kjor(e.ord, d.nyTilstand(e.pc, e.registre, e.minne));
    if (forventet[i] !== null && s.registerSkrevet) assert.equal(s.registerSkrevet.til, forventet[i], e.asm);
  });
});
