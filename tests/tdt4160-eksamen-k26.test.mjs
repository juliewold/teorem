// Tester for eksamen K26 i TDT4160 (kontinuasjonseksamen 2026).
// Forventede verdier er kontrollert mot originaloppgaven (PDF) og sensorveiledningen. Der sensorveiledningen og oppgaven
// avviker, står avviket i siden og i testene, ikke bare i tallet.

import assert from "node:assert/strict";
import { existsSync, readFileSync, mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { test } from "node:test";
import ts from "typescript";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const kildeMappe = join(root, "src/data/tdt4160-forelesninger/eksamen/k26");
const tmp = mkdtempSync(join(tmpdir(), "t4160-k26-"));

// Kompilerer en TypeScript-fil uten avhengigheter til React, og importerer den.
async function importer(fil) {
  const kilde = readFileSync(join(kildeMappe, fil), "utf8");
  const { outputText } = ts.transpileModule(kilde, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  });
  const mål = join(tmp, fil.replace(/\.ts$/, ".mjs"));
  mkdirSync(dirname(mål), { recursive: true });
  writeFileSync(mål, outputText);
  return import(pathToFileURL(mål).href);
}

const logikk = await importer("k26-logikk.ts");

test("I-format: 0xFF6A0293 er addi x5, x20, -10", () => {
  const f = logikk.dekodIFormat(0xff6a0293);
  assert.equal(f.opcode, "0010011");
  assert.equal(f.rd, "00101");
  assert.equal(f.rs1, "10100");
  assert.equal(f.funct3, "000");
  assert.equal(f.imm, "111111110110");
  assert.equal(f.rdNummer, 5);
  assert.equal(f.rs1Nummer, 20);
  assert.equal(f.immDesimal, -10);
});

test("R-format: sub x2, x29, x17 med funct7 0110000 fra oppgavens tabell", () => {
  const bits = logikk.bygRFormat({ funct7: "0110000", rs2: "10001", rs1: "11101", funct3: "000", rd: "00010", opcode: "0110011" });
  assert.equal(bits.length, 32);
  assert.equal(logikk.felt(bits, 31, 25), "0110000");
  assert.equal(logikk.felt(bits, 24, 20), "10001");
  assert.equal(logikk.felt(bits, 19, 15), "11101");
  assert.equal(logikk.felt(bits, 14, 12), "000");
  assert.equal(logikk.felt(bits, 11, 7), "00010");
  assert.equal(logikk.felt(bits, 6, 0), "0110011");
});

test("R-format avviser felt som ikke gir 32 bit", () => {
  assert.throws(() => logikk.bygRFormat({ funct7: "0", rs2: "1", rs1: "1", funct3: "0", rd: "1", opcode: "0" }));
});

test("Heks til binær: 0x410c0000 har fortegn 0, eksponent 130 og fraksjon 3/32", () => {
  const f = logikk.dekodFlyttall(0x410c0000);
  assert.equal(f.s, "0");
  assert.equal(f.eksponent, 130);
  assert.equal(f.fraksjon, 3 / 32);
  assert.equal(f.verdi, 8.75);
});

test("Desimaltall til flyttall: 6,5 gir 0x40D00000", () => {
  const k = logikk.kodFlyttall(6.5);
  assert.equal(k.hex, "0x40D00000");
  assert.equal(k.bits.slice(1, 9), "10000001");
  assert.equal(k.bits.slice(9, 12), "101");
});

test("Lenket liste: x8 blir 42, og løkka besøker fire noder", () => {
  const { x8, besokte } = logikk.lenketListeSum(logikk.K26_MINNE, 0x10000000);
  assert.equal(x8, 42);
  assert.equal(besokte.length, 4);
  assert.deepEqual(besokte.map(b => b.data), [16, 14, 4, 8]);
  assert.equal(besokte.at(-1).offset, 0);
});

test("Samlebånd: 35 sykler, 31 med flyttet L4/L5, 32 med komparator, 28 med begge", () => {
  const b = logikk.SAMLEBAAND_BASIS;
  assert.equal(logikk.samlebaandSykler(b), 35);
  assert.equal(logikk.samlebaandSykler({ ...b, iterasjonSykler: 5 }), 31);
  assert.equal(logikk.samlebaandSykler({ ...b, hoppstraff: 1 }), 32);
  assert.equal(logikk.samlebaandSykler({ ...b, iterasjonSykler: 5, hoppstraff: 1 }), 28);
});

test("Ytelsesforbedring: 35/31 gir 12,9 prosent, og 35/28 gir 25 prosent", () => {
  assert.ok(Math.abs(logikk.ytelsesforbedring(35, 31) - 12.903) < 0.01);
  assert.equal(logikk.ytelsesforbedring(35, 28), 25);
});

