// Tester for forelesning 8 i TDT4160 (datafarer, kontrollfarer og prediksjon).
// Forventede verdier kommer fra eksamensløsningene: K26 oppgave 5 (35 sykler, x8 = 42),
// K25 oppgave 3 (9 sykler, x3 = 20, x5 = 11 uten videresending), 23D oppgave 4b og 4c (samlebåndstabellene).

import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { test } from "node:test";
import ts from "typescript";

const base = new URL("../src/data/tdt4160-forelesninger/", import.meta.url);
const tmp = await mkdtemp(join(tmpdir(), "t4160-f8-"));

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

const m = await import(pathToFileURL(await kompiler("forelesning-08/lec8-logikk.ts")).href);
const {
  kjør, simuler, sporFraUtfall, avhengigheter, erFareUtenHåndtering, tilstandsoverganger,
  K26_PROGRAM, K26_START, K25_PROGRAM, D23_PROGRAM, D23_START, BOK_PROGRAM, BOK_START,
  LOAD_USE_PROGRAM, LOAD_USE_START, idealSykler, stadiumVed, prediksjonsforlop, PRIORITET_PROGRAM, KONTROLL_PROGRAM,
  D24_PROGRAM, D24_LOOP_START, statiskeAvhengigheter, K24_PROGRAM, D25_63_PROGRAM, D25_63_START, K22_RISCV_PROGRAM,
  K22_START, minnekonflikter, registerOversikt, settInnStans,
} = m;

const prosent = (gammel, ny) => ((gammel / ny - 1) * 100).toFixed(1);

// Raden for instruksjon nummer k (0-basert), uten feil vei-rader.
const rad = (sim, k) => sim.rader.find(r => r.k === k);

// Gir en rad som tekst, med ett tegn per sykel fra og med sykel 1 og fram til siste sykel.
function rutenett(rad, sykler) {
  const ut = Array(sykler).fill(".");
  for (const cel of rad.celler) ut[cel.c - 1] = cel.s;
  return ut.join(" ");
}

const K26 = kjør(K26_PROGRAM, K26_START);

test("K26: trasen har fire iterasjoner av løkka og en siste instruksjon (21 utførte instruksjoner)", () => {
  assert.equal(K26.dyn.length, 21);
  const bne = K26.dyn.filter(d => d.op === "bne").map(d => d.tatt);
  assert.deepEqual(bne, [true, true, true, false]);
});

test("K26 5.1: verdien i x8 etter programmet er 42 (16 + 14 + 4 + 8)", () => {
  const sim = simuler(K26, { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });
  assert.equal(sim.endeligeVerdier[8], 42);
});

test("K26 5.3: med videresending, én stans for load-use og to tapte sykler per hopp, tar programmet 35 sykler", () => {
  const sim = simuler(K26, { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });
  assert.equal(sim.sykler, 35);
  assert.equal(sim.stallSum, 4, "én stans per iterasjon, fire totalt");
  assert.deepEqual(sim.flushSykler, [8, 16, 24], "tre hopp, og flush i sykel etter at bne er avgjort i EX");
});

test("K26 5.3: første iterasjon gir lw i WB i sykel 5 og bne i WB i sykel 10, som i løsningsforslaget", () => {
  const sim = simuler(K26, { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });
  assert.equal(rad(sim, 0).trinn.WB, 5);
  assert.equal(rad(sim, 3).trinn.WB, 9, "add på L5 er i WB i sykel 9");
  assert.equal(rad(sim, 4).trinn.WB, 10, "bne på L6 er i WB i sykel 10");
  assert.equal(rad(sim, 5).trinn.IF, 9, "den nye iterasjonen henter L2 i sykel 9, og lw er i WB i sykel 13");
  assert.equal(rad(sim, 5).trinn.WB, 13);
});

test("K26: L4 får én stans i EX (lw x7 ferdig i MEM), og L6 får ingen stans fordi x6 er forwardet", () => {
  const sim = simuler(K26, { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });
  assert.equal(rad(sim, 2).stall, 1, "L4 venter på x7 fra L3");
  assert.equal(rad(sim, 4).stall, 0, "L6 venter ikke på x6 fra L2");
});

