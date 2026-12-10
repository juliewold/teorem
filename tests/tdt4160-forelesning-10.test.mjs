// Tester for forelesning 10 i TDT4160 (minneadresser, hurtigbuffer, erstatning, skriving og aksesstid).
// Forventede verdier er hentet fra eksamensfasitene og fra lærebokens figurer, og står i kommentarene.

import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { test } from "node:test";
import ts from "typescript";

const base = new URL("../src/data/tdt4160-forelesninger/", import.meta.url);
const tmp = await mkdtemp(join(tmpdir(), "t4160-f10-"));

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

const m = await import(pathToFileURL(await kompiler("forelesning-10/lec10-logikk.ts")).href);
const {
  beregn, splitt, simuler, amat, amdahl, cpi, utforelsestid, matrisesnutt, matrisemultiplikasjon,
  EKS_8BYTE, EKS_8BYTE_SEKV, EKS_22D, EKS_22D_SEKV, EKS_23D, EKS_23D_SEKV, EKS_23D_REDESIGN,
  EKS_K25, EKS_D25, EKS_K26, EKS_D24,
} = m;

const L = adr => ({ adr, type: "L" });
const S = adr => ({ adr, type: "S" });

// ---- Adresseoppdeling og kapasitet ----

test("K26 6.3: 2-veis, 32 KiB, 32 byte blokker gir offset 5, indeks 9 og tag 18", () => {
  const b = beregn(EKS_K26);
  assert.equal(b.offsetBit, 5);
  assert.equal(b.indeksBit, 9);
  assert.equal(b.tagBit, 18);
  assert.equal(b.sett, 512);
  assert.equal(b.dataBit / 8 / 1024, 32, "32 KiB med data");
});

test("K25 4.2–4.4: 256 KiB direktetilordnet, 64 byte blokker gir offset 6, indeks 12, tag 14", () => {
  const b = beregn(EKS_K25);
  assert.equal(b.offsetBit, 6);
  assert.equal(b.indeksBit, 12);
  assert.equal(b.tagBit, 14);
  assert.equal(b.blokker, 4096);
  // Lagring av tagger: 4096 linjer × 14 bit = 56 Kibit, som er 7 KiB (eksamensfasit 4.4)
  assert.equal(b.blokker * 14, 56 * 1024);
});

test("D25 7.1–7.2: 2-veis, 256 KiB, 128 byte blokker gir offset 7, indeks 10, tag 15", () => {
  const b = beregn(EKS_D25);
  assert.equal(b.offsetBit, 7);
  assert.equal(b.indeksBit, 10);
  assert.equal(b.tagBit, 15);
  assert.equal(b.sett, 1024);
});

test("D24 5.2: 32 KiB direktetilordnet, 4 byte blokker gir indeks 13 og tag 17", () => {
  const b = beregn(EKS_D24);
  assert.equal(b.blokker, 8192);
  assert.equal(b.indeksBit, 13);
  assert.equal(b.tagBit, 17);
  assert.equal(b.offsetBit, 2);
});

test("23D 6: overhead er gyldig-bit + dirty + tag per linje, 8 linjer gir 64 bit", () => {
  const b = beregn(EKS_23D, "tilbake");
  assert.equal(b.blokker, 8);
  assert.equal(b.tagBit, 6);
  assert.equal(b.overheadPerLinje, 8);
  assert.equal(b.overhead, 64);
});

test("23D redesign: 4 sett og 2 veier gir 5 bit tag og overhead 56 bit", () => {
  const b = beregn(EKS_23D_REDESIGN, "tilbake");
  assert.equal(b.sett, 4);
  assert.equal(b.indeksBit, 2);
  assert.equal(b.tagBit, 5);
  assert.equal(b.overhead, 56);
});

