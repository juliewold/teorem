// Tester for forelesning 9 i TDT4160 (superskalar utførelse, ut-av-rekkefølge, renaming, spekulasjon og unntak).
// Testene sjekker invarianter som gjelder for alle kjøringer, og noen konkrete tall fra eksemplene i forelesningen.

import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { test } from "node:test";
import ts from "typescript";

const base = new URL("../src/data/tdt4160-forelesninger/", import.meta.url);
const tmp = await mkdtemp(join(tmpdir(), "t4160-f9-"));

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

const m = await import(pathToFileURL(await kompiler("forelesning-09/lec9-logikk.ts")).href);
const {
  kjorUtforelse, statiskeAvh, omdop, speedup, lokkeSpor, SUPER_EKSEMPEL, FIRE_EKSEMPEL, SPEK_SPOR, SPEK_KORREKT,
  UNNTAK_EKSEMPEL, registerEtter,
} = m;

// Programmet fra renaming-eksempelet: WAR på x1 (I2 leser, I3 skriver) og WAW på x1 (I1 og I3).
const NAVN_PROG = [
  { id: "I1", tekst: "addi x1, x0, 5", op: "addi", rd: "x1", kilder: ["x0"], enhet: "alu", lat: 1 },
  { id: "I2", tekst: "add x2, x1, x1", op: "add", rd: "x2", kilder: ["x1", "x1"], enhet: "alu", lat: 1 },
  { id: "I3", tekst: "addi x1, x0, 9", op: "addi", rd: "x1", kilder: ["x0"], enhet: "alu", lat: 1 },
  { id: "I4", tekst: "add x3, x1, x2", op: "add", rd: "x3", kilder: ["x1", "x2"], enhet: "alu", lat: 1 },
];

// Antall instruksjoner i tilstand E per enhetstype i én syklus. Brukes til å sjekke at enhetene ikke overbelastes.
function utfortPerEnhet(r, t, konfig) {
  const teller = { alu: 0, mem: 0 };
  r.instr.forEach((j, k) => {
    if (r.tilstand[k][t] === "E") teller[j.enhet]++;
  });
  return teller;
}

const KONFIGURASJONER = [
  { navn: "i-rekkefølge, bredde 1", modus: "i-rekkefolge", bredde: 1 },
  { navn: "i-rekkefølge, bredde 2, to ALU", modus: "i-rekkefolge", bredde: 2, enheter: { alu: 2, mem: 1 } },
  { navn: "ut-av-rekkefølge, bredde 2", modus: "ut-av-rekkefolge", bredde: 2 },
  { navn: "ut-av-rekkefølge, bredde 2, to ALU", modus: "ut-av-rekkefolge", bredde: 2, enheter: { alu: 2, mem: 1 } },
];

test("avhengigheter: RAW, WAR og WAW finnes i renaming-eksempelet", () => {
  const avh = statiskeAvh(NAVN_PROG);
  const typer = new Set(avh.map(a => a.type));
  assert.ok(typer.has("RAW"), "RAW mellom I1 og I2 på x1");
  assert.ok(typer.has("WAR"), "WAR: I2 leser x1 før I3 skriver det");
  assert.ok(typer.has("WAW"), "WAW: I1 og I3 skriver begge x1");
  assert.ok(avh.some(a => a.type === "WAR" && a.fra === 1 && a.til === 2 && a.reg === "x1"));
  assert.ok(avh.some(a => a.type === "WAW" && a.fra === 0 && a.til === 2 && a.reg === "x1"));
});

test("avhengigheter: FIRE-eksempelet har bare RAW", () => {
  const avh = statiskeAvh(FIRE_EKSEMPEL);
  assert.ok(avh.length > 0);
  assert.ok(avh.every(a => a.type === "RAW"));
});

test("renaming: hvert destinasjonsregister får et unikt fysisk register", () => {
  const { prog } = omdop(NAVN_PROG);
  const dest = prog.map(j => j.rd).filter(Boolean);
  assert.equal(new Set(dest).size, dest.length, "ingen to instruksjoner skriver samme fysiske register");
});

test("renaming: fjerner WAR og WAW, men beholder RAW", () => {
  const { prog } = omdop(NAVN_PROG);
  const etter = statiskeAvh(prog);
  assert.ok(!etter.some(a => a.type === "WAR"), "ingen WAR etter renaming");
  assert.ok(!etter.some(a => a.type === "WAW"), "ingen WAW etter renaming");
  assert.ok(etter.some(a => a.type === "RAW"), "RAW er fortsatt der");
});