test("K26: uten videresending er programmet lengre, og viser at stans alene gir flere sykler", () => {
  const med = simuler(K26, { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" }).sykler;
  const uten = simuler(K26, { modus: "stans", lesing: "ID", prediksjon: "ikke-tatt" }).sykler;
  assert.ok(uten > med, `uten videresending ${uten} skal være større enn med ${med}`);
});

test("K26: predict-not-taken bommer tre ganger på løkka. 2-bit gir én feil bare når starttilstanden forutsier tatt", () => {
  const ikke = simuler(K26, { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });
  const null0 = simuler(K26, { modus: "videresending", lesing: "ID", prediksjon: "2-bit", start2bit: 0 });
  const tatt2 = simuler(K26, { modus: "videresending", lesing: "ID", prediksjon: "2-bit", start2bit: 2 });
  const feilIkke = ikke.prediksjoner.filter(p => !p.riktig).length;
  assert.equal(feilIkke, 3);
  assert.equal(null0.prediksjoner.filter(p => !p.riktig).length, 3, "fra tilstand 0 lærer den for sent");
  assert.equal(tatt2.prediksjoner.filter(p => !p.riktig).length, 1, "fra tilstand 2 bommer bare på utgangen av løkka");
});

test("K26 5.5: å bytte add-rekkefølgen i L4 og L5 fjerner load-use-stansen og gir 31 sykler", () => {
  const bytte = [
    K26_PROGRAM[0], K26_PROGRAM[1],
    { ...K26_PROGRAM[3], adresse: "L4" },
    { ...K26_PROGRAM[2], adresse: "L5" },
    K26_PROGRAM[4], K26_PROGRAM[5],
  ];
  const spor = kjør(bytte, K26_START);
  const sim = simuler(spor, { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });
  assert.equal(sim.stallSum, 0);
  assert.equal(sim.sykler, 31);
  assert.equal(sim.endeligeVerdier[8], 42, "resultatet er uendret");
});

test("K25 3.1: uten videresending og uten stans tar programmet 9 sykler", () => {
  const spor = kjør(K25_PROGRAM, {});
  const sim = simuler(spor, { modus: "ingen", lesing: "ID" });
  assert.equal(sim.sykler, 9);
});

test("K25 3.2 og 3.3: x3 blir 20 og x5 blir 11 fordi x3 leses for tidlig i instruksjon 5", () => {
  const spor = kjør(K25_PROGRAM, {});
  const sim = simuler(spor, { modus: "ingen", lesing: "ID" });
  assert.equal(sim.endeligeVerdier[3], 20);
  assert.equal(sim.endeligeVerdier[5], 11);
  const instr5 = sim.rader[4].kilder.find(x => x.reg === 3);
  assert.equal(instr5.verdi, 0, "x3 er 0 når I5 leser den");
  assert.equal(instr5.forventet, 20);
  assert.equal(instr5.feil, true);
  const instr4 = sim.rader[3].kilder.find(x => x.reg === 1);
  assert.equal(instr4.verdi, 10, "x1 er riktig når I4 leser den");
  assert.equal(instr4.feil, false);
});

test("K25 med videresending: alle verdier er riktige, og det er fortsatt 9 sykler", () => {
  const sim = simuler(kjør(K25_PROGRAM, {}), { modus: "videresending", lesing: "ID" });
  assert.equal(sim.sykler, 9);
  assert.equal(sim.feilKilder, 0);
  assert.equal(sim.endeligeVerdier[5], 31);
});

test("D23 4b: uten forwarding og med hazard detector gir tabellen i løsningsforslaget", () => {
  const sim = simuler(kjør(D23_PROGRAM, D23_START), { modus: "stans", lesing: "ID" });
  assert.equal(sim.sykler, 12);
  // Løsningsforslaget bruker F for henting og B for boble. Modellen bruker I og S.
  const forventet = [
    "I D E M W . . . . . . .",
    ". I D S S E M W . . . .",
    ". . I S S D E M W . . .",
    ". . . . . I D S S E M W",
  ];
  sim.rader.forEach((r, i) => assert.equal(rutenett(r, 12), forventet[i], `rad ${i + 1}`));
});

test("D23 4c: med forwarding fra alle steg gir bare én stans (lw til sub), og tabellen i løsningsforslaget", () => {
  const sim = simuler(kjør(D23_PROGRAM, D23_START), { modus: "videresending", lesing: "ID" });
  assert.equal(sim.sykler, 9);
  assert.equal(sim.stallSum, 1);
  const forventet = [
    "I D E M W . . . .",
    ". I D E M W . . .",
    ". . I D E M W . .",
    ". . . I D S E M W",
  ];
  sim.rader.forEach((r, i) => assert.equal(rutenett(r, 9), forventet[i], `rad ${i + 1}`));
});

test("forwarding fra EX/MEM og MEM/WB: avstand 1 og 2 gir riktige verdier uten stans", () => {
  const prog = [
    { adresse: "a", op: "addi", tekst: "addi x1, x0, 1", rd: 1, rs1: 0, imm: 1 },
    { adresse: "b", op: "addi", tekst: "addi x2, x0, 5", rd: 2, rs1: 0, imm: 5 },
    { adresse: "c", op: "add", tekst: "add x3, x1, x2", rd: 3, rs1: 1, rs2: 2 },
  ];
  const sim = simuler(kjør(prog, {}), { modus: "videresending", lesing: "ID" });
  assert.equal(sim.stallSum, 0);
  assert.equal(rad(sim, 2).kilder.find(x => x.reg === 1).fra, "MEM/WB");
  assert.equal(rad(sim, 2).kilder.find(x => x.reg === 2).fra, "EX/MEM");
  assert.equal(sim.endeligeVerdier[3], 6);
  assert.equal(sim.feilKilder, 0);
});

test("prioritering: når to instruksjoner skriver samme register, brukes den nyeste verdien", () => {
  const prog = [
    { adresse: "a", op: "addi", tekst: "addi x1, x0, 1", rd: 1, rs1: 0, imm: 1 },
    { adresse: "b", op: "addi", tekst: "addi x1, x0, 2", rd: 1, rs1: 0, imm: 2 },
    { adresse: "c", op: "add", tekst: "add x2, x1, x0", rd: 2, rs1: 1, rs2: 0 },
  ];
  const sim = simuler(kjør(prog, {}), { modus: "videresending", lesing: "ID" });
  const kilde = rad(sim, 2).kilder.find(x => x.reg === 1);
  assert.equal(kilde.verdi, 2, "ikke den eldste verdien 1");
  assert.equal(kilde.fraK, 1, "fra instruksjon b, som er nyest");
  assert.equal(kilde.fra, "EX/MEM");
  assert.equal(sim.endeligeVerdier[2], 2);
});

test("prioritering uten videresending: stans gir også den nyeste verdien", () => {
  const prog = [
    { adresse: "a", op: "addi", tekst: "addi x1, x0, 1", rd: 1, rs1: 0, imm: 1 },
    { adresse: "b", op: "addi", tekst: "addi x1, x0, 2", rd: 1, rs1: 0, imm: 2 },
    { adresse: "c", op: "add", tekst: "add x2, x1, x0", rd: 2, rs1: 1, rs2: 0 },
  ];
  const sim = simuler(kjør(prog, {}), { modus: "stans", lesing: "ID" });
  assert.equal(rad(sim, 2).kilder.find(x => x.reg === 1).verdi, 2);
  assert.equal(sim.feilKilder, 0);
});

test("load-use: lw etterfulgt av avhengig instruksjon gir én stans", () => {
  const sim = simuler(kjør(LOAD_USE_PROGRAM, LOAD_USE_START), { modus: "videresending", lesing: "ID" });
  assert.equal(rad(sim, 1).stall, 1);
  assert.equal(rad(sim, 1).kilder.find(x => x.reg === 3).fra, "MEM/WB");
  assert.equal(sim.endeligeVerdier[4], 15);
  assert.equal(sim.sykler, 7, "lw i WB i sykel 5, og add i WB i sykel 7");
});

test("load med avstand 2 gir ingen stans, fordi verdien er klar i MEM/WB", () => {
  const prog = [
    { adresse: "a", op: "lw", tekst: "lw x3, 0(x1)", rd: 3, rs1: 1, imm: 0 },
    { adresse: "b", op: "addi", tekst: "addi x9, x0, 1", rd: 9, rs1: 0, imm: 1 },
    { adresse: "c", op: "add", tekst: "add x4, x3, x2", rd: 4, rs1: 3, rs2: 2 },
  ];
  const sim = simuler(kjør(prog, { regs: { 1: 1024, 2: 5 }, mem: { 1024: 10 } }), { modus: "videresending", lesing: "ID" });
  assert.equal(sim.stallSum, 0);
  assert.equal(sim.endeligeVerdier[4], 15);
});

test("x0 gir ingen falske datafarer", () => {
  const prog = [
    { adresse: "a", op: "add", tekst: "add x0, x1, x1", rd: 0, rs1: 1, rs2: 1 },
    { adresse: "b", op: "add", tekst: "add x2, x0, x0", rd: 2, rs1: 0, rs2: 0 },
  ];
  assert.equal(avhengigheter(kjør(prog, { regs: { 1: 3 } }).dyn).length, 0);
  const sim = simuler(kjør(prog, { regs: { 1: 3 } }), { modus: "stans", lesing: "ID" });
  assert.equal(sim.stallSum, 0);
  assert.equal(sim.endeligeVerdier[2], 0);
});

test("lesing i samme sykel: avstand 3 gir ingen stans, fordi skriving er i første halvdel og lesing i andre", () => {
  const prog = [
    { adresse: "a", op: "addi", tekst: "addi x1, x0, 4", rd: 1, rs1: 0, imm: 4 },
    { adresse: "b", op: "addi", tekst: "addi x9, x0, 1", rd: 9, rs1: 0, imm: 1 },
    { adresse: "c", op: "addi", tekst: "addi x8, x0, 1", rd: 8, rs1: 0, imm: 1 },
    { adresse: "d", op: "add", tekst: "add x2, x1, x0", rd: 2, rs1: 1, rs2: 0 },
  ];
  const sim = simuler(kjør(prog, {}), { modus: "stans", lesing: "ID" });
  assert.equal(sim.stallSum, 0);
  assert.equal(sim.endeligeVerdier[2], 4);
});

test("avstand 2 uten videresending krever én stans, og avstand 1 krever to", () => {
  const avstand2 = [
    { adresse: "a", op: "addi", tekst: "addi x1, x0, 4", rd: 1, rs1: 0, imm: 4 },
    { adresse: "b", op: "addi", tekst: "addi x9, x0, 1", rd: 9, rs1: 0, imm: 1 },
    { adresse: "c", op: "add", tekst: "add x2, x1, x0", rd: 2, rs1: 1, rs2: 0 },
  ];
  const avstand1 = [avstand2[0], avstand2[2]];
  assert.equal(rad(simuler(kjør(avstand2, {}), { modus: "stans", lesing: "ID" }), 2).stall, 1);
  assert.equal(rad(simuler(kjør(avstand1, {}), { modus: "stans", lesing: "ID" }), 1).stall, 2);
});

test("ingen modus med lesing i EX (22K-modellen): lesing skjer først i EX-sykelen", () => {
  const avstand1 = [
    { adresse: "a", op: "addi", tekst: "addi x1, x0, 4", rd: 1, rs1: 0, imm: 4 },
    { adresse: "b", op: "add", tekst: "add x2, x1, x0", rd: 2, rs1: 1, rs2: 0 },
  ];
  const sim = simuler(kjør(avstand1, {}), { modus: "stans", lesing: "EX" });
  assert.equal(rad(sim, 1).stall, 1, "EX må vente til WB for skrivingen er ferdig");
  assert.equal(sim.feilKilder, 0);
});

test("feil prediksjon gir to flush-celler og korrekt neste instruksjon i sykel etter EX", () => {
  const spor = sporFraUtfall(
    [
      { adresse: "b", op: "bne", tekst: "bne", rs1: 1, rs2: 0, mål: "t" },
      { adresse: "x", op: "addi", tekst: "addi", rd: 2, rs1: 0, imm: 1 },
      { adresse: "t", op: "addi", tekst: "addi", rd: 3, rs1: 0, imm: 1 },
    ],
    [true, false],
  );
  const sim = simuler(spor, { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });
  assert.equal(sim.flush, 2);
  assert.equal(rad(sim, 0).trinn.EX, 3);
  assert.equal(rad(sim, 1).trinn.IF, 4, "neste korrekte instruksjon henter i sykel etter EX");
});

test("riktig prediksjon gir ingen flush", () => {
  const spor = sporFraUtfall(
    [
      { adresse: "b", op: "beq", tekst: "beq", rs1: 1, rs2: 0, mål: "t" },
      { adresse: "x", op: "addi", tekst: "addi", rd: 2, rs1: 0, imm: 1 },
    ],
    [false],
  );
  const sim = simuler(spor, { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });
  assert.equal(sim.flush, 0);
  assert.equal(sim.prediksjoner[0].riktig, true);
});

test("1-bit: prediksjonen følger forrige utfall, og endrer seg ved hver feil", () => {
  const tilstand = tilstandsoverganger("1-bit");
  assert.deepEqual(tilstand.find(t => t.fra === 0 && t.tatt).til, 1);
  assert.deepEqual(tilstand.find(t => t.fra === 1 && !t.tatt).til, 0);
  const spor = sporFraUtfall(
    [{ adresse: "b", op: "beq", tekst: "beq", rs1: 1, rs2: 0, mål: "t" }, { adresse: "x", op: "addi", tekst: "addi", rd: 2, rs1: 0, imm: 1 }],
    [true, true, true, false, true],
  );
  const sim = simuler(spor, { modus: "videresending", lesing: "ID", prediksjon: "1-bit" });
  const riktige = sim.prediksjoner.map(p => p.riktig);
  assert.deepEqual(riktige, [false, true, true, false, false]);
});

test("2-bit: forutsier tatt først etter to tatt, og krever to ikke-tatt for å endre tilbake", () => {
  const tilstand = tilstandsoverganger("2-bit");
  assert.equal(tilstand.find(t => t.fra === 3 && !t.tatt).til, 2);
  assert.equal(tilstand.find(t => t.fra === 2 && !t.tatt).til, 1);
  assert.equal(tilstand.find(t => t.fra === 1 && !t.tatt).prediksjonFra, false);
  assert.equal(tilstand.find(t => t.fra === 2 && t.tatt).prediksjonFra, true);
  const spor = sporFraUtfall(
    [{ adresse: "b", op: "beq", tekst: "beq", rs1: 1, rs2: 0, mål: "t" }, { adresse: "x", op: "addi", tekst: "addi", rd: 2, rs1: 0, imm: 1 }],
    [true, true, true, false, true],
  );
  const sim = simuler(spor, { modus: "videresending", lesing: "ID", prediksjon: "2-bit", start2bit: 0 });
  assert.deepEqual(sim.prediksjoner.map(p => p.riktig), [false, false, true, false, true]);
  assert.deepEqual(sim.prediksjoner.map(p => p.tilstandFor), [0, 1, 2, 3, 2]);
});

test("n + 4 sykler uten farer, og CPI nærmer seg 1 når programmet er langt", () => {
  const prog = Array.from({ length: 20 }, (_, i) => ({ adresse: `i${i}`, op: "addi", tekst: "addi", rd: (i % 5) + 1, rs1: 0, imm: i }));
  const sim = simuler(kjør(prog, {}), { modus: "videresending", lesing: "ID" });
  assert.equal(sim.sykler, idealSykler(20));
  assert.ok(sim.cpi < 1.25);
});

test("datastien: stadiumVed viser instruksjonene i alle steg og markerer stans og flush", () => {
  const sim = simuler(kjør(K26_PROGRAM, K26_START), { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });
  const sykel8 = stadiumVed(sim, 8);
  assert.equal(sykel8.EX.k, 4, "bne-instruksjonen (k = 4) står i EX i sykel 8");
  assert.equal(sykel8.IF?.status, "flush", "IF er tømt i sykel 8");
  const sykel5 = stadiumVed(sim, 5);
  assert.equal(sykel5.WB.k, 0);
});

test("avhengighetens farlighet: avstand 1 og 2 er fare uten håndtering, avstand 3 er ikke", () => {
  assert.equal(erFareUtenHåndtering({ avstand: 1 }), true);
  assert.equal(erFareUtenHåndtering({ avstand: 2 }), true);
  assert.equal(erFareUtenHåndtering({ avstand: 3 }), false);
});

test("bok 4.8-eksemplet: sub, and, or, add og sw har riktige avhengigheter, og videresending gir ingen feil", () => {
  const spor = kjør(BOK_PROGRAM, BOK_START);
  const av = avhengigheter(spor.dyn).map(a => `${a.fra + 1}->${a.til + 1}:x${a.reg}`);
  assert.deepEqual(av, ["1->2:x2", "1->3:x2", "1->4:x2", "1->5:x2"]);
  assert.equal(avhengigheter(spor.dyn).find(a => a.til === 3).operander, 2, "add x2, x2 har to operander");
  const sim = simuler(spor, { modus: "videresending", lesing: "ID" });
  assert.equal(sim.feilKilder, 0);
  assert.equal(sim.endeligeVerdier[2], -20);
});

test("prediksjonsforløp: 2-bit fra tilstand 2 bommer bare på den siste ikke-tatt-grenen i løkka", () => {
  const forlop = prediksjonsforlop([true, true, true, false, true], "2-bit", 2);
  assert.deepEqual(forlop.map(f => f.riktig), [true, true, true, false, true]);
  assert.deepEqual(forlop.map(f => f.før), [2, 3, 3, 3, 2]);
});

test("prioritet: den tredje instruksjonen får verdien 2 fra den nyeste skrivingen", () => {
  const sim = simuler(kjør(PRIORITET_PROGRAM, {}), { modus: "videresending", lesing: "ID" });
  assert.equal(sim.endeligeVerdier[2], 2);
  assert.equal(sim.feilKilder, 0);
});

test("kontrollfare: utfall styrer hvilken vei programmet går, og prediksjon ikke-tatt gir flush når grenen er tatt", () => {
  const tatt = kjør(KONTROLL_PROGRAM, { regs: { 1: 1 } });
  assert.deepEqual(tatt.dyn.map(d => d.adresse), ["A", "H"]);
  const sim = simuler(tatt, { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });
  assert.equal(sim.flush, 2);
  const ikkeTatt = kjør(KONTROLL_PROGRAM, { regs: { 1: 0 } });
  assert.deepEqual(ikkeTatt.dyn.map(d => d.adresse), ["A", "B", "C", "H"]);
  assert.equal(simuler(ikkeTatt, { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" }).flush, 0);
});

test("avhengigheter: add x3, x1, x1 gir én avhengighet med to operander", () => {
  const av = avhengigheter(kjør(K25_PROGRAM, {}).dyn);
  const til4 = av.filter(a => a.til === 3 && a.fra === 0);
  assert.equal(til4.length, 1);
  assert.equal(til4[0].operander, 2);
});

// ---- Eksamen: D24 4.1–4.3, K24 3, D25 6.3, 22K 10 (tilpasset) og strukturfare ----

test("D24 4.1: statiske avhengigheter i programmet, med sløyfen fra linje 8", () => {
  const liste = statiskeAvhengigheter(D24_PROGRAM, D24_LOOP_START).map(a => `${a.fra}->${a.til}:x${a.reg}${a.sløyfe ? " (sløyfe)" : ""}`).sort();
  const forventet = [
    "1->11:x1", "11->12:x1", "2->12:x2", "4->10:x3", "4->8:x3", "5->9:x4", "8->9:x7",
    "11->11:x1 (sløyfe)", "10->10:x3 (sløyfe)", "10->8:x3 (sløyfe)", "9->9:x4 (sløyfe)",
  ].sort();
  assert.deepEqual(liste, forventet);
});

test("D24 4.2: lw på linje 8 leser x3 to instruksjoner etter lui, og uten videresending får den gammel verdi", () => {
  const spor = kjør(D24_PROGRAM, {});
  const lui = spor.dyn.findIndex(d => d.op === "lui");
  const lw = spor.dyn.findIndex(d => d.op === "lw");
  assert.equal(lw - lui, 2, "avstand 2 mellom lui og lw");
  const ingen = simuler(spor, { modus: "ingen", lesing: "ID" });
  const kilde = ingen.rader.find(r => r.k === lw).kilder.find(x => x.reg === 3);
  assert.equal(kilde.feil, true, "x3 er ikke klar i ID");
  assert.equal(kilde.verdi, 0);
});

test("D24 4.3: x1 fra linje 11 til ble i linje 12 videresendes fra EX/MEM, og lw til add er load-use", () => {
  const spor = kjør(D24_PROGRAM, {});
  const sim = simuler(spor, { modus: "videresending", lesing: "ID" });
  const ble = sim.rader.find(r => r.k !== null && spor.dyn[r.k].op === "ble");
  assert.equal(ble.kilder.find(x => x.reg === 1).fra, "EX/MEM");
  const add = sim.rader.find(r => r.k !== null && spor.dyn[r.k].op === "add");
  assert.ok(add.stall >= 1, "add må vente én sykel etter lw");
  assert.equal(sim.feilKilder, 0);
});

test("D24: ble tas fem ganger og er ikke tatt den sjette, fordi x1 går fra 1 til 6 mot x2 = 5", () => {
  const spor = kjør(D24_PROGRAM, {});
  assert.deepEqual(spor.dyn.filter(d => d.op === "ble").map(d => d.tatt), [true, true, true, true, true, false]);
});

test("K24 3.1: uten håndtering får t2 feil verdi, og med stans eller videresending blir verdiene riktige", () => {
  const spor = kjør(K24_PROGRAM, {});
  const riktig = { 6: 8, 7: 10, 28: 5, 29: 10, 30: 20 };
  for (const modus of ["stans", "videresending"]) {
    const sim = simuler(spor, { modus, lesing: "ID" });
    for (const [r, v] of Object.entries(riktig)) assert.equal(sim.endeligeVerdier[r], v, `${modus} x${r}`);
    assert.equal(sim.feilKilder, 0);
  }
  const ingen = simuler(spor, { modus: "ingen", lesing: "ID" });
  assert.equal(ingen.endeligeVerdier[7], 2, "t2 blir 0 + 2 fordi t1 ikke er skrevet ennå");
  assert.ok(ingen.feilKilder > 0);
});

test("K24 3.3: med videresending fra EX/MEM og MEM/WB er ingen farer igjen, og programmet tar 9 sykler", () => {
  const sim = simuler(kjør(K24_PROGRAM, {}), { modus: "videresending", lesing: "ID" });
  assert.equal(sim.sykler, 9);
  assert.equal(sim.stallSum, 0, "alle avhengigheter er ALU-avhengigheter");
});

test("D25 6.3: I3 får x5 fra MEM/WB (ForwardA = 01) og x6 fra EX/MEM (ForwardB = 10)", () => {
  const sim = simuler(kjør(D25_63_PROGRAM, D25_63_START), { modus: "videresending", lesing: "ID" });
  const i3 = sim.rader.find(r => r.k === 2);
  assert.equal(i3.kilder.find(x => x.reg === 5).fra, "MEM/WB");
  assert.equal(i3.kilder.find(x => x.reg === 6).fra, "EX/MEM");
  assert.equal(sim.endeligeVerdier[7], 6);
  assert.equal(sim.feilKilder, 0);
});

test("22K 10 (tilpasset): programmet utfører to løkkeiterasjoner med 11 dynamiske instruksjoner, og x7 ender på 140", () => {
  const spor = kjør(K22_RISCV_PROGRAM, K22_START);
  assert.equal(spor.dyn.length, 11);
  assert.equal(spor.dyn.filter(d => d.op === "bne").map(d => d.tatt).join(","), "true,false");
  const sim = simuler(spor, { modus: "stans", lesing: "EX" });
  assert.equal(sim.endeligeVerdier[7], 140);
  assert.equal(sim.feilKilder, 0);
});

test("strukturfare: lw i MEM og en instruksjon som hentes i samme sykel gir en minnekonflikt", () => {
  const prog = [
    { adresse: "a", op: "lw", tekst: "lw x5, 0(x1)", rd: 5, rs1: 1, imm: 0 },
    { adresse: "b", op: "addi", tekst: "addi x2, x0, 1", rd: 2, rs1: 0, imm: 1 },
    { adresse: "c", op: "addi", tekst: "addi x3, x0, 1", rd: 3, rs1: 0, imm: 1 },
    { adresse: "d", op: "addi", tekst: "addi x4, x0, 1", rd: 4, rs1: 0, imm: 1 },
  ];
  const spor = kjør(prog, { regs: { 1: 0 } });
  const sim = simuler(spor, { modus: "videresending", lesing: "ID" });
  assert.deepEqual(minnekonflikter(spor, sim), [{ sykel: 4, hent: 3, data: 0 }]);
  const uten = simuler(kjør(K26_PROGRAM.slice(0, 1), K26_START), { modus: "videresending", lesing: "ID" });
  assert.equal(minnekonflikter(kjør(K26_PROGRAM.slice(0, 1), K26_START), uten).length, 0, "ett lw alene gir ingen konflikt");
});

test("registeroversikt: lw i K26 er klar i MEM/WB, og L4 må stanse for å få x7", () => {
  const spor = kjør(K26_PROGRAM, K26_START);
  const sim = simuler(spor, { modus: "videresending", lesing: "ID" });
  const oversikt = registerOversikt(spor, sim);
  const x7 = oversikt[2].leser.find(x => x.reg === 7);
  assert.equal(x7.fraK, 1, "x7 kommer fra L3 (lw)");
  assert.ok(x7.klar > x7.trenger, "verdien er ikke klar tidligst mulig");
  assert.equal(x7.stans, x7.klar - x7.trenger, "stans er forskjellen");
  assert.equal(x7.videresending, true, "etter stansen kan verdien videresendes");
  const x6 = oversikt[4].leser.find(x => x.reg === 6);
  assert.equal(x6.fraK, 0, "bne bruker x6 fra L2 (lw), med avstand 4");
  assert.equal(oversikt[0].skriver.reg, 6);
});

test("settInnStans: boblen flytter instruksjonen og alle senere én sykel fram, og tidligere er uendret", () => {
  const prog = [
    { adresse: "a", op: "lw", tekst: "lw x5, 0(x1)", rd: 5, rs1: 1, imm: 0 },
    { adresse: "b", op: "addi", tekst: "addi x2, x0, 1", rd: 2, rs1: 0, imm: 1 },
  ];
  const sim = simuler(kjør(prog, {}), { modus: "videresending", lesing: "ID" });
  const ny = settInnStans(sim, 1, 2);
  assert.equal(ny.sykler, sim.sykler + 1);
  const b = ny.rader.find(r => r.k === 1);
  assert.equal(b.celler.find(c => c.c === 2).s, "S", "boble i sykel 2");
  const a = ny.rader.find(r => r.k === 0);
  assert.deepEqual(a.celler, sim.rader.find(r => r.k === 0).celler, "instruksjon a er uendret");
});

test("K26 5.5: bytte av L4 og L5 gir 31 sykler (12,9 %), komparator i ID gir 32 (9,4 %), og kombinert gir 28 (25,0 %)", () => {
  const byttet = [...K26_PROGRAM];
  [byttet[2], byttet[3]] = [byttet[3], byttet[2]];
  const sim = simuler(kjør(byttet, K26_START), { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });
  assert.equal(sim.sykler, 31);
  assert.equal(prosent(35, 31), "12.9");
  assert.equal(35 - 3, 32);
  assert.equal(prosent(35, 32), "9.4");
  assert.equal(35 - 4 - 3, 28);
  assert.equal(prosent(35, 28), "25.0");
  assert.equal(((35 - 31) / 35 * 100).toFixed(1), "11.4", "tidsreduksjon er ikke ytelsesforbedring");
});

test("videresending i tre instruksjoner: ingen stans, og programmet tar 7 sykler", () => {
  const sim = simuler(kjør(m.VIDERE_PROGRAM, m.VIDERE_START), { modus: "videresending", lesing: "ID" });
  assert.equal(sim.sykler, 7);
  assert.equal(sim.rader.flatMap(r => r.celler).filter(c => c.s === "S").length, 0);
});

test("uten videresending og med stans: samme tre instruksjoner tar 9 sykler", () => {
  const sim = simuler(kjør(m.VIDERE_PROGRAM, m.VIDERE_START), { modus: "stans", lesing: "ID" });
  assert.equal(sim.sykler, 9);
});

test("beq som tas med predict-not-taken: instruksjonene på 4 og 8 tømmes, og 16 er neste (8 sykler)", () => {
  const sim = simuler(kjør(m.BEQ_PROGRAM, m.BEQ_START), { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });
  assert.equal(sim.sykler, 8);
  const tomme = sim.rader.flatMap(r => r.celler).filter(c => c.s === "F");
  assert.equal(tomme.length, 2, "to flush-celler, som gir to tapte sykler");
});