test("grenseverdi: én sett og blokker på én byte", () => {
  const b = beregn({ adressebit: 8, kapasitet: 4, blokk: 1, veier: 4 });
  assert.equal(b.sett, 1, "ett sett");
  assert.equal(b.indeksBit, 0, "ingen indeksbit når det bare finnes ett sett");
  assert.equal(b.offsetBit, 0, "ingen offsetbit når blokka er én byte");
  assert.equal(b.tagBit, 8, "alle adressebit er tag");
});

test("ugyldig format (ikke to-potens) gir gyldig = false", () => {
  assert.equal(beregn({ adressebit: 32, kapasitet: 300, blokk: 32, veier: 1 }).gyldig, false);
});

test("datakapasitet og totalt lagringsbehov med overhead skilles", () => {
  const b = beregn(EKS_K26, "tilbake");
  assert.ok(b.totalBit > b.dataBit, "totalt lagringsbehov er større enn datakapasitet");
  assert.equal(b.totalBit - b.dataBit, b.overhead);
});

test("splitt: adressen 0x40 i 23D-formatet gir tag, indeks og offset", () => {
  const s = splitt(0b01000001, EKS_23D);
  assert.equal(s.offset, 1);
  assert.equal(s.indeks, 0);
  assert.equal(s.tag, 0b010000);
});

// ---- Direktetilordnet cache ----

test("forelesningens 8 byte-eksempel: 24 bom, 12 bom og 8 treff", () => {
  const r = simuler(EKS_8BYTE, EKS_8BYTE_SEKV);
  assert.deepEqual(r.steg.map(s => s.treff), [false, false, true]);
  assert.equal(r.steg[2].indeks, r.steg[1].indeks, "8 og 12 ligger i samme blokk");
});

test("22D 8: adressene er 0x2DB3, 0x06FC, 0x2DB8 og 0xAAAB, med tag, indeks og offset som i fasiten", () => {
  // Fasiten: 0010 1101 1011 0011, 0000 0110 1111 1100, 0010 1101 1011 1000, 1010 1010 1010 1011.
  assert.deepEqual(EKS_22D_SEKV.map(t => t.adr), [0x2DB3, 0x06FC, 0x2DB8, 0xAAAB]);
  const rader = EKS_22D_SEKV.map(t => splitt(t.adr, EKS_22D));
  const bin = (n, w) => n.toString(2).padStart(w, "0");
  assert.deepEqual(rader.map(r => bin(r.tag, 9)), ["001011011", "000001101", "001011011", "101010101"]);
  assert.deepEqual(rader.map(r => bin(r.indeks, 3)), ["011", "111", "011", "010"]);
  assert.deepEqual(rader.map(r => bin(r.offset, 4)), ["0011", "1100", "1000", "1011"]);
});

test("22D 8: fire adresser gir bom, bom, treff, bom", () => {
  const r = simuler(EKS_22D, EKS_22D_SEKV);
  assert.deepEqual(r.steg.map(s => s.treff), [false, false, true, false]);
  assert.equal(r.steg[0].tag, 0b001011011);
  assert.equal(r.steg[0].indeks, 0b011);
  assert.equal(r.steg[0].offset, 0b0011);
  assert.equal(r.steg[3].offset, 0b1011, "siste adresse har offset 1011, ikke 101 som står i løsningsforslaget");
});

test("hurtigbuffer uten gyldige linjer gir bom, og linjen blir gyldig etter innlasting", () => {
  const r = simuler(EKS_8BYTE, [L(24)]);
  assert.equal(r.steg[0].linjer[r.steg[0].indeks][0].gyldig, true);
  assert.equal(r.steg[0].innlastet, true, "hele blokken hentes fra minnet");
});

// ---- Assosiativitet og erstatning ----

test("23D 6: første kjøring gir 8 bom, og andre kjøring gir 0 bom", () => {
  const første = simuler(EKS_23D, EKS_23D_SEKV);
  assert.equal(første.bom, 8, "8 bom av 9 tilganger");
  assert.equal(første.treff, 1);
  const andre = simuler(EKS_23D, [...EKS_23D_SEKV, ...EKS_23D_SEKV]);
  const andreKjoring = andre.steg.slice(9);
  assert.ok(andreKjoring.every(s => s.treff), "andre kjøring er bare treff");
});

