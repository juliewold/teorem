// Tester for forelesning 7 i TDT4160 (samlebåndsprosessoren med fem steg).
// Forventede verdier kommer fra læreboken (kapittel 4.6 og 4.7, figur 4.43 og figur 4.22), lysark 11–38 i forelesningen,
// og eksamen: D25 6.1 (kontrollsignaler), 23D 4a (avhengigheter), K24 3.2 (avhengigheter), og 22K 1 (klokkeperiode).
// Forelesning 7 importerer tallene fra forelesning 6, så begge modulene kompileres og lastes sammen.

import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { test } from "node:test";
import ts from "typescript";

const base = new URL("../src/data/tdt4160-forelesninger/", import.meta.url);
const tmp = await mkdtemp(join(tmpdir(), "t4160-f7-"));

// Kompilerer en TypeScript-fil til .mjs i en midlertidig mappe. Importene mellom forelesningene peker på .mjs-filene.
async function kompiler(relativSti) {
  const kilde = await readFile(new URL(relativSti, base), "utf8");
  const med = kilde.replace(/from "\.\.\/forelesning-06\/lec6-logikk"/g, 'from "../forelesning-06/lec6-logikk.mjs"');
  const { outputText } = ts.transpileModule(med, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  });
  const mål = join(tmp, relativSti.replace(/\.ts$/, ".mjs"));
  await mkdir(dirname(mål), { recursive: true });
  await writeFile(mål, outputText);
  return mål;
}

const lec6 = await import(pathToFileURL(await kompiler("forelesning-06/lec6-logikk.ts")).href);
const f7 = await import(pathToFileURL(await kompiler("forelesning-07/lec7-logikk.ts")).href);
const {
  STEG, K22_STEG_PS, PROGRAM, KONTROLLORD,
  klokkeperiode, idealKlokke, samlebandSykler, sammenlign, latensSamleband,
  stegVed, tidsdiagram, signalerIRegister, verdierIRegister,
  avhengigheter, farerFra, erFare, enkeltLatens,
} = f7;

// Hjelpere for å lese verdier i diagrammet og i kontrollordet.
const rad = (i) => tidsdiagram(5)[i];

// ---- Steg og klokkeperiode ----

test("fem steg i rekkefølgen IF, ID, EX, MEM, WB", () => {
  assert.deepEqual([...STEG], ["IF", "ID", "EX", "MEM", "WB"]);
});

test("klokkeperioden er det tregeste steget (200 ps i F6-tallene)", () => {
  assert.equal(klokkeperiode(), 200);
});

test("ideell klokkeperiode er 800 ps delt på 5 steg, altså 160 ps", () => {
  assert.equal(idealKlokke(), 160);
});

test("22K 1: klokkeperioden er det tregeste steget, 305 ps", () => {
  assert.equal(klokkeperiode(K22_STEG_PS), 305);
});

// ---- Oppstartskostnad og diagram ----

test("n instruksjoner bruker n + 4 sykler i samlebåndet", () => {
  assert.equal(samlebandSykler(1), 5);
  assert.equal(samlebandSykler(5), 9);
  assert.equal(samlebandSykler(96), 100);
  assert.equal(samlebandSykler(0), 0);
});

test("instruksjon 0 går gjennom alle fem stegene i sykel 1 til 5", () => {
  assert.deepEqual(rad(0), ["IF", "ID", "EX", "MEM", "WB", null, null, null, null]);
});

test("instruksjon 1 starter i sykel 2, og de to instruksjonene er i ulike steg samtidig", () => {
  assert.deepEqual(rad(1), [null, "IF", "ID", "EX", "MEM", "WB", null, null, null]);
  assert.equal(stegVed(0, 2), "ID");
  assert.equal(stegVed(1, 2), "IF");
});

test("stegVed gir null før instruksjonen er hentet og etter at den er fullført", () => {
  assert.equal(stegVed(2, 1), null);
  assert.equal(stegVed(0, 6), null);
});

// ---- Sammenligning av prosessorene ----

