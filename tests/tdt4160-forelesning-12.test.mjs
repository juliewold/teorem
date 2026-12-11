// Tester for forelesning 12 i TDT4160 (parallelle datamaskiner, T7).
// Forventede verdier er regnet ut fra oppgavene i K24, K25, D25 og 22K, og fra lærebokens figurer 5.40 og 6.19.

import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { test } from "node:test";
import ts from "typescript";

const base = new URL("../src/data/tdt4160-forelesninger/", import.meta.url);
const tmp = await mkdtemp(join(tmpdir(), "t4160-f12-"));

async function kompiler(relativSti) {
  const kilde = await readFile(new URL(relativSti, base), "utf8");
  const { outputText } = ts.transpileModule(kilde, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  });
  const mål = join(tmp, relativSti.replace(/\.ts$/, ".mjs"));
  await mkdir(dirname(mål), { recursive: true });
  await writeFile(mål, outputText);
  return import(pathToFileURL(mål).href);
}

const L = await kompiler("forelesning-12/lec12-logikk.ts");
const nær = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `forventet ${b}, fikk ${a}`);

// ---- Amdahls lov (T7.1) ----

test("Amdahl: 90 % parallell kjøring på 10 prosessorer gir 5,26 i speedup", () => {
  const r = L.amdahl(100, 0.9, 10);
  nær(r.seriell, 10);
  nær(r.parallell, 9);
  nær(r.tid, 19);
  nær(r.speedup, 100 / 19);
  nær(r.effektivitet, (100 / 19) / 10);
  nær(r.maks, 10);
});

test("Amdahl: én prosessor gir speedup 1, og ingen parallell del gir speedup 1 for alle p", () => {
  nær(L.amdahl(50, 0.7, 1).speedup, 1);
  for (const p of [1, 2, 16, 1024]) nær(L.amdahl(50, 0, p).speedup, 1);
});

test("Amdahl: helt parallelt program gir speedup lik p, og effektivitet 1", () => {
  for (const p of [2, 4, 64]) {
    const r = L.amdahl(10, 1, p);
    nær(r.speedup, p);
    nær(r.effektivitet, 1);
    assert.equal(r.maks, Number.POSITIVE_INFINITY);
  }
});

test("Amdahl: speedup går mot 1/(1−f) når antall prosessorer vokser", () => {
  const f = 0.95;
  nær(L.speedup(f, 1), 1);
  assert.ok(L.speedup(f, 1_000_000) < 1 / (1 - f));
  nær(L.speedup(f, 1_000_000), 1 / (1 - f), 1e-3);
  nær(L.amdahl(1, f, 1_000_000).maks, 20);
});

test("Amdahl: speedup-funksjonen og amdahl gir samme tall", () => {
  for (const [f, p] of [[0.5, 2], [0.75, 8], [0.99, 1024]]) nær(L.speedup(f, p), L.amdahl(1, f, p).speedup);
});

test("Amdahl: halvparten parallell på to prosessorer gir speedup 4/3 og effektivitet 2/3", () => {
  const r = L.amdahl(12, 0.5, 2);
  nær(r.speedup, 4 / 3);
  nær(r.effektivitet, 2 / 3);
});

test("Amdahl: ugyldige verdier kastes som RangeError", () => {
  assert.throws(() => L.amdahl(10, 1.2, 2), RangeError);
  assert.throws(() => L.amdahl(10, -0.1, 2), RangeError);
  assert.throws(() => L.amdahl(10, 0.5, 0), RangeError);
  assert.throws(() => L.amdahl(10, 0.5, 2.5), RangeError);
  assert.throws(() => L.amdahl(0, 0.5, 2), RangeError);
});

// ---- Skalering (T7.1) ----

test("Sterk skalering: samme problemstørrelse som Amdahl", () => {
  const r = L.sterkSkalering(10, 90, 10);
  nær(r.tid, 19);
  nær(r.speedup, 100 / 19);
});

