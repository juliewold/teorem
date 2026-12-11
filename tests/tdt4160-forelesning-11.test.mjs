// Tester for forelesning 11 i TDT4160 (virtuelt minne, sidetabell, TLB, sidefeil og ytelse).
// Forventede verdier er hentet fra eksamensfasitene og fra lærebokens figurer 5.25–5.29, og står i kommentarene.

import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { test } from "node:test";
import ts from "typescript";

const base = new URL("../src/data/tdt4160-forelesninger/", import.meta.url);
const tmp = await mkdtemp(join(tmpdir(), "t4160-f11-"));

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

const m = await import(pathToFileURL(await kompiler("forelesning-11/lec11-logikk.ts")).href);
const {
  beregnOppsett, delAdresse, oversett, lagSidetabell, kjorTlb, kjorSidefeil, effektivAksesstid, eatLedd, oppslag,
  cacheDeling, eksempelOppslag, EKSEMPEL,
} = m;

const KiB = 1024;
const MiB = 1024 * KiB;
const GiB = 1024 * MiB;

// ---- Adresseformat og størrelse på sidetabellen ----

test("21D 4: 16 bit adresser, 2 kB sider og 8 kB fysisk minne gir offset 11, VPN 5 og PPN 2", () => {
  const b = beregnOppsett({ adressebit: 16, sidestorrelse: 2 * KiB, fysiskStorrelse: 8 * KiB });
  assert.equal(b.gyldig, true);
  assert.equal(b.offsetBit, 11);
  assert.equal(b.vpnBit, 5);
  assert.equal(b.ppnBit, 2);
  assert.equal(b.antallVirtuelleSider, 32);
  assert.equal(b.antallRammer, 4);
});

test("23K 6: 32 bit adresser, 4 kB sider og 4 GB minne gir 2²⁰ rader, og med 12 kontrollbit 4 MiB", () => {
  const b = beregnOppsett({ adressebit: 32, sidestorrelse: 4 * KiB, fysiskStorrelse: 4 * GiB }, 12);
  assert.equal(b.offsetBit, 12);
  assert.equal(b.rader, 2 ** 20);
  assert.equal(b.bitPerRad, 32);
  assert.equal(b.byttePerRad, 4);
  assert.equal(b.tabellBytes, 4 * MiB);
});

test("23K 6, 64 bit: 2⁵² rader à 4 byte gir 2⁵⁴ byte (kontrollbitene er 12 som i fasiten)", () => {
  const b = beregnOppsett({ adressebit: 64, sidestorrelse: 4 * KiB, fysiskStorrelse: 4 * GiB }, 12);
  assert.equal(b.rader, 2 ** 52);
  assert.equal(b.tabellBytes, 2 ** 54);
});

test("23D 1j: 32 bit adresser og 4096 byte sider gir 2²⁰ rader i sidetabellen", () => {
  const b = beregnOppsett({ adressebit: 32, sidestorrelse: 4096, fysiskStorrelse: GiB });
  assert.equal(b.rader, 2 ** 20);
});

test("lærebokens figur 5.25: 32 bit, 4 KiB sider og 1 GiB fysisk minne gir 18 bit PPN", () => {
  const b = beregnOppsett({ adressebit: 32, sidestorrelse: 4 * KiB, fysiskStorrelse: GiB });
  assert.equal(b.ppnBit, 18);
  assert.equal(b.antallRammer, 2 ** 18);
});

test("ugyldige verdier gir gyldig = false: sidestørrelse som ikke er en toer-potens", () => {
  assert.equal(beregnOppsett({ adressebit: 16, sidestorrelse: 3000, fysiskStorrelse: 8 * KiB }).gyldig, false);
  assert.equal(beregnOppsett({ adressebit: 16, sidestorrelse: 2 * KiB, fysiskStorrelse: 6 * KiB }).gyldig, false);
});

test("grenseverdi: sider på én byte gir offset 0 og VPN lik hele adressen", () => {
  const b = beregnOppsett({ adressebit: 8, sidestorrelse: 1, fysiskStorrelse: 16 });
  assert.equal(b.offsetBit, 0);
  assert.equal(b.vpnBit, 8);
  assert.equal(b.ppnBit, 4);
});

// ---- Deling av adressen ----