test("renaming: kildene peker på det fysiske registeret som var gjeldende", () => {
  const { prog } = omdop(NAVN_PROG);
  // I2 leser x1, som I1 har skrevet til sitt fysiske register. I4 skal lese I3 sitt x1, ikke I1 sitt.
  assert.equal(prog[1].kilder[0], prog[0].rd);
  assert.equal(prog[3].kilder[0], prog[2].rd);
  assert.notEqual(prog[3].kilder[0], prog[0].rd);
});

test("superskalar: to instruksjoner per syklus gir kortere kjøring enn én", () => {
  const en = kjorUtforelse({ modus: "i-rekkefolge", bredde: 1, spor: SUPER_EKSEMPEL });
  const to = kjorUtforelse({ modus: "i-rekkefolge", bredde: 2, enheter: { alu: 2, mem: 1 }, spor: SUPER_EKSEMPEL });
  assert.equal(en.sykler, 9);
  assert.equal(to.sykler, 6);
  assert.equal(speedup(en.sykler, to.sykler), 1.5);
  assert.equal(to.ipc, 1);
});

test("IPC og CPI er hverandres inverse når alle instruksjoner fullføres", () => {
  for (const k of KONFIGURASJONER) {
    const r = kjorUtforelse({ ...k, spor: SUPER_EKSEMPEL });
    assert.equal(r.fullfort_antall, SUPER_EKSEMPEL.length, k.navn);
    assert.ok(Math.abs(r.ipc * r.cpi - 1) < 1e-9, `${k.navn}: IPC · CPI = 1`);
  }
});

test("ressurser: enhetene av hver type utfører aldri flere instruksjoner enn de har", () => {
  for (const k of KONFIGURASJONER) {
    const antEnh = k.enheter ?? { alu: 1, mem: 1 };
    const r = kjorUtforelse({ ...k, spor: lokkeSpor(2) });
    for (let t = 1; t <= r.sykler; t++) {
      const brukt = utfortPerEnhet(r, t, k);
      assert.ok(brukt.alu <= antEnh.alu, `${k.navn}, syklus ${t}: ALU`);
      assert.ok(brukt.mem <= antEnh.mem, `${k.navn}, syklus ${t}: minne`);
    }
  }
});

test("bredde: høyst bredde instruksjoner hentes, dispatches og fullføres per syklus", () => {
  for (const k of KONFIGURASJONER) {
    const r = kjorUtforelse({ ...k, spor: lokkeSpor(2) });
    for (let t = 1; t <= r.sykler; t++) {
      let hentet = 0;
      let dispatchet = 0;
      let fullfort = 0;
      r.instr.forEach((_, i) => {
        if (r.hent[i] === t) hentet++;
        if (r.disp[i] === t) dispatchet++;
        if (r.tilstand[i][t] === "C") fullfort++;
      });
      assert.ok(hentet <= k.bredde, `${k.navn}, syklus ${t}: hentet ${hentet}`);
      assert.ok(dispatchet <= k.bredde, `${k.navn}, syklus ${t}: dispatch ${dispatchet}`);
      assert.ok(fullfort <= k.bredde, `${k.navn}, syklus ${t}: fullført ${fullfort}`);
    }
  }
});

test("avhengigheter respekteres: ingen instruksjon starter før produsenten er ferdig", () => {
  for (const k of KONFIGURASJONER) {
    const r = kjorUtforelse({ ...k, spor: FIRE_EKSEMPEL });
    for (const a of statiskeAvh(FIRE_EKSEMPEL)) {
      assert.ok(r.start[a.til] > r.slutt[a.fra], `${k.navn}: ${FIRE_EKSEMPEL[a.til].id} må vente på ${FIRE_EKSEMPEL[a.fra].id}`);
    }
  }
});

test("i-rekkefølge: instruksjoner starter i programrekkefølge", () => {
  const r = kjorUtforelse({ modus: "i-rekkefolge", bredde: 2, spor: FIRE_EKSEMPEL });
  for (let i = 1; i < FIRE_EKSEMPEL.length; i++) {
    assert.ok(r.start[i] >= r.start[i - 1], `${FIRE_EKSEMPEL[i].id} starter ikke før ${FIRE_EKSEMPEL[i - 1].id}`);
  }
});