test("Svak skalering: arbeid vokser med p, og tiden holder seg konstant", () => {
  const en = L.svakSkalering(2, 8, 1);
  const fire = L.svakSkalering(2, 8, 4);
  nær(en.arbeid, 10);
  nær(en.tid, 10);
  nær(fire.arbeid, 34);
  nær(fire.tid, 10);
  nær(fire.gjennomstromning, 3.4);
  nær(fire.gjennomstromning / en.gjennomstromning, 3.4);
});

// ---- Flynns taksonomi (T7.1) ----

test("Flynn: fire elementer med 1 til hvert gir 4 sykler på SISD og 1 sykel på SIMD og MIMD", () => {
  assert.equal(L.flynnEksempel("SISD", 4).klokkesykler, 4);
  const simd = L.flynnEksempel("SIMD", 4);
  assert.equal(simd.klokkesykler, 1);
  assert.equal(simd.instruksjonsstrommer, 1);
  assert.equal(simd.datastrommer, 4);
  assert.equal(simd.speedupMotSISD, 4);
  const mimd = L.flynnEksempel("MIMD", 4);
  assert.equal(mimd.prosessorer, 4);
  assert.equal(mimd.instruksjonsstrommer, 4);
  assert.equal(mimd.klokkesykler, 1);
});

test("Flynn: MISD har flere instruksjonsstrømmer på én datastrøm, og gir ingen speedup for ett element", () => {
  const r = L.flynnEksempel("MISD", 4);
  assert.equal(r.instruksjonsstrommer, 4);
  assert.equal(r.datastrommer, 1);
  assert.equal(r.klokkesykler, 4);
  assert.equal(r.speedupMotSISD, 1);
});

test("Flynn: ugyldig antall elementer kastes", () => {
  assert.throws(() => L.flynnEksempel("SIMD", 0), RangeError);
});

// ---- SIMD og forgrening (D25 8.2) ----

test("SIMD-forgrening: fire elementer, to med +1 og to med −1, gir to sykler", () => {
  const r = L.simdForgrening([true, true, false, false], 4);
  assert.equal(r.sykluser, 2);
  assert.equal(r.sykluserUtenForgrening, 1);
});

test("SIMD-forgrening: alle tar samme gren gir én sykel per gruppe", () => {
  assert.equal(L.simdForgrening([true, true, true, true], 4).sykluser, 1);
  assert.equal(L.simdForgrening([false, false, false, false], 4).sykluser, 1);
});

test("SIMD-forgrening: i < 4 gir ingen splitting i to grupper på fire", () => {
  const betingelser = [0, 1, 2, 3, 4, 5, 6, 7].map(i => i < 4);
  const r = L.simdForgrening(betingelser, 4);
  assert.deepEqual(r.passer, [1, 1]);
  assert.equal(r.sykluser, 2);
});

test("SIMD-forgrening: partall og oddetall gir to sykler i hver gruppe", () => {
  const betingelser = [0, 1, 2, 3, 4, 5, 6, 7].map(i => i % 2 === 0);
  const r = L.simdForgrening(betingelser, 4);
  assert.deepEqual(r.passer, [2, 2]);
  assert.equal(r.sykluser, 4);
});

// ---- Roofline (T7.1) ----

test("Roofline: kjerne 1 i læreboken (0,5 FLOP/byte) er minnebegrenset og gir 8 GFLOP/s", () => {
  const r = L.roofline(1, 2, 16, 16);
  nær(r.ai, 0.5);
  nær(r.minneGrense, 8);
  nær(r.oppnaaelig, 8);
  assert.equal(r.minnebegrenset, true);
  nær(r.ytelse, 8);
});

test("Roofline: kjerne 2 i læreboken (4 FLOP/byte) er beregningsbegrenset og gir 16 GFLOP/s", () => {
  const r = L.roofline(4, 1, 16, 16);
  nær(r.ai, 4);
  nær(r.oppnaaelig, 16);
  assert.equal(r.minnebegrenset, false);
  nær(r.ytelse, 16);
});