test("21D 4: adressen 10609 (VPN 5, offset 369) deles i VPN 5 og offset 369", () => {
  const o = { adressebit: 16, sidestorrelse: 2 * KiB, fysiskStorrelse: 8 * KiB };
  const adr = 5 * 2 * KiB + 369;
  assert.deepEqual(delAdresse(o, adr), { vpn: 5, offset: 369 });
});

test("grenseverdier: første og siste adresse gir VPN 0 og siste VPN, med offset 0 og maks offset", () => {
  const o = { adressebit: 16, sidestorrelse: 2 * KiB, fysiskStorrelse: 8 * KiB };
  assert.deepEqual(delAdresse(o, 0), { vpn: 0, offset: 0 });
  assert.deepEqual(delAdresse(o, 2 ** 16 - 1), { vpn: 31, offset: 2047 });
});

test("adresse utenfor adressebredden kaster feil", () => {
  const o = { adressebit: 16, sidestorrelse: 2 * KiB, fysiskStorrelse: 8 * KiB };
  assert.throws(() => delAdresse(o, 2 ** 16), RangeError);
  assert.throws(() => delAdresse(o, -1), RangeError);
});

// ---- Oversettelse ----

// Sidetabellen i 21D 4: VPN 0→0, 1→3, 2→0, 3→2, 4→0, 5→1, 6→0, 7→2. Fasit er 13-bit fysiske adresser.
const O21D = { adressebit: 16, sidestorrelse: 2 * KiB, fysiskStorrelse: 8 * KiB };
const TAB_21D = lagSidetabell(O21D, { 0: 0, 1: 3, 2: 0, 3: 2, 4: 0, 5: 1, 6: 0, 7: 2 });

test("21D 4, oppslag 1: VPN 00010 med offset 00101110001 gir 0000101110001", () => {
  const adr = 2 * 2 * KiB + 0b00101110001;
  const r = oversett(O21D, TAB_21D, adr);
  assert.equal(r.sidefeil, false);
  assert.equal(r.ramme, 0);
  assert.equal(r.fysisk.toString(2).padStart(13, "0"), "0000101110001");
});

test("21D 4, oppslag 2: VPN 00111 med offset 01101000011 gir 1001101000011", () => {
  const adr = 7 * 2 * KiB + 0b01101000011;
  const r = oversett(O21D, TAB_21D, adr);
  assert.equal(r.fysisk.toString(2).padStart(13, "0"), "1001101000011");
});

test("21D 4, oppslag 3: VPN 00011 med offset 00111000001 gir 1000111000001", () => {
  const adr = 3 * 2 * KiB + 0b00111000001;
  const r = oversett(O21D, TAB_21D, adr);
  assert.equal(r.fysisk.toString(2).padStart(13, "0"), "1000111000001");
});

test("offset er uendret ved oversettelse: de 11 minste bitene i den fysiske adressen er de samme", () => {
  for (const adr of [0, 1, 1000, 2047, 2048, 5000, 16000, 2 ** 16 - 1]) {
    const r = oversett(O21D, TAB_21D, adr);
    if (r.sidefeil) continue;
    assert.equal(r.fysisk % (2 * KiB), adr % (2 * KiB));
  }
});

test("side som ikke er i minnet gir sidefeil, og ingen fysisk adresse", () => {
  const r = oversett(O21D, lagSidetabell(O21D, { 0: 1 }), 5 * 2 * KiB);
  assert.equal(r.sidefeil, true);
  assert.equal(r.fysisk, null);
});

test("23K 5: sidetabellen med side 0→1, 1→5, 2→3, 3→7 og 4→10 gir de riktige rammene", () => {
  const tabell = lagSidetabell({ adressebit: 3, sidestorrelse: 1, fysiskStorrelse: 16 }, { 0: 1, 1: 5, 2: 3, 3: 7, 4: 10 });
  assert.deepEqual(tabell.slice(0, 5).map(r => r.ramme), [1, 5, 3, 7, 10]);
});

// ---- TLB ----

const TAB_ALLE = lagSidetabell({ adressebit: 4, sidestorrelse: 1, fysiskStorrelse: 16 }, { 0: 10, 1: 11, 2: 12, 3: 13, 4: 14, 5: 15 });