test("23D redesign: andre kjøring blir 100 % treff", () => {
  const r = simuler(EKS_23D_REDESIGN, [...EKS_23D_SEKV, ...EKS_23D_SEKV]);
  assert.ok(r.steg.slice(9).every(s => s.treff), "alle tilganger i andre kjøring treffer");
});

test("LRU oppdateres ved treff: en blokk som brukes igjen, blir ikke kastet", () => {
  // To-veis sett. Tilganger til blokker A, B og deretter A på nytt, så C. B er minst brukt, og skal kastes.
  const f = { adressebit: 16, kapasitet: 64, blokk: 16, veier: 2 };
  const A = 0, B = 64, C = 128; // alle i samme sett (4 sett, blokk 16, sett-indeks = bit 4..5)
  const r = simuler(f, [L(A), L(B), L(A), L(C), L(A)]);
  assert.deepEqual(r.steg.map(s => s.treff), [false, false, true, false, true], "A treffer også etter C");
  assert.equal(r.steg[3].utkastet.blokkNr, B / 16, "B blir kastet, ikke A");
});

test("LRU oppdateres ved bom: den nye blokka er den sist brukte", () => {
  const f = { adressebit: 16, kapasitet: 64, blokk: 16, veier: 2 };
  const r = simuler(f, [L(0), L(64), L(128)]);
  const sett = r.steg[2].indeks;
  assert.equal(r.steg[2].rekkefolge[sett][1], r.steg[2].veiValgt, "siste innlasting står sist i rekkefølgen");
});

test("fullt assosiativ cache med samme kapasitet fjerner konfliktbom", () => {
  // Direktetilordnet: 0, 64, 0, 64 kolliderer i samme linje. Fullt assosiativ har plass til begge.
  const direkte = { adressebit: 16, kapasitet: 64, blokk: 16, veier: 1 };
  const fullt = { adressebit: 16, kapasitet: 64, blokk: 16, veier: 4 };
  const seq = [L(0), L(64), L(0), L(64)];
  const d = simuler(direkte, seq);
  const f = simuler(fullt, seq);
  assert.equal(d.konflikt, 2, "to konfliktbom i den direktetilordnede cachen");
  assert.equal(f.bom, 2, "bare de to første er bom i den fullt assosiative");
  assert.equal(f.konflikt, 0);
});

test("bomklassifisering: første tilgang til en blokk er tvungen", () => {
  const r = simuler(EKS_8BYTE, EKS_8BYTE_SEKV);
  assert.equal(r.steg[0].klasse, "tvungen");
  assert.equal(r.steg[2].klasse, "treff");
});

test("erstatning med tilfeldig valg er deterministisk for samme frø", () => {
  const f = { adressebit: 16, kapasitet: 64, blokk: 16, veier: 4 };
  const seq = [0, 16, 32, 48, 64, 80, 96, 112].map(L);
  const a = simuler(f, seq, { erstatning: "tilfeldig", seed: 7 });
  const b = simuler(f, seq, { erstatning: "tilfeldig", seed: 7 });
  assert.deepEqual(a.steg.map(s => s.veiValgt), b.steg.map(s => s.veiValgt));
});

// ---- Skriveprinsipper ----

test("write-back: skriving setter dirty bit, og minnet oppdateres først ved utkasting", () => {
  const f = { adressebit: 16, kapasitet: 16, blokk: 16, veier: 1 };
  const r = simuler(f, [S(0), L(16)], { skriving: "tilbake" });
  assert.equal(r.steg[0].skrevetTilMinne, false, "ingen minneskriving ved skriving i cachen");
  assert.equal(r.steg[0].linjer[0][0].dirty, true, "dirty bit settes");
  assert.equal(r.steg[1].utkastet.dirty, true, "den utkastede blokka er dirty");
  assert.equal(r.steg[1].skrevetTilMinne, true, "minnet oppdateres når blokka kastes");
  assert.equal(r.minneSkriv, 1);
});