test("Roofline: knekkpunktet er topp / båndbredde", () => {
  nær(L.roofline(1, 1, 16, 16).knekk, 1);
  nær(L.roofline(1, 1, 100, 20).knekk, 5);
});

test("Roofline: ytelsen er aldri over toppen, og kjøretiden er den lengste av de to grensene", () => {
  for (const [ops, bytes] of [[1, 100], [100, 1], [5, 5]]) {
    const r = L.roofline(ops, bytes, 50, 10);
    assert.ok(r.ytelse <= 50 + 1e-9);
    nær(r.tid, Math.max(r.tidBeregning, r.tidMinne));
  }
});

test("Roofline: enheter. 512 GB/s og 10 GFLOP/s gir knekk på 0,0195 FLOP/byte", () => {
  nær(L.roofline(1, 1, 10, 512).knekk, 10 / 512);
});

test("Roofline: på knekkpunktet er programmet hverken minne- eller beregningsbegrenset, og ytelsen er topp", () => {
  const r = L.roofline(8, 2, 16, 4); // knekk = 16 / 4 = 4 FLOP/byte, og AI = 8 / 2 = 4
  nær(r.ai, 4);
  nær(r.knekk, 4);
  nær(r.oppnaaelig, 16);
  assert.equal(r.minnebegrenset, false);
});

test("Roofline: ytelsen er lik min(topp, båndbredde · AI) over et rutenett av verdier", () => {
  for (const ai of [0.01, 0.125, 0.5, 1, 4, 16, 64, 1000]) {
    for (const topp of [1, 16, 2000]) {
      for (const bw of [0.5, 16, 512]) {
        const r = L.roofline(ai * 1000, 1000, topp, bw);
        nær(r.ytelse, Math.min(topp, bw * ai), 1e-9 * topp);
        assert.ok(r.ytelse <= topp * (1 + 1e-12), "ytelsen er aldri over toppen");
      }
    }
  }
});

test("Roofline: null eller negative verdier kastes som RangeError", () => {
  assert.throws(() => L.roofline(0, 1, 1, 1), RangeError);
  assert.throws(() => L.roofline(1, 0, 1, 1), RangeError);
  assert.throws(() => L.roofline(1, 1, -1, 1), RangeError);
  assert.throws(() => L.roofline(1, 1, 1, 0), RangeError);
});

// ---- Akselerator (K24 oppgave 5) ----

const oppsett = { cpuMinne: 32, aksMinne: 512, buss: 4, cpuGOps: 2, aksGOps: 10 };

test("K24 5.1: program C tar 40 s på CPU og 10,25 s på akseleratoren, med speedup 3,9", () => {
  const r = L.akseleratorTid({ ...oppsett, datasett: 8, utdata: 1, opsPerByte: 10 });
  nær(r.cpuTid, 40);
  nær(r.aksTid, 10.25);
  nær(r.beregning, 8);
  nær(r.speedup, 40 / 10.25, 1e-9);
  assert.ok(Math.abs(r.speedup - 3.9) < 0.05);
});

test("K24 5.2: program D tar 0,5 s på CPU og 0,85 s på akseleratoren, og CPU er best", () => {
  const r = L.akseleratorTid({ ...oppsett, datasett: 2, utdata: 1, opsPerByte: 0.5 });
  nær(r.cpuTid, 0.5);
  nær(r.aksTid, 0.85);
  assert.ok(r.speedup < 1);
});

test("Akselerator: uten overføring er speedup lik ytelsesforholdet 5", () => {
  const r = L.akseleratorTid({ ...oppsett, aksGOps: 10, cpuGOps: 2, buss: 1e12, datasett: 8, utdata: 0, opsPerByte: 10, aksMinne: 1e12, cpuMinne: 1e12 });
  nær(r.speedup, 5, 1e-6);
});