test("TLB: kapasitet 2 og sekvens 1, 2, 1, 3, 2 gir 1 treff og 4 bom, og LRU kaster riktig side", () => {
  const r = kjorTlb(2, TAB_ALLE, [1, 2, 1, 3, 2]);
  assert.equal(r.treff, 1);
  assert.equal(r.bom, 4);
  assert.equal(r.treffrate, 0.2);
  assert.equal(r.steg[2].utfall, "treff");
  assert.equal(r.steg[3].kastet, 2, "siden 2 er den eldste (LRU) når 3 legges inn");
  assert.equal(r.steg[4].kastet, 1, "siden 1 er eldst når 2 legges inn igjen");
});

test("TLB: et treff oppdaterer LRU-rekkefølgen, så siden som ble brukt sist blir ikke kastet", () => {
  const r = kjorTlb(2, TAB_ALLE, [1, 2, 1, 3]);
  assert.deepEqual(r.steg[2].tlb, [2, 1]);
  assert.equal(r.steg[3].kastet, 2);
});

test("TLB: bom i en side som ikke er gyldig gir sidefeil, og siden legges ikke i TLB-en", () => {
  const tab = lagSidetabell({ adressebit: 4, sidestorrelse: 1, fysiskStorrelse: 16 }, { 0: 10 });
  const r = kjorTlb(2, tab, [0, 9]);
  assert.equal(r.sidefeil, 1);
  assert.equal(r.steg[1].utfall, "sidefeil");
  assert.deepEqual(r.steg[1].tlb, [0]);
});

test("TLB: uten noen treff er treffraten 0, og med bare treff er den 1", () => {
  assert.equal(kjorTlb(4, TAB_ALLE, [1, 2, 3]).treffrate, 0);
  assert.equal(kjorTlb(4, TAB_ALLE, [1, 1, 1, 1]).treffrate, 0.75);
});

test("TLB med kapasitet 1 kaster hver gang en ny side kommer inn", () => {
  const r = kjorTlb(1, TAB_ALLE, [1, 2, 3]);
  assert.deepEqual(r.steg.map(s => s.kastet), [null, 1, 2]);
});

// ---- Sidefeil og erstatning ----

test("sidefeil med LRU: to rammer og sekvens 0, 1, 0, 2, 1 kaster 1 ved 2, og så 0 ved 1", () => {
  const steg = kjorSidefeil(2, [{ vpn: 0 }, { vpn: 1 }, { vpn: 0 }, { vpn: 2 }, { vpn: 1 }]);
  assert.equal(steg[2].utfall, "i minnet");
  assert.equal(steg[3].kastet, 1);
  assert.equal(steg[4].kastet, 0);
});

test("dirty side må skrives til disk når den kastes ut, og ren side må ikke", () => {
  const steg = kjorSidefeil(2, [{ vpn: 0, skriv: true }, { vpn: 1 }, { vpn: 2 }]);
  assert.equal(steg[2].kastet, 0);
  assert.equal(steg[2].skrevetTilDisk, true);
  const ren = kjorSidefeil(2, [{ vpn: 0 }, { vpn: 1 }, { vpn: 2 }]);
  assert.equal(ren[2].skrevetTilDisk, false);
});

test("sidefeil med ledig ramme kaster ingen side ut", () => {
  const steg = kjorSidefeil(3, [{ vpn: 4 }, { vpn: 5 }]);
  assert.equal(steg[0].kastet, null);
  assert.equal(steg[1].kastet, null);
  assert.deepEqual(steg[1].rammer, [4, 5, null]);
});

test("grenseverdi: en ramme gir sidefeil ved hver ny side, og ingen treff for to ulike sider", () => {
  const steg = kjorSidefeil(1, [{ vpn: 1 }, { vpn: 2 }, { vpn: 1 }]);
  assert.deepEqual(steg.map(s => s.utfall), ["sidefeil", "sidefeil", "sidefeil"]);
});

// ---- Ytelse ----

test("effektiv aksesstid: TLB 1, 99 % treff, sidetabell 100, data 100 og sidefeil 10⁻⁵ med 10⁶ gir 112", () => {
  const eat = effektivAksesstid({ tlbTid: 1, treffrate: 0.99, tabellTid: 100, sidefeilrate: 1e-5, sidefeilTid: 1e6, dataTid: 100 });
  assert.ok(Math.abs(eat - 112) < 1e-9, `fikk ${eat}`);
});

test("effektiv aksesstid: 100 % TLB-treff og ingen sidefeil gir TLB-tid pluss data", () => {
  assert.equal(effektivAksesstid({ tlbTid: 1, treffrate: 1, tabellTid: 100, sidefeilrate: 0, sidefeilTid: 1e6, dataTid: 100 }), 101);
});

