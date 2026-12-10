// Tester for ekstraforelesning 2 (sekvensiell logikk i TDT4160). Testene sjekker lås, vipper, register og tilstandsmaskiner mot
// tilstandstabellene i lysarkene (tdt4160-e2-sekvensiell-logikk, lysark 7–13, 15, 17 og 22–25), og mot løsningsforslagene
// til D22 oppgave 2 og 3 og K21 oppgave 4.

import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const modulUrl = new URL("../src/data/tdt4160-forelesninger/forelesning-e2/sekvens.ts", import.meta.url);

async function lastSekvens() {
  const source = await readFile(modulUrl, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  });
  return import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));
}

const s = await lastSekvens();

test("SR-lås: sett, hold og nullstill følger lysark 7–8", () => {
  assert.deepEqual(s.srLas(1, 0, 0), { q: 1, nq: 0, udefinert: false }, "S = 1 setter Q til 1");
  assert.equal(s.srLas(0, 0, 1).q, 1, "S = R = 0 holder Q = 1");
  assert.equal(s.srLas(0, 0, 0).q, 0, "S = R = 0 holder Q = 0");
  assert.deepEqual(s.srLas(0, 1, 1), { q: 0, nq: 1, udefinert: false }, "R = 1 nullstiller Q");
  assert.equal(s.srLas(1, 1, 0).udefinert, true, "S = R = 1 er udefinert");
});

test("SR-lås: Q og Q̄ er motsatte når det ikke er udefinert", () => {
  for (const [sv, rv, f] of [[1, 0, 0], [0, 1, 1], [0, 0, 0], [0, 0, 1]]) {
    const t = s.srLas(sv, rv, f);
    if (!t.udefinert) assert.equal(t.q + t.nq, 1, `S=${sv} R=${rv} forrige=${f}`);
  }
});

test("D-lås: transparent når C = 1, og låst når C = 0", () => {
  assert.equal(s.dLas(1, 1, 0), 1, "C = 1 slipper D gjennom");
  assert.equal(s.dLas(0, 1, 1), 0, "C = 1 følger D også når D endrer seg");
  assert.equal(s.dLas(0, 0, 1), 1, "C = 0 holder forrige verdi");
  assert.equal(s.dLas(1, 0, 0), 0, "C = 0 ignorerer D");
});

test("D-vippe: D leses bare på klokkeflanken", () => {
  // Synkende flanke (lysark 12): klokken går fra 1 til 0.
  assert.equal(s.dVippe(0, 1, 1, 0, "synkende"), 1, "synkende flanke tar opp D = 1");
  assert.equal(s.dVippe(1, 0, 1, 0, "synkende"), 0, "synkende flanke tar opp D = 0");
  assert.equal(s.dVippe(1, 0, 0, 1, "synkende"), 1, "stigende flanke endrer ikke en synkende vippe");
  assert.equal(s.dVippe(0, 1, 1, 1, "synkende"), 0, "ingen flanke: Q holder seg");
  // Stigende flanke (lysark 13).
  assert.equal(s.dVippe(0, 1, 0, 1, "stigende"), 1, "stigende flanke tar opp D = 1");
  assert.equal(s.dVippe(1, 1, 1, 0, "stigende"), 1, "synkende flanke endrer ikke en stigende vippe");
});

test("Register: skriver bare når Write er 1", () => {
  assert.deepEqual(s.registerSkriv([0, 0], [1, 1], true), [1, 1]);
  assert.deepEqual(s.registerSkriv([1, 0], [0, 1], false), [1, 0], "Write = 0 beholder den gamle verdien");
});

test("Registerfil: dekoderen velger ett register per skriving", () => {
  const start = [[0, 0], [0, 0], [0, 0], [0, 0]];
  const etter = s.filSkriv(start, 2, [1, 0], true);
  assert.deepEqual(etter.map(r => r.join("")), ["00", "00", "10", "00"]);
  assert.deepEqual(s.filSkriv(etter, 1, [1, 1], false), etter, "Write = 0 endrer ingen register");
});

test("Trafikklys: tilstandene går GV → vent → GH → vent når Bytt = 1", () => {
  let t = 0;
  const bekk = [];
  for (let i = 0; i < 4; i++) {
    t = s.trafikkNeste(t, 1);
    bekk.push(t);
  }
  assert.deepEqual(bekk, [1, 2, 3, 0]);
});

test("Trafikklys: Bytt = 0 holder tilstanden", () => {
  for (const t of [0, 1, 2, 3]) assert.equal(s.trafikkNeste(t, 0), t);
});

test("Trafikklys: likningene for nt1 og nt0 gir samme som tilstandstabellen for alle åtte rader", () => {
  for (const t of [0, 1, 2, 3]) {
    for (const bytt of [0, 1]) {
      assert.equal(s.trafikkLikningNeste(t, bytt), s.trafikkNeste(t, bytt), `t=${t} bytt=${bytt}`);
    }
  }
});

test("Trafikklys: utgangene GV og GH følger lysark 25", () => {
  assert.deepEqual(s.trafikkUtgang(0), { gv: 1, gh: 0 }, "00 er grønt for GV");
  assert.deepEqual(s.trafikkUtgang(1), { gv: 0, gh: 0 }, "01 er vent");
  assert.deepEqual(s.trafikkUtgang(2), { gv: 0, gh: 1 }, "10 er grønt for GH");
  assert.deepEqual(s.trafikkUtgang(3), { gv: 0, gh: 0 }, "11 er vent");
});

test("D22 oppgave 2: utgangen A–H er 1 1 1 0 1 1 1 0, som i løsningsforslaget", () => {
  let t = { q1: 0, q2: 0 };
  const ut = [];
  for (const input of s.EKSAMEN_INPUT) {
    t = s.eksamenNeste(t, input);
    ut.push(s.eksamenUt(t));
  }
  assert.deepEqual(ut, s.EKSAMEN_FASIT);
});

test("D22 oppgave 2: kretsen går gjennom alle fire tilstandene", () => {
  let t = { q1: 0, q2: 0 };
  const besokt = new Set();
  for (const input of s.EKSAMEN_INPUT) {
    t = s.eksamenNeste(t, input);
    besokt.add(`${t.q1}${t.q2}`);
  }
  assert.equal(besokt.size, 4, "løsningsforslaget svarer 4");
});

test("K21 oppgave 4: inngangsmønsteret gir utgangen 01110", () => {
  let tilstand = "00";
  const ut = [];
  for (const inngang of s.K21_INNGANG) {
    const over = s.K21_OVERGANGER.find(o => o.fra === tilstand && o.inngang === inngang);
    assert.ok(over, `mangler overgang fra ${tilstand} med ${inngang}`);
    tilstand = over.til;
    ut.push(s.k21Utgang(tilstand));
  }
  assert.equal(ut.join(""), s.K21_FASIT);
});

test("Kritisk sti: T ≥ tProp + tComb + tSetup, og tComb er antall porter ganger tPort", () => {
  assert.equal(s.minstePeriode(8, 1), 8, "8 porter à 1 ns gir 8 ns, som i D22 oppgave 7");
  assert.equal(s.minstePeriode(3, 1, 1, 1), 5);
  assert.equal(s.frekvens(8), 0.125);
});