test("write-through: hver skriving går til minnet med en gang", () => {
  const f = { adressebit: 16, kapasitet: 16, blokk: 16, veier: 1 };
  const r = simuler(f, [L(0), S(0), S(0)], { skriving: "gjennom" });
  assert.equal(r.minneSkriv, 2);
  assert.ok(r.steg.slice(1).every(s => s.skrevetTilMinne));
  assert.equal(r.steg[1].linjer[0][0].dirty, false, "ingen dirty bit ved write-through");
});

test("no-write-allocate: skrivebom laster ikke inn blokka", () => {
  const f = { adressebit: 16, kapasitet: 16, blokk: 16, veier: 1 };
  const r = simuler(f, [S(0), L(0)], { allokering: "ingen" });
  assert.equal(r.steg[0].innlastet, false);
  assert.equal(r.steg[1].treff, false, "lesingen etterpå er fortsatt bom");
  assert.equal(r.steg[0].skrevetTilMinne, true);
});

test("write-allocate: skrivebom laster inn hele blokka", () => {
  const f = { adressebit: 16, kapasitet: 16, blokk: 16, veier: 1 };
  const r = simuler(f, [S(0), L(4)], { allokering: "alloker" });
  assert.equal(r.steg[0].innlastet, true);
  assert.equal(r.steg[1].treff, true, "neste lesing i samme blokk treffer");
});

test("innlasting skjer for hele blokka, og alle bytene i blokka treffer", () => {
  const f = { adressebit: 16, kapasitet: 64, blokk: 16, veier: 1 };
  const r = simuler(f, [L(0), L(5), L(15)]);
  assert.deepEqual(r.steg.map(s => s.treff), [false, true, true]);
});

// ---- Aksesstid, lokale og globale bomrater, CPI ----

test("K26 6.1–6.2: AMAT = 6 klokkesykler", () => {
  const r = amat([{ navn: "L1", latens: 2, bomrate: 0.1 }, { navn: "L2", latens: 15, bomrate: 0.5 }], 50);
  assert.equal(r.total, 6);
  assert.ok(Math.abs(r.globalBomrate - 0.05) < 1e-12, "5 % av alle forespørsler går til minnet");
});

test("D25 7.3–7.4: AMAT = 7,875 klokkesykler med lokale bomrater 15 % og 30 %", () => {
  const r = amat([{ navn: "L1", latens: 3, bomrate: 0.15 }, { navn: "L2", latens: 10, bomrate: 0.3 }], 75);
  assert.ok(Math.abs(r.total - 7.875) < 1e-9, `fikk ${r.total}`);
  assert.ok(Math.abs(r.globalBomrate - 0.045) < 1e-12, "globalt bom 4,5 %");
});

test("K24 4.2: ett nivå, 90 % treff og 20 klokkesykler i minnet gir AMAT 3 for program A", () => {
  const a = amat([{ navn: "Cache", latens: 1, bomrate: 0.1 }], 20);
  assert.ok(Math.abs(a.total - 3) < 1e-9);
  const b = amat([{ navn: "Cache", latens: 1, bomrate: 0.5 }], 20);
  assert.ok(Math.abs(b.total - 11) < 1e-9, "program B gir 11");
});

test("D24 5.3: to nivåer, 80 % og 60 % treff, og minne på 100 klokkesykler gir AMAT 11", () => {
  const r = amat([{ navn: "L1", latens: 1, bomrate: 0.2 }, { navn: "L2", latens: 10, bomrate: 0.4 }], 100);
  assert.ok(Math.abs(r.total - 11) < 1e-9, `fikk ${r.total}`);
});