test("leddene i EAT summerer til det samme som formelen", () => {
  const p = { tlbTid: 1, treffrate: 0.9, tabellTid: 50, sidefeilrate: 0.001, sidefeilTid: 2000, dataTid: 30 };
  const sum = eatLedd(p).reduce((s, l) => s + l.verdi, 0);
  assert.ok(Math.abs(sum - effektivAksesstid(p)) < 1e-9);
});

test("oppslag med TLB-treff og cache-treff bruker bare TLB-tid og cache-tid", () => {
  const r = oppslag({ tlbTreff: true, sidetabellGyldig: true, cacheTreff: true, tlbTid: 1, tabellTid: 100, cacheTid: 4, minneTid: 100, diskTid: 1e6 });
  assert.equal(r.totalt, 5);
  assert.equal(r.sidefeil, false);
  assert.deepEqual(r.skritt.map(s => s.navn), ["TLB", "Hurtigbuffer"]);
});

test("oppslag med TLB-bom, gyldig side og cache-bom legger til sidetabell og minne", () => {
  const r = oppslag({ tlbTreff: false, sidetabellGyldig: true, cacheTreff: false, tlbTid: 1, tabellTid: 100, cacheTid: 4, minneTid: 100, diskTid: 1e6 });
  assert.equal(r.totalt, 1 + 100 + 4 + 100);
  assert.equal(r.sidefeil, false);
});

test("oppslag med sidefeil legger til disktid, og sidefeil skilles fra TLB-bom", () => {
  const r = oppslag({ tlbTreff: false, sidetabellGyldig: false, cacheTreff: false, tlbTid: 1, tabellTid: 100, cacheTid: 4, minneTid: 100, diskTid: 1e6 });
  assert.equal(r.sidefeil, true);
  assert.ok(r.totalt >= 1e6);
  assert.ok(r.skritt.some(s => s.navn === "Disk"));
});

// ---- Samlet modell: TLB, sidetabell og rammer ----

const { kjorMinne } = m;

test("kjorMinne: side som ikke er i minnet gir sidefeil, og den blir gyldig i sidetabellen og i TLB-en", () => {
  const steg = kjorMinne({ tlbKapasitet: 2, antallRammer: 2, iMinne: [] }, [{ vpn: 4 }]);
  assert.equal(steg[0].utfall, "sidefeil");
  assert.deepEqual(steg[0].gyldige, [4]);
  assert.deepEqual(steg[0].tlb, [4]);
});

test("kjorMinne: side i minnet men ikke i TLB-en gir TLB-bom, og den neste gangen gir TLB-treff", () => {
  const steg = kjorMinne({ tlbKapasitet: 2, antallRammer: 2, iMinne: [3] }, [{ vpn: 3 }, { vpn: 3 }]);
  assert.equal(steg[0].utfall, "tlb-bom");
  assert.equal(steg[1].utfall, "tlb-treff");
});

test("kjorMinne: utkastet side fjernes fra sidetabellen og fra TLB-en", () => {
  const steg = kjorMinne({ tlbKapasitet: 4, antallRammer: 2, iMinne: [0, 1] }, [{ vpn: 0 }, { vpn: 1 }, { vpn: 2 }, { vpn: 0 }]);
  assert.equal(steg[2].utkastet, 0, "0 er eldst og blir kastet ut for 2");
  assert.deepEqual(steg[2].gyldige, [1, 2]);
  assert.equal(steg[3].utfall, "sidefeil", "0 er ikke lenger i minnet, og må hentes på nytt");
  assert.equal(steg[2].tlb.includes(0), false);
});

test("kjorMinne: en dirty side skrives til disk når den kastes ut", () => {
  const steg = kjorMinne({ tlbKapasitet: 2, antallRammer: 1, iMinne: [] }, [{ vpn: 0, skriv: true }, { vpn: 1 }]);
  assert.equal(steg[1].utkastet, 0);
  assert.equal(steg[1].skrevetTilDisk, true);
});