test("5 instruksjoner: enkeltsyklus 4000 ps, samlebånd 9 · 200 = 1800 ps, speedup 2,22", () => {
  const s = sammenlign(PROGRAM.fri);
  assert.equal(s.enkelt.klokke, 800);
  assert.equal(s.enkelt.tid, 4000);
  assert.equal(s.samlebånd.sykler, 9);
  assert.equal(s.samlebånd.tid, 1800);
  assert.ok(Math.abs(s.speedup - 4000 / 1800) < 1e-9);
  assert.ok(Math.abs(s.samlebånd.cpi - 1.8) < 1e-9);
});

test("flersykel for samme program: 21 sykler med fire sykler per addi/R og fem per lw", () => {
  const s = sammenlign(PROGRAM.fri);
  assert.equal(s.flersykel.sykler, 21);
  assert.equal(s.flersykel.tid, 4200);
  assert.ok(Math.abs(s.flersykel.cpi - 4.2) < 1e-9);
});

test("kontrollprogrammet (add, lw, beq): enkeltsyklus 2400 ps, samlebånd 7 · 200 = 1400 ps", () => {
  const s = sammenlign(PROGRAM.kontroll);
  assert.equal(s.enkelt.tid, 2400);
  assert.equal(s.samlebånd.tid, 1400);
  assert.ok(Math.abs(s.speedup - 2400 / 1400) < 1e-9);
});

test("ved mange instruksjoner nærmer speedupen seg 4 når stegene ikke er balanserte (800/200)", () => {
  const lw1000 = Array.from({ length: 1000 }, () => ({ tekst: "lw x5, 16(x4)", type: "lw", rd: "x5", rs1: "x4" }));
  const s = sammenlign(lw1000);
  assert.ok(s.speedup > 3.97 && s.speedup < 4, `speedup ${s.speedup}`);
});

test("ved perfekt balanse (160 ps per steg) nærmer speedupen seg 5", () => {
  const like = { IF: 160, ID: 160, EX: 160, MEM: 160, WB: 160 };
  const lw1000 = Array.from({ length: 1000 }, () => ({ tekst: "lw x5, 16(x4)", type: "lw", rd: "x5", rs1: "x4" }));
  const s = sammenlign(lw1000, like);
  assert.ok(s.speedup > 4.9 && s.speedup < 5, `speedup ${s.speedup}`);
});

test("latensen per instruksjon øker i samlebåndet (1000 ps mot 800 ps), mens gjennomstrømningen øker", () => {
  assert.equal(latensSamleband(), 1000);
  assert.equal(enkeltLatens("lw"), 800);
  assert.ok(latensSamleband() > enkeltLatens("lw"));
});

test("enkeltsyklus-latens for R, lw, sw og beq følger forelesning 6", () => {
  assert.equal(enkeltLatens("R"), 600);
  assert.equal(enkeltLatens("lw"), 800);
  assert.equal(enkeltLatens("sw"), 700);
  assert.equal(enkeltLatens("beq"), 500);
  assert.equal(enkeltLatens("addi"), 600);
});

test("flersykel for R, lw, sw og beq følger forelesning 6 (4, 5, 4 og 3 sykler)", () => {
  assert.equal(lec6.FORLOP.R.length, 4);
  assert.equal(lec6.FORLOP.lw.length, 5);
  assert.equal(lec6.FORLOP.sw.length, 4);
  assert.equal(lec6.FORLOP.beq.length, 3);
});

// ---- Kontrollsignaler (D25 6.1) ----

test("D25 6.1: kontrollsignalene i samlebåndsregistrene i klokkesyklusen med I1 sw i WB, I2 lw i MEM, I3 addi i EX og I4 beq i ID", () => {
  // Fasiten: ID/EX ALUSrc=1, MemWrite=0, MemRead=0, RegWrite=1 (I3). EX/MEM MemWrite=0, MemRead=1, RegWrite=1, MemtoReg=1 (I2).
  // MEM/WB RegWrite=0, MemtoReg=X (I1).
  const idEx = verdierIRegister("addi", "ID/EX");
  assert.equal(idEx.ALUSrc, 1);
  assert.equal(idEx.MemWrite, 0);
  assert.equal(idEx.MemRead, 0);
  assert.equal(idEx.RegWrite, 1);
  const exMem = verdierIRegister("lw", "EX/MEM");
  assert.equal(exMem.MemWrite, 0);
  assert.equal(exMem.MemRead, 1);
  assert.equal(exMem.RegWrite, 1);
  assert.equal(exMem.MemtoReg, 1);
  const memWb = verdierIRegister("sw", "MEM/WB");
  assert.equal(memWb.RegWrite, 0);
  assert.equal(memWb.MemtoReg, "X");
});