test("AMAT: 0,9·2 + 0,05·17 + 0,05·67 = 6", () => {
  const verdi = logikk.amat({ l1Latens: 2, l1Treff: 0.9, l2Latens: 15, l2Treff: 0.5, minneLatens: 50 });
  assert.ok(Math.abs(verdi - 6) < 1e-9);
  const delsum = 0.9 * 2 + 0.05 * 17 + 0.05 * 67;
  assert.ok(Math.abs(verdi - delsum) < 1e-9);
});

test("Hurtigbuffer: offset 5 bit, indeks 9 bit og to veier gir 32 KiB", () => {
  const k = logikk.hurtigbufferKapasitet({ offsetBit: 5, indeksBit: 9, veier: 2 });
  assert.equal(k.blokkBytes, 32);
  assert.equal(k.sett, 512);
  assert.equal(k.bytes, 32768);
  assert.equal(k.kiB, 32);
});

// Strukturen i kildefilene: alle 20 deloppgaver er med, og poengene summerer til 100.
const oppgaveFiler = [1, 2, 3, 4, 5, 6].map(n => readFileSync(join(kildeMappe, `k26-oppgave-${n}.tsx`), "utf8"));
const alleKilder = oppgaveFiler.join("\n");

test("K26: 21 deloppgaver med kort, i riktig rekkefølge, og poengene summerer til 100", () => {
  const deler = [...alleKilder.matchAll(/del="(\d\.\d)"[\s\S]*?poeng=\{(\d+)\}/g)].map(m => ({ del: m[1], poeng: Number(m[2]) }));
  const forventet = ["1.1", "1.2", "1.3", "2.1", "2.2", "2.3", "3.1", "3.2", "3.3", "3.4", "4.1", "4.2", "5.1", "5.2", "5.3", "5.4", "5.5", "6.1", "6.2", "6.3", "6.4"];
  assert.equal(deler.length, forventet.length, `fant ${deler.length} deloppgaver`);
  assert.deepEqual(deler.map(d => d.del), forventet);
  assert.equal(deler.reduce((s, d) => s + d.poeng, 0), 100);
});

test("K26: oppgavesummene per oppgave er 21, 12, 16, 17, 22 og 12", () => {
  const sum = n => [...alleKilder.matchAll(new RegExp(`del="${n}\\.\\d"[\\s\\S]*?poeng=\\{(\\d+)\\}`, "g"))].reduce((s, m) => s + Number(m[1]), 0);
  assert.deepEqual([1, 2, 3, 4, 5, 6].map(sum), [21, 12, 16, 17, 22, 12]);
});

test("K26: figurene finnes i public-mappen", () => {
  const mappe = join(root, "public/tdt4160/eksamen-k26");
  for (const fil of ["k26-1-instruksjonstabell.png", "k26-2-enkeltsykel.png", "k26-2-alu-kontroll.png", "k26-3-ieee754.png", "k26-4-flersykel.png", "k26-5-registre-minne.png", "k26-5-samlebaand.png", "k26-6-adresseformat.png"]) {
    assert.ok(existsSync(join(mappe, fil)), `mangler ${fil}`);
  }
});

test("K26: referansekortets PDF ligger ikke i repoet", () => {
  assert.ok(!existsSync(join(root, "public/tdt4160/eksamen-k26/risc-v-reference-card-tdt4160.pdf")));
});

test("K26: oppgaveteksten gjengis med originale formuleringer", () => {
  const forventet = [
    "Angi maskinkode for instruksjonen",
    "Oppgi verdiene i binær med rett antall bit",
    "0xFF6A0293</em>. Oppgi verdiene i binær",
    "Hvis det er felt som ikke brukes, angir du strengen",
    "Du skal utføre instruksjonen",
    "Hvilket desimaltall representerer flyttallet",
    "Flersykelprosessoren skal utføre instruksjonen",
    "Assemblyprogrammet er ferdig når instruksjonen på linje 7 (L7) er fullført",
    "Hvor mange klokkesykler tar det å kjøre programmet?",
    "Foreslå en optimalisering som reduserer kjøretiden",
    "Hva blir gjennomsnittlig minneaksesstid for systemet beskrevet i tabellen over?",
    "Ett to-veis settassosiativt hurtigbuffer har adresseformatet over",
  ];
  for (const frase of forventet) assert.ok(alleKilder.includes(frase), `mangler: ${frase}`);
});

test("K26: vis-og-skjul-løsning finnes via Oppgavekort, og siden er koblet til routingen", () => {
  const side = readFileSync(join(root, "src/data/tdt4160-forelesninger/forside-oppstart.tsx"), "utf8");
  assert.ok(side.includes("eksamenSettFraKey"), "forsiden skal finne settet fra adressen");
  assert.ok(side.includes("EksamenSettSide"), "forsiden skal vise eksamenssiden");
  const kort = readFileSync(join(root, "src/data/tdt4160-forelesninger/shared/oppgavekort.tsx"), "utf8");
  assert.ok(kort.includes("<LectureFold"), "Oppgavekort skal være sammenleggbart");
});