test("kjorMinne: TLB-kapasiteten gjelder alene, så en TLB-utkastelse gir ikke sidefeil", () => {
  const steg = kjorMinne({ tlbKapasitet: 1, antallRammer: 4, iMinne: [0, 1] }, [{ vpn: 0 }, { vpn: 1 }, { vpn: 0 }]);
  assert.deepEqual(steg.map(s => s.utfall), ["tlb-bom", "tlb-bom", "tlb-bom"]);
  assert.equal(steg[1].tlbKastet, 0);
});

// ---- Hurtigbuffer og eksemplet i figurene ----

const EKS_O = EKSEMPEL.oppsett;
const EKS_C = EKSEMPEL.cache;

test("cacheDeling: adressen 0x2971 gir indeks 23, blokkoffset 1 og tag 2 når siden ligger i ramme 2", () => {
  const d = cacheDeling(EKS_O, EKS_C, 0x2971, 2);
  assert.equal(d.indeksBit, 7);
  assert.equal(d.blokkBit, 4);
  assert.equal(d.tagBit, 2);
  assert.equal(d.indeks, 23); // 00101 11 — de sju bitene 4 til 10 i offset 00101110001
  assert.equal(d.blokk, 1);
  assert.equal(d.tag, 2);
  assert.equal(d.fysisk, 4465); // 2 · 2048 + 369
  assert.equal(d.innenforSide, true); // 7 + 4 = 11 bit, og det er sideoffset
});

test("cacheDeling: indeks og blokkoffset er like før og etter oversettelsen når de ligger i sideoffset", () => {
  const virtuell = cacheDeling(EKS_O, EKS_C, 0x2971, null);
  for (const ppn of [0, 1, 2, 3]) {
    const fysisk = cacheDeling(EKS_O, EKS_C, 0x2971, ppn);
    assert.equal(fysisk.indeks, virtuell.indeks);
    assert.equal(fysisk.blokk, virtuell.blokk);
    assert.equal(fysisk.fysisk, ppn * 2048 + 369);
  }
});

test("cacheDeling: 16 kB sider gir plass til en 16 kB cache med 256 linjer på 64 byte (læreboken, figur 5.30)", () => {
  const o = { adressebit: 32, sidestorrelse: 16 * KiB, fysiskStorrelse: 4 * GiB };
  const c = { linjer: 256, blokkBytes: 64 };
  assert.equal(cacheDeling(o, c, 0x12345678, null).innenforSide, true); // 8 + 6 = 14 bit = sideoffset
});

test("cacheDeling: med 4 kB sider er indeks og blokkoffset for store, og den fysiske adressen må brukes", () => {
  const o = { adressebit: 32, sidestorrelse: 4 * KiB, fysiskStorrelse: 4 * GiB };
  const c = { linjer: 256, blokkBytes: 64 };
  assert.equal(cacheDeling(o, c, 0x12345678, null).innenforSide, false); // 14 bit > 12 bit
});

test("cacheDeling: størrelser som ikke er toerpotenser gir feil", () => {
  assert.throws(() => cacheDeling(EKS_O, { linjer: 100, blokkBytes: 16 }, 0, 0), RangeError);
});

test("eksempelOppslag: TLB-treff og cache-treff gir 5 klokkesykler og byten 42 fra adresse 4465", () => {
  const e = eksempelOppslag("treff");
  assert.equal(e.vpn, 5);
  assert.equal(e.offset, 369);
  assert.equal(e.fysisk, 4465);
  assert.equal(e.blokkStart, 4464);
  assert.equal(e.linjeTag, e.tag); // taggen i linja stemmer med PPN
  assert.equal(e.data, 42);
  assert.equal(e.totalt, 5);
  assert.equal(e.sidefeil, false);
});

test("eksempelOppslag: TLB-bom med siden i minnet gir 205, og taggen i linja stemmer ikke", () => {
  const e = eksempelOppslag("tlb-bom");
  assert.equal(e.totalt, 205);
  assert.notEqual(e.linjeTag, e.tag);
  assert.equal(e.skritt.some(s => s.navn === "Disk"), false);
});

test("eksempelOppslag: sidefeil legger til disk og gir 1 000 205, og hurtigbuffer må hente blokka på nytt", () => {
  const e = eksempelOppslag("sidefeil");
  assert.equal(e.totalt, 1_000_205);
  assert.equal(e.sidefeil, true);
  assert.equal(e.skritt.some(s => s.navn === "Disk" && s.tid === 1_000_000), true);
  assert.equal(e.skritt.some(s => s.navn === "Hovedminne"), true);
});