// ---- Cachekoherens og MSI (T7.2) ----

test("MSI: lærebokens eksempel (figur 5.40) gir disse verdiene i hvert steg", () => {
  const { tilstander, steg } = L.kjorKoherens(L.LAREBOKEN_540);
  const [, a1, b1, a2, b2] = tilstander;
  assert.deepEqual(a1.cache.A, { tilstand: "S", verdi: 0 });
  assert.deepEqual(a1.cache.B, { tilstand: "I", verdi: null });
  assert.equal(a1.minne, 0);
  assert.deepEqual(b1.cache.A, { tilstand: "S", verdi: 0 });
  assert.deepEqual(b1.cache.B, { tilstand: "S", verdi: 0 });
  assert.deepEqual(a2.cache.A, { tilstand: "M", verdi: 1 });
  assert.deepEqual(a2.cache.B, { tilstand: "I", verdi: null });
  assert.equal(a2.minne, 0);
  assert.deepEqual(b2.cache.A, { tilstand: "S", verdi: 1 });
  assert.deepEqual(b2.cache.B, { tilstand: "S", verdi: 1 });
  assert.equal(b2.minne, 1);
  assert.equal(steg[2].buss, "Invalidering");
  assert.match(steg[3].buss, /BusRd/);
});

test("MSI: skriv på en I-linje gir skrivebom, og minnet blir ikke oppdatert før den andre leser", () => {
  const { tilstander, steg } = L.kjorKoherens([{ kjerne: "B", type: "skriv", verdi: 5 }, { kjerne: "A", type: "les" }]);
  assert.equal(steg[0].buss, "Skrivebom (BusRdX)");
  assert.deepEqual(tilstander[1].cache.B, { tilstand: "M", verdi: 5 });
  assert.equal(tilstander[1].minne, 0);
  assert.deepEqual(tilstander[2].cache.A, { tilstand: "S", verdi: 5 });
  assert.deepEqual(tilstander[2].cache.B, { tilstand: "S", verdi: 5 });
  assert.equal(tilstander[2].minne, 5);
});

test("MSI: en delt kopi blir ugyldig når en annen kjerne skriver", () => {
  const { tilstander } = L.kjorKoherens([{ kjerne: "A", type: "les" }, { kjerne: "B", type: "les" }, { kjerne: "A", type: "skriv", verdi: 9 }]);
  assert.deepEqual(tilstander[3].cache.B, { tilstand: "I", verdi: null });
  assert.deepEqual(tilstander[3].cache.A, { tilstand: "M", verdi: 9 });
});

test("MSI: lesing fra egen M-kopi er treff og endrer ingenting", () => {
  const { tilstander, steg } = L.kjorKoherens([{ kjerne: "A", type: "skriv", verdi: 3 }, { kjerne: "A", type: "les" }]);
  assert.deepEqual(tilstander[2], tilstander[1]);
  assert.equal(steg[1].buss, "Ingen");
});

test("MSI: skriv mot en endret M-kopi i en annen kjerne skriver verdien tilbake, og den gamle kopien blir ugyldig", () => {
  const { tilstander, steg } = L.kjorKoherens([{ kjerne: "B", type: "skriv", verdi: 5 }, { kjerne: "A", type: "skriv", verdi: 8 }]);
  assert.equal(tilstander[2].minne, 5);
  assert.deepEqual(tilstander[2].cache.B, { tilstand: "I", verdi: null });
  assert.deepEqual(tilstander[2].cache.A, { tilstand: "M", verdi: 8 });
  assert.match(steg[1].beskrivelse, /skriver den tilbake/);
});

test("MSI: etter en skriv er minnet utdatert til den endrede kopien skrives tilbake", () => {
  const { tilstander } = L.kjorKoherens([{ kjerne: "A", type: "skriv", verdi: 3 }, { kjerne: "A", type: "skriv", verdi: 4 }]);
  assert.equal(tilstander[2].minne, 0);
  assert.deepEqual(tilstander[2].cache.A, { tilstand: "M", verdi: 4 });
});