test("ut-av-rekkefølge: en uavhengig instruksjon kan starte før en tidligere som venter", () => {
  const io = kjorUtforelse({ modus: "i-rekkefolge", bredde: 2, spor: FIRE_EKSEMPEL });
  const oo = kjorUtforelse({ modus: "ut-av-rekkefolge", bredde: 2, spor: FIRE_EKSEMPEL });
  // I2 venter på lw. I3 er uavhengig, og kan starte først i ut-av-rekkefølge.
  assert.ok(oo.start[2] < oo.start[1], "I3 starter før I2");
  assert.ok(io.start[2] >= io.start[1], "i-rekkefølge kan ikke gjøre det");
  assert.ok(oo.sykler <= io.sykler);
});

test("fullføring skjer i programrekkefølge, selv om utførelsen ikke gjør det", () => {
  for (const k of KONFIGURASJONER) {
    const r = kjorUtforelse({ ...k, spor: FIRE_EKSEMPEL });
    const c = FIRE_EKSEMPEL.map((_, i) => r.fullfort[i]);
    for (let i = 1; i < c.length; i++) {
      assert.ok(c[i] >= c[i - 1], `${k.navn}: ${FIRE_EKSEMPEL[i].id} fullføres etter ${FIRE_EKSEMPEL[i - 1].id}`);
    }
  }
  const oo = kjorUtforelse({ modus: "ut-av-rekkefolge", bredde: 2, spor: FIRE_EKSEMPEL });
  assert.ok(oo.start[2] < oo.start[1], "I3 utføres før I2, men fullføres etter");
});

test("spekulasjon: feil sti blir forkastet, og riktig sti hentes etter at grenen er løst", () => {
  const r = kjorUtforelse({
    modus: "ut-av-rekkefolge", bredde: 2, enheter: { alu: 2, mem: 1 }, spor: SPEK_SPOR,
    avvik: { indeks: 1, korrekt: SPEK_KORREKT },
  });
  const ids = r.instr.map(j => j.id);
  const feil = ["I3", "I4"].map(id => ids.indexOf(id));
  const riktig = ["I5", "I6"].map(id => ids.indexOf(id));
  for (const i of feil) {
    assert.ok(r.hent[i] !== null, "feil sti er hentet før grenen er løst");
    assert.ok(r.tilstand[i].includes("X"), `${ids[i]} er forkastet`);
    assert.ok(!r.tilstand[i].includes("C"), `${ids[i]} er ikke fullført`);
  }
  for (const i of riktig) {
    assert.ok(r.tilstand[i].includes("C"), `${ids[i]} fullføres`);
    assert.ok(r.hent[i] > r.slutt[1], "riktig sti hentes først etter at grenen er løst");
  }
});

test("unntak: instruksjonen som gir unntak blir ikke fullført, og senere instruksjoner forkastes", () => {
  const r = kjorUtforelse({
    modus: "ut-av-rekkefolge", bredde: 2, enheter: { alu: 2, mem: 1 }, spor: UNNTAK_EKSEMPEL, unntakIndeks: 0,
  });
  assert.equal(r.unntakKlar, true);
  assert.ok(r.tilstand[0].includes("U"), "I1 gir unntak");
  assert.ok(!r.tilstand[0].includes("C"), "I1 fullføres ikke");
  for (let i = 1; i < UNNTAK_EKSEMPEL.length; i++) {
    assert.ok(!r.tilstand[i].includes("C"), `${UNNTAK_EKSEMPEL[i].id} fullføres ikke`);
    assert.ok(r.tilstand[i].includes("X"), `${UNNTAK_EKSEMPEL[i].id} forkastes`);
  }
  assert.equal(r.fullfort_antall, 0);
});

test("uten unntak og avvik fullføres alt, og ingen forkastes", () => {
  for (const k of KONFIGURASJONER) {
    const r = kjorUtforelse({ ...k, spor: lokkeSpor(2) });
    assert.ok(r.instr.every((_, i) => !r.tilstand[i].includes("X")), k.navn);
    assert.equal(r.fullfort_antall, lokkeSpor(2).length, k.navn);
  }
});

test("speedup og CPI-regnestykker", () => {
  assert.equal(speedup(20, 10), 2);
  assert.equal(speedup(9, 6), 1.5);
  assert.equal(speedup(0, 10), 0);
  const r = kjorUtforelse({ modus: "i-rekkefolge", bredde: 1, spor: SUPER_EKSEMPEL });
  assert.equal(r.cpi, r.sykler / r.fullfort_antall);
});