test("D24 5.4: ett nivå gir AMAT 21, og to nivåer gir 11. Forholdet 11/21 og speed-up med 30 % venting blir 1,17", () => {
  const en = amat([{ navn: "L1", latens: 1, bomrate: 0.2 }], 100);
  const to = amat([{ navn: "L1", latens: 1, bomrate: 0.2 }, { navn: "L2", latens: 10, bomrate: 0.4 }], 100);
  assert.ok(Math.abs(en.total - 21) < 1e-9, `ett nivå fikk ${en.total}`);
  assert.ok(Math.abs(to.total / en.total - 11 / 21) < 1e-9);
  const speedup = amdahl(0.3, to.total / en.total);
  assert.ok(Math.abs(speedup - 1.1667) < 1e-3, `speed-up fikk ${speedup}`);
});

test("Amdahl: uendret del av kjøretiden står fast, og ingen forbedring gir speed-up 1", () => {
  assert.ok(Math.abs(amdahl(0.3, 1) - 1) < 1e-12);
  assert.ok(Math.abs(amdahl(0, 0.1) - 1) < 1e-12);
});

test("21D 6: L2-bom 60 % og 200 ns i minnet gir 130 ns per load, og 10 400 ns for 80 loads", () => {
  const r = amat([{ navn: "L2", latens: 10, bomrate: 0.6 }], 200);
  assert.ok(Math.abs(r.total - 130) < 1e-9);
  assert.ok(Math.abs(80 * r.total - 10400) < 1e-6);
});

test("teoretisk øving 6, oppgave 1a: 8 % bom i L1 og L2 bommer aldri gir 7,4 ns", () => {
  const r = amat([{ navn: "L1", latens: 3, bomrate: 0.08 }, { navn: "L2", latens: 55, bomrate: 0 }], 280);
  assert.ok(Math.abs(r.total - 7.4) < 1e-9, `fikk ${r.total}`);
});

test("teoretisk øving 6, oppgave 1b: 85 % treff i L1, 15 % bom i L2, minne 280 ns gir 15,3 ns", () => {
  const r = amat([{ navn: "L1", latens: 3, bomrate: 0.15 }, { navn: "L2", latens: 40, bomrate: 0.15 }], 280);
  assert.ok(Math.abs(r.total - 15.3) < 1e-9, `fikk ${r.total}`);
});

test("CPI og utførelsestid: CPI = grunn-CPI + minneforespørsler × AMAT", () => {
  const c = cpi(1, 0.3, 6);
  assert.ok(Math.abs(c - 2.8) < 1e-12);
  assert.equal(utforelsestid(100, 2, 0.5), 100);
});

// ---- Matrisetilganger og blokkering ----

test("22K 4: med 4 floats per blokk gir snutt 2 færre bom enn snutt 1", () => {
  const f = { adressebit: 16, kapasitet: 16, blokk: 4, veier: 4 }; // adresser og størrelser i floats: 16 totalt, 4 per blokk
  const s1 = simuler(f, matrisesnutt(1));
  const s2 = simuler(f, matrisesnutt(2));
  assert.ok(s2.bom < s1.bom, `snutt 2 gir ${s2.bom} bom, snutt 1 gir ${s1.bom}`);
});

test("22K 4: med 2 floats per blokk er rekkefølgen likegyldig", () => {
  const f = { adressebit: 16, kapasitet: 16, blokk: 2, veier: 8 }; // 16 floats totalt, 2 per blokk
  const s1 = simuler(f, matrisesnutt(1));
  const s2 = simuler(f, matrisesnutt(2));
  assert.equal(s1.bom, s2.bom);
});

test("blokkering i matrisemultiplikasjon gir samme antall tilganger som uten blokkering", () => {
  const n = 4;
  assert.equal(matrisemultiplikasjon(n, 2).length, matrisemultiplikasjon(n).length);
});