// ---- Minnekonsistens (T7.2) ----

test("Konsistens: de lovlige utfallene er (x1, x2) = (7, 0), (1, 0) og (1, 3)", () => {
  const utfall = L.lovligeUtfall().map(u => `${u.x1},${u.x2}`);
  assert.deepEqual(utfall, ["1,0", "1,3", "7,0"]);
});

test("Konsistens: (7, 3) er umulig når hver prosess holder programrekkefølgen", () => {
  const utfall = L.lovligeUtfall().map(u => `${u.x1},${u.x2}`);
  assert.ok(!utfall.includes("7,3"));
});

test("Konsistens: alle seks flettinger holder programrekkefølgen i hver prosess", () => {
  assert.equal(L.FLETINGER.length, 6);
  for (const f of L.FLETINGER) {
    assert.ok(f.indexOf("P0: minne[4] ← 0") < f.indexOf("P0: x1 ← minne[8]"));
    assert.ok(f.indexOf("P1: minne[8] ← 1") < f.indexOf("P1: x2 ← minne[4]"));
  }
});

// ---- Synkronisering (T7.2) ----

test("Synkronisering: uten lås mister vi én økning, og med lås blir begge telt med", () => {
  assert.equal(L.tellerUtenLas(5).x, 6);
  assert.equal(L.tellerMedLas(5), 7);
});

// ---- Eksamenskort: 22K oppgave 9 ----

test("22K 9: CPI for én kjerne er 1,3456, ikke 1,36 som løsningsforslaget skriver", () => {
  const cpi1 = L.cpiEnkeltkjerne(345622, 10_000_000, 10);
  nær(cpi1, 1.345622, 1e-9);
  assert.ok(Math.abs(cpi1 - 1.36) > 0.01);
});

test("22K 9: grensen for flerkjerne er 0,7126, altså under 0,71", () => {
  const cpi1 = L.cpiEnkeltkjerne(345622, 10_000_000, 10);
  const grense = L.grenseFlerkjerne(cpi1, 452123, 10_000_000, 14);
  nær(grense, 0.7126498, 1e-6);
  assert.ok(grense > 0.71 && grense < 0.7127);
});

// ---- Kommunikasjon, venting og NUMA ----

test("Kommunikasjon: uten kommunikasjon er resultatet som Amdahl", () => {
  const r = L.amdahlKommunikasjon(100, 0.9, 10, 0);
  nær(r.tid, 19);
  nær(r.speedup, L.amdahl(100, 0.9, 10).speedup);
});

test("Kommunikasjon: 0,5 tidsenheter per ekstra prosessor gir 4,5 i ekstra tid og lavere speedup", () => {
  const r = L.amdahlKommunikasjon(100, 0.9, 10, 0.5);
  nær(r.tid, 19 + 4.5);
  assert.ok(r.speedup < L.amdahl(100, 0.9, 10).speedup);
});

test("Venting: 10 prosessorer, 90 % parallelt og ingen kommunikasjon gir 90 tidsenheter venting", () => {
  nær(L.amdahlKommunikasjon(100, 0.9, 10, 0).venting, 90);
});

test("Venting: én prosessor har ingen venting", () => {
  nær(L.amdahlKommunikasjon(100, 0.9, 1, 0).venting, 0);
});

test("NUMA: halvparten lokal med 100 og 300 klokkesykler gir 200", () => {
  nær(L.numaLatens(0.5, 100, 300), 200);
  nær(L.numaLatens(1, 100, 300), 100);
  nær(L.numaLatens(0, 100, 300), 300);
});

test("NUMA: ugyldig andel kastes", () => {
  assert.throws(() => L.numaLatens(1.5, 100, 300), RangeError);
});