// Utstedelse, utførelse og commit er tre ulike hendelser i denne modellen, og de skjer i riktig rekkefølge.
test("utstedelse, utførelse og commit skjer i riktig rekkefølge", () => {
  for (const k of KONFIGURASJONER) {
    const r = kjorUtforelse({ ...k, spor: lokkeSpor(2) });
    r.instr.forEach((_, i) => {
      if (r.start[i] === null) return;
      assert.ok(r.start[i] > r.disp[i], `${k.navn}: ${r.instr[i].id} utstedes etter dispatch`);
      assert.equal(r.slutt[i], r.start[i] + r.instr[i].lat - 1, `${k.navn}: ${r.instr[i].id} bruker latens`);
      if (r.fullfort[i] !== null && r.tilstand[i].includes("C")) {
        assert.ok(r.fullfort[i] > r.slutt[i], `${k.navn}: ${r.instr[i].id} committes etter utførelse`);
      }
    });
  }
});

test("renaming bevarer RAW-avhengighetene, og fjerner bare WAR og WAW", () => {
  const før = statiskeAvh(NAVN_PROG).filter(a => a.type === "RAW").map(a => `${a.fra}->${a.til}`).sort();
  const { prog } = omdop(NAVN_PROG);
  const etter = statiskeAvh(prog).filter(a => a.type === "RAW").map(a => `${a.fra}->${a.til}`).sort();
  assert.deepEqual(etter, før, "samme produsent og konsument før og etter renaming");
});

test("renaming endrer ikke x0, som alltid er nullregisteret", () => {
  const { prog } = omdop(NAVN_PROG);
  assert.equal(prog[0].kilder[0], "x0");
  assert.equal(prog[2].kilder[0], "x0");
});

test("spekulasjon: bare riktig sti blir committet, og feil sti endrer ingen tilstand", () => {
  const r = kjorUtforelse({
    modus: "ut-av-rekkefolge", bredde: 2, enheter: { alu: 2, mem: 1 }, spor: SPEK_SPOR,
    avvik: { indeks: 1, korrekt: SPEK_KORREKT },
  });
  const committet = r.instr.map((j, i) => (r.tilstand[i].includes("C") ? j.id : null)).filter(Boolean);
  assert.deepEqual(committet, ["I1", "I2", "I5", "I6"]);
});

test("unntak: instruksjoner før unntaket committes, og ingen etter det", () => {
  const r = kjorUtforelse({
    modus: "ut-av-rekkefolge", bredde: 2, enheter: { alu: 2, mem: 1 }, spor: UNNTAK_EKSEMPEL, unntakIndeks: 2,
  });
  // Her er unntak på I3. I1 og I2 var eldre, og skal committes. I4 er etter, og skal ikke committes.
  assert.ok(r.tilstand[0].includes("C"), "I1 committes");
  assert.ok(r.tilstand[1].includes("C"), "I2 committes");
  assert.ok(r.tilstand[2].includes("U"), "I3 gir unntak");
  assert.ok(!r.tilstand[3].includes("C"), "I4 committes ikke");
});

// Registerverdier: regnet ut for hånd. I1 og I2 skriver x1 og x2, og I3 skriver x3 = x1 + x2.
const VERDI_PROG = [
  { id: "I1", tekst: "addi x1, x0, 5", op: "addi", rd: "x1", kilder: ["x0"], enhet: "alu", lat: 1 },
  { id: "I2", tekst: "addi x2, x0, 7", op: "addi", rd: "x2", kilder: ["x0"], enhet: "alu", lat: 1 },
  { id: "I3", tekst: "add x3, x1, x2", op: "add", rd: "x3", kilder: ["x1", "x2"], enhet: "alu", lat: 1 },
];

test("registerverdier etter commit er de samme som ved sekvensiell kjøring", () => {
  const r = kjorUtforelse({ modus: "ut-av-rekkefolge", bredde: 2, enheter: { alu: 2, mem: 1 }, spor: VERDI_PROG });
  const v = registerEtter(r);
  assert.equal(v.x1, 5);
  assert.equal(v.x2, 7);
  assert.equal(v.x3, 12, "x3 = x1 + x2 = 12");
});

test("ingen registerverdier endres før første commit", () => {
  const r = kjorUtforelse({ modus: "ut-av-rekkefolge", bredde: 2, enheter: { alu: 2, mem: 1 }, spor: VERDI_PROG });
  const tidlig = registerEtter(r, undefined, 0);
  assert.deepEqual(tidlig, { x0: 0 }, "ingen commit i syklus 0");
});