test("kontrollordet for lw, sw og beq følger læreboken: ALUOp 00, 00 og 01", () => {
  assert.equal(KONTROLLORD.lw.ALUOp, "00");
  assert.equal(KONTROLLORD.sw.ALUOp, "00");
  assert.equal(KONTROLLORD.beq.ALUOp, "01");
  assert.equal(KONTROLLORD.R.ALUOp, "10");
});

test("signalene i et register blir færre nedover, fordi steg er brukt opp", () => {
  assert.equal(signalerIRegister("IF/ID").length, 7);
  assert.equal(signalerIRegister("ID/EX").length, 7);
  assert.deepEqual(signalerIRegister("EX/MEM"), ["Branch", "MemRead", "MemWrite", "MemtoReg", "RegWrite"]);
  assert.deepEqual(signalerIRegister("MEM/WB"), ["MemtoReg", "RegWrite"]);
});

test("ALUSrc og ALUOp brukes i EX, så de er ikke i EX/MEM eller MEM/WB", () => {
  assert.ok(!signalerIRegister("EX/MEM").includes("ALUSrc"));
  assert.ok(!signalerIRegister("MEM/WB").includes("ALUOp"));
});

// ---- Avhengigheter og farer ----

test("K24 3.2: I2 er avhengig av I1, I4 av I3, I5 av I2 og I4", () => {
  const a = avhengigheter(PROGRAM.k24).map(x => [x.fra + 1, x.til + 1, x.reg]);
  assert.deepEqual(a, [[1, 2, "t1"], [3, 4, "t3"], [2, 5, "t2"], [4, 5, "t4"]]);
});

test("K24 3.2: I5 avhenger av I2 med avstand 3, og det er ikke en fare i denne designen", () => {
  const i2til5 = avhengigheter(PROGRAM.k24).find(x => x.fra === 1 && x.til === 4);
  assert.equal(i2til5.avstand, 3);
  assert.equal(erFare(i2til5), false);
  const farer = farerFra(PROGRAM.k24).map(x => [x.fra + 1, x.til + 1]);
  assert.deepEqual(farer, [[1, 2], [3, 4], [4, 5]]);
});

test("23D 4a: 2 og 1 gjelder a4, 3 og 1 gjelder a4, og 4 og 3 gjelder t1", () => {
  const a = avhengigheter(PROGRAM.d23).map(x => [x.til + 1, x.fra + 1, x.reg]);
  assert.deepEqual(a, [[2, 1, "a4"], [3, 1, "a4"], [4, 3, "t1"]]);
});

test("23D 4a: alle tre avhengighetene i 23D er farer, fordi avstandene er 1 og 2", () => {
  assert.equal(farerFra(PROGRAM.d23).length, 3);
});

test("x0 og zero regnes ikke som avhengighet, fordi de alltid er null", () => {
  assert.equal(avhengigheter(PROGRAM.fri).length, 0);
  assert.equal(avhengigheter(PROGRAM.kontroll).length, 0);
});

test("en avhengighet er ikke det samme som en fare, og det skal være tydelig i eksemplene", () => {
  const avhengig = avhengigheter(PROGRAM.k24);
  const farer = farerFra(PROGRAM.k24);
  assert.ok(avhengig.length > farer.length);
});

test("sw har ingen rd, og beq har ingen rd (skriver ikke til registerfila)", () => {
  assert.equal(PROGRAM.d23[1].rd, undefined);
  assert.equal(PROGRAM.kontroll[2].rd, undefined);
});

test("D25 6.1: i sykel 5 er I1 i WB, I2 i MEM, I3 i EX og I4 i ID", () => {
  assert.equal(stegVed(0, 5), "WB");
  assert.equal(stegVed(1, 5), "MEM");
  assert.equal(stegVed(2, 5), "EX");
  assert.equal(stegVed(3, 5), "ID");
});
