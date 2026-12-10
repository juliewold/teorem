// Tester for forelesning 3 i TDT4160 (instruksjoner, koding, dekoding og kjøring). Testene bruker tallene i lysarkene
// (tdt4160-f3-instruksjoner2) og i eksamensoppgavene K25, K26, D25 og D24. For SUB brukes den offisielle RISC-V-verdien.

import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const modulUrl = new URL("../src/data/tdt4160-forelesninger/forelesning-03/riscv.ts", import.meta.url);

async function lastRiscv() {
  const source = await readFile(modulUrl, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
}

const r = await lastRiscv();

// Feltene som binærtekst fra høy til lav, for å sammenlikne med tabellene.
function felterMap(k) {
  return Object.fromEntries(k.felt.map(f => [f.navn + (k.felt.filter(x => x.navn === f.navn).length > 1 ? `[${f.hoy}:${f.lav}]` : ""), f.verdi]));
}
const bitstreng = k => k.felt.map(f => f.verdi).join("");

test("R-type fra lysark 6: add x9, x20, x21", () => {
  const k = r.koding("add x9, x20, x21");
  assert.equal(bitstreng(k), "0000000" + "10101" + "10100" + "000" + "01001" + "0110011");
  assert.equal(k.hex, "0x015A04B3");
});

test("R-type fra lysark 10: add x1, x2, x3 og sub x1, x2, x3", () => {
  assert.equal(bitstreng(r.koding("add x1, x2, x3")), "0000000" + "00011" + "00010" + "000" + "00001" + "0110011");
  assert.equal(bitstreng(r.koding("sub x1, x2, x3")), "0100000" + "00011" + "00010" + "000" + "00001" + "0110011");
});

test("I-type og S-type fra lysark 10: addi, lw og sw med 1000", () => {
  assert.equal(bitstreng(r.koding("addi x1, x2, 1000")), "001111101000" + "00010" + "000" + "00001" + "0010011");
  assert.equal(bitstreng(r.koding("lw x1, 1000(x2)")), "001111101000" + "00010" + "010" + "00001" + "0000011");
  assert.equal(bitstreng(r.koding("sw x1, 1000(x2)")), "0011111" + "00001" + "00010" + "010" + "01000" + "0100011");
});

test("K26 1.2: 0xFF6A0293 dekodes til addi x5, x20, -10 med de bitfeltene som står i sensorveiledningen", () => {
  const d = r.dekod("0xFF6A0293");
  assert.equal(d.asm, "addi x5, x20, -10");
  const f = Object.fromEntries(d.felt.map(x => [x.navn, x.verdi]));
  assert.equal(f.opcode, "0010011");
  assert.equal(f.rs1, "10100");
  assert.equal(f.rd, "00101");
  assert.equal(f.funct3, "000");
  assert.equal(d.felt.find(x => x.navn === "imm").verdi, "111111110110");
});

test("K26 1.1: sub x2, x29, x17 har offisiell funct7 0100000, ikke 0110000 som står i tabellen", () => {
  const k = r.koding("sub x2, x29, x17");
  const f = Object.fromEntries(k.felt.map(x => [x.navn, x.verdi]));
  assert.equal(f.opcode, "0110011");
  assert.equal(f.rs1, "11101");
  assert.equal(f.rs2, "10001");
  assert.equal(f.rd, "00010");
  assert.equal(f.funct3, "000");
  assert.equal(f.funct7, "0100000");
  assert.notEqual(f.funct7, "0110000");
  assert.match(r.SUB_MERKNAD, /0110000/);
});

test("D25 1.1: slt x10, x15, x20", () => {
  const f = Object.fromEntries(r.koding("slt x10, x15, x20").felt.map(x => [x.navn, x.verdi]));
  assert.deepEqual([f.opcode, f.rs1, f.rs2, f.rd, f.funct3, f.funct7], ["0110011", "01111", "10100", "01010", "010", "0000000"]);
});

test("D25 1.2: andi x5, x4, 0x7fb med 12-bit immediate", () => {
  const f = Object.fromEntries(r.koding("andi x5, x4, 0x7fb").felt.map(x => [x.navn, x.verdi]));
  assert.deepEqual([f.opcode, f.rs1, f.rd, f.imm, f.funct3], ["0010011", "00100", "00101", "011111111011", "111"]);
});

test("D25 1.3: sw x30, -16(x14) med offset delt i imm[11:5] og imm[4:0]", () => {
  const k = r.koding("sw x30, -16(x14)");
  const imm = k.felt.filter(x => x.navn === "imm").map(x => x.verdi).join("");
  assert.equal(imm, "111111110000");
  const f = Object.fromEntries(k.felt.map(x => [x.navn, x.verdi]));
  assert.deepEqual([f.opcode, f.rs1, f.rs2, f.funct3], ["0100011", "01110", "11110", "010"]);
});

test("D24 1.2: add x1, x2, x3, addi x5, x4, -5 og lw x7, 8(x6)", () => {
  const add = Object.fromEntries(r.koding("add x1, x2, x3").felt.map(x => [x.navn, x.verdi]));
  assert.deepEqual([add.rs1, add.rs2, add.rd], ["00010", "00011", "00001"]);
  const addi = r.koding("addi x5, x4, -5");
  assert.equal(addi.felt.find(x => x.navn === "imm").verdi, "111111111011");
  const lw = r.koding("lw x7, 8(x6)");
  assert.equal(lw.felt.find(x => x.navn === "imm").verdi, "000000001000");
  assert.deepEqual([lw.felt.find(x => x.navn === "rs1").verdi, lw.felt.find(x => x.navn === "rd").verdi], ["00110", "00111"]);
});

test("B-type: beq x1, x2, +8 gir offsetbitene i riktig plass", () => {
  const k = r.koding("beq x1, x2, +8");
  assert.equal(k.hex, "0x00208463");
  assert.equal(k.felt.find(x => x.navn === "imm" && x.hoy === 31).verdi, "0");
});

test("U-type fra lysark 42: lui x1, 0xababa", () => {
  const k = r.koding("lui x1, 0xababa");
  assert.equal(k.hex, "0xABABA0B7");
  assert.equal(k.felt.find(x => x.navn === "imm").verdi, "10101011101010111010");
});

test("J-type: jal x0, +2048 og jal x1, -4", () => {
  const plus = r.koding("jal x0, 2048");
  assert.equal(plus.felt.find(x => x.navn === "imm" && x.hoy === 20).verdi, "1", "2048 har bit 11 satt, og den går i bit 20");
  const minus = r.dekod(r.koding("jal x1, -4").hex);
  assert.equal(minus.asm, "jal x1, -4");
});

test("Kodingen og dekodingen går i ring for flere instruksjoner", () => {
  const liste = ["add x9, x20, x21", "sub x3, x1, x2", "and x4, x5, x6", "or x7, x8, x9", "xor x10, x11, x12", "sll x1, x2, x3",
    "srl x1, x2, x3", "sra x1, x2, x3", "slt x1, x2, x3", "addi x1, x2, -2048", "andi x1, x2, 2047", "lw x1, -4(x2)", "lbu x1, 3(x2)",
    "sw x1, -8(x2)", "sb x1, 7(x2)", "beq x1, x2, -4096", "bne x1, x2, 4094", "lui x31, 0xFFFFF", "auipc x1, 0x10", "jal x1, 0", "jalr x0, 0(x1)"];
  for (const linje of liste) {
    const k = r.koding(linje);
    const d = r.dekod(k.hex);
    assert.equal(d.instruksjon.mnemonic, k.instruksjon.mnemonic, linje);
    assert.equal(r.koding(d.asm).hex, k.hex, `${linje} -> ${d.asm}`);
  }
});

test("Feil i tall og register gir en forklaring", () => {
  assert.throws(() => r.koding("addi x1, x2, 5000"), /12 bit/);
  assert.throws(() => r.koding("add x32, x1, x2"), /x0 til x31/);
  assert.throws(() => r.koding("beq x1, x2, 3"), /partall/);
  assert.throws(() => r.koding("mul x1, x2, x3"), /støttes ikke/);
  assert.throws(() => r.dekod("0x00000000"), /støttes ikke/);
});

test("Simulatoren: et lite program med register, minne og hopp", () => {
  const program = [
    "addi x1, x0, 5",
    "addi x2, x0, 7",
    "add x3, x1, x2",
    "sw x3, 0(x0)",
    "lw x4, 0(x0)",
    "beq x3, x4, +8",
    "addi x5, x0, 99",
    "addi x6, x0, 1",
  ];
  let m = r.nyMaskin(0);
  let steg = 0;
  while (r.linjeForPc(program, m.pc) !== undefined && steg < 50) {
    m = r.kjorEnSteg(m, r.linjeForPc(program, m.pc));
    steg++;
  }
  assert.equal(m.regs[3], 12);
  assert.equal(m.regs[4], 12);
  assert.equal(m.regs[5], 0, "beq hoppet over addi x5");
  assert.equal(m.regs[6], 1);
  assert.equal(m.minne[0], 12);
  assert.equal(m.pc, 32);
  assert.equal(steg, 7);
});

test("Simulatoren: x0 kan ikke endres, og jal lagrer returadressen", () => {
  let m = r.nyMaskin(0);
  m = r.kjorEnSteg(m, "addi x0, x0, 5");
  assert.equal(m.regs[0], 0);
  // Etter det første steget står PC på 4, så returadressen blir 8, og hoppet går til 4 + 8.
  m = r.kjorEnSteg(m, "jal x1, 8");
  assert.equal(m.regs[1], 8);
  assert.equal(m.pc, 12);
});

test("Programmene i den stegvise kjøringen ender i riktig tilstand", async () => {
  const kilde = await readFile(new URL("../src/data/tdt4160-forelesninger/forelesning-03/programmer.ts", import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(kilde, { compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 } });
  const p = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
  const kjor = program => {
    let m = r.nyMaskin(0);
    let steg = 0;
    while (r.linjeForPc(program.linjer, m.pc) !== undefined && steg < 100) {
      m = r.kjorEnSteg(m, r.linjeForPc(program.linjer, m.pc));
      steg++;
    }
    return { m, steg };
  };
  const sum = kjor(p.PROGRAM_SUM);
  assert.equal(sum.m.regs[6], 1);
  assert.equal(sum.m.regs[5], 0);
  const kall = kjor(p.PROGRAM_KALL);
  assert.equal(kall.m.regs[11], 4, "funksjonen legger til 1 på a0");
  assert.equal(kall.m.regs[7], 9, "koden etter returen kjøres");
  assert.equal(kall.m.regs[1], 8, "returadressen er 8");
  assert.equal(kall.m.pc, 24, "programmet ender etter beq");
});

// Stakkprogrammet: sp, ra og s0 skal være riktige etter retur, og verdiene skal ligge på stakken i riktige adresser.
test("stakkprogrammet: sp og registre er gjenopprettet etter retur", async () => {
  const p = await lastProgrammer();
  let m = r.nyMaskin(0);
  for (let n = 0; n < 100; n++) {
    const l = r.linjeForPc(p.PROGRAM_STAKK.linjer, m.pc);
    if (l === undefined) break;
    m = r.kjorEnSteg(m, l);
  }
  assert.equal(m.pc, 56, "programmet ender etter den siste linjen");
  assert.equal(m.regs[2], 256, "sp er tilbake på 256");
  assert.equal(m.regs[10], 4, "funksjonen legger 1 til argumentet 3");
  assert.equal(m.regs[5], 4, "t0 får returverdien");
  assert.equal(m.regs[1], 12, "ra er returadressen etter jal");
  assert.equal(m.regs[8], 0, "s0 er gjenopprettet fra stakken");
});

test("stakkprogrammet: ra og s0 ligger på stakken under kallet", async () => {
  const p = await lastProgrammer();
  let m = r.nyMaskin(0);
  // Kjør til og med sw ra og sw s0 (linje 6 og 7), og les minnet.
  for (let n = 0; n < 8; n++) m = r.kjorEnSteg(m, r.linjeForPc(p.PROGRAM_STAKK.linjer, m.pc));
  assert.equal(m.regs[2], 248, "sp er 8 lavere under funksjonen");
  assert.equal(m.minne[252], 12, "ra er lagret på sp+4");
  assert.equal(m.minne[248], 0, "s0 er lagret på sp+0");
});

async function lastProgrammer() {
  const url = new URL("../src/data/tdt4160-forelesninger/forelesning-03/programmer.ts", import.meta.url);
  const source = await readFile(url, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
}

test("mellomregningene viser tallene som brukes i utregningen", () => {
  assert.deepEqual(r.binaerForklaring(21, 5), { forklaring: "21 = 16 + 4 + 1", bin: "10101" });
  const neg = r.binaerForklaring(-10, 12);
  assert.equal(neg.bin, "111111110110");
  assert.match(neg.forklaring, /^4096 − 10 = 4086/);
});

test("forklaringen til et steg bruker verdiene før steget", () => {
  const m0 = r.nyMaskin(0);
  const m1 = r.kjorEnSteg(m0, "addi x1, x0, 5");
  const m2 = r.kjorEnSteg(m1, "addi x2, x0, 7");
  const tekst = r.forklarSteg(m2, "add x3, x1, x2").map(d => d.tekst).join("");
  assert.match(tekst, /x3 = x1 \(5\) \+ x2 \(7\) = 12/);
});

test("hver rolle har en fast farge, og hvit tekst har nok kontrast", () => {
  // Relativ luminans etter WCAG. Kravet for normal tekst er 4,5:1.
  const lum = hex => {
    const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  for (const [navn, farge] of Object.entries(r.FELT_FARGE)) {
    const kontrast = 1.05 / (lum(farge) + 0.05);
    assert.ok(kontrast >= 4.5, `${navn} har for lav kontrast med hvit tekst: ${kontrast.toFixed(2)}`);
  }
  assert.equal(r.rolleFarge("rd"), r.FELT_FARGE.rd);
  assert.equal(r.rolleFarge("pc"), r.PC_FARGE);
});

test("kodeDeler gir rollen til hver del av assembly-linjen", () => {
  const deler = r.kodeDeler("add x9, x20, x21").filter(d => d.rolle).map(d => [d.tekst, d.rolle]);
  assert.deepEqual(deler, [["add", "opcode"], ["x9", "rd"], ["x20", "rs1"], ["x21", "rs2"]]);
  const lagring = r.kodeDeler("sw x30, -16(x14)").filter(d => d.rolle).map(d => d.rolle);
  assert.deepEqual(lagring, ["opcode", "rs2", "imm", "rs1"]);
});

test("pastellfargene har lesbar tekst i lys og mørk modus, og sterke piler", async () => {
  // Samme WCAG-kontrast som over, men for tekst på pastellbakgrunn (lys) og dempet bakgrunn (mørk).
  const farger = await readFile(new URL("../src/data/tdt4160-forelesninger/forelesning-03/lec3-farger.ts", import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(farger, { compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 } });
  const { F3_FARGER } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
  const lum = hex => {
    const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const kontrast = (a, b) => {
    const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };
  for (const [rolle, f] of Object.entries(F3_FARGER)) {
    assert.ok(kontrast(f.tekst, f.bg) >= 4.5, `${rolle}: lys modus ${kontrast(f.tekst, f.bg).toFixed(2)}`);
    assert.ok(kontrast(f.mTekst, f.mBg) >= 4.5, `${rolle}: mørk modus ${kontrast(f.mTekst, f.mBg).toFixed(2)}`);
    assert.ok(kontrast(f.c, "#ffffff") >= 3, `${rolle}: piler og kanter for svake mot hvit side`);
  }
  // De sterke fargene er de samme som for bitfeltene, så piler og kanter stemmer med simulatorene.
  for (const [rolle, hex] of Object.entries(r.FELT_FARGE)) assert.equal(F3_FARGER[rolle].c, hex, rolle);
});
