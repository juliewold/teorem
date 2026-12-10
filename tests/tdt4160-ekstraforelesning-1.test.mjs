// Tester for ekstraforelesning 1 (kombinatorisk logikk i TDT4160). Testene sjekker logikken mot sannhetstabellene i lysarkene
// (tdt4160-e1-kombinatorikk, lysark 24, 33 og 35), mot tallene i eksamensoppgavene D22 oppgave 6 og de regnestykkene som står i innholdet.

import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const modulUrl = new URL("../src/data/tdt4160-forelesninger/forelesning-e1/logikk.ts", import.meta.url);

async function lastLogikk() {
  const source = await readFile(modulUrl, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  });
  return import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));
}

const l = await lastLogikk();
const bits = tekst => l.tilBits(tekst);
const tekst = bits => bits.join("");

test("AND, OR, NAND og NOR gir riktig sannhetstabell", () => {
  const forventet = {
    AND: [0, 0, 0, 1],
    OR: [0, 1, 1, 1],
    NAND: [1, 1, 1, 0],
    NOR: [1, 0, 0, 0],
  };
  for (const [port, ut] of Object.entries(forventet)) {
    const radene = l.sannhetstabell(2).map(([a, b]) => l.portUt(port, a, b));
    assert.deepEqual(radene, ut, port);
  }
});

test("NAND kan gi NOT, AND og OR, så én porttype er nok", () => {
  for (const [a, b] of l.sannhetstabell(2)) {
    const ikkeA = l.portUt("NAND", a, a);
    const ikkeB = l.portUt("NAND", b, b);
    assert.equal(ikkeA, l.inverter(a));
    assert.equal(l.portUt("NAND", a, b), l.inverter(l.portUt("AND", a, b)));
    assert.equal(l.portUt("NAND", ikkeA, ikkeB), l.portUt("OR", a, b));
  }
});

test("bitvis AND og OR på 11001010 og 10100110 gir 10000010 og 11101110", () => {
  assert.equal(tekst(l.bitvis("AND", bits("11001010"), bits("10100110"))), "10000010");
  assert.equal(tekst(l.bitvis("OR", bits("11001010"), bits("10100110"))), "11101110");
  assert.equal(l.tilHex(l.bitvis("AND", bits("11001010"), bits("10100110"))), "82");
});

test("4 bit: 1111 + 0001 gir 0000 med bærtall ut, og 0xF + 1 gir overflyt", () => {
  const r = l.addisjon(bits("1111"), bits("0001"));
  assert.equal(tekst(r.sum), "0000");
  assert.equal(r.baerUt, 1);
  assert.equal(r.fortegnsOverflyt, false);
});

test("4 bit med fortegn: 0111 + 0001 gir 1000, som er −8, og fortegnsoverflyt", () => {
  const r = l.addisjon(bits("0111"), bits("0001"));
  assert.equal(tekst(r.sum), "1000");
  assert.equal(l.tallMedFortegn(r.sum), -8);
  assert.equal(r.fortegnsOverflyt, true);
  assert.equal(r.baerUt, 0);
});

test("4 bit med fortegn: 1000 + 1111 gir 0111, med bærtall ut og fortegnsoverflyt", () => {
  const r = l.addisjon(bits("1000"), bits("1111"));
  assert.equal(tekst(r.sum), "0111");
  assert.equal(r.baerUt, 1);
  assert.equal(r.fortegnsOverflyt, true);
});

test("4 bit: 0101 + 0110 gir 1011 (11), uten bærtall ut, men fortegnsoverflyt når tallene tolkes med fortegn", () => {
  const r = l.addisjon(bits("0101"), bits("0110"));
  assert.equal(tekst(r.sum), "1011");
  assert.equal(l.tallUtenFortegn(r.sum), 11);
  assert.equal(r.baerUt, 0);
  assert.equal(r.fortegnsOverflyt, true);
});

test("4 bit ufortegnet: 1001 + 1000 gir 0001 med bærtall ut (9 + 8 = 17)", () => {
  const r = l.addisjon(bits("1001"), bits("1000"));
  assert.equal(tekst(r.sum), "0001");
  assert.equal(r.baerUt, 1);
});

test("2 bit: A = 2 og B = 3 gir 01 og bærtall ut 1, siden 5 ikke får plass i 2 bit (D22 oppgave 6)", () => {
  const r = l.addisjon(bits("10"), bits("11"));
  assert.equal(tekst(r.sum), "01");
  assert.equal(r.baerUt, 1);
});

test("bærtall inn per posisjon for 0111 + 0001", () => {
  const r = l.addisjon(bits("0111"), bits("0001"));
  assert.deepEqual(r.baerInn, [1, 1, 1, 0]);
});

test("multiplekser: utgangen følger I0 når velg er 0, og I1 når velg er 1 (lysark 33)", () => {
  const forventet = { "000": 0, "001": 0, "010": 1, "011": 1, "100": 0, "101": 1, "110": 0, "111": 1 };
  for (const [rad, ut] of Object.entries(forventet)) {
    const [velg, i0, i1] = bits(rad);
    assert.equal(l.mux(velg, i0, i1), ut, rad);
  }
});

test("dekoder: 2 inngangsbit gir 4 utganger, og bare den med samme nummer er 1", () => {
  assert.deepEqual(l.dekoder(bits("00")), [1, 0, 0, 0]);
  assert.deepEqual(l.dekoder(bits("10")), [0, 0, 1, 0]);
  assert.deepEqual(l.dekoder(bits("11")), [0, 0, 0, 1]);
});

test("buss A[4-0] = 10110: A[4] = 1, A[1] = 1, A[0] = 0, og tallet er 22", () => {
  const buss = bits("10110");
  assert.equal(l.bitIBuss(buss, 4), 1);
  assert.equal(l.bitIBuss(buss, 1), 1);
  assert.equal(l.bitIBuss(buss, 0), 0);
  assert.equal(l.tallUtenFortegn(buss), 22);
});

test("to's komplement: 11111011 er −5", () => {
  assert.equal(l.tallMedFortegn(bits("11111011")), -5);
});

test("sum av produkter for ut = 1 på radene 011 og 110 er Ā B C + A B C̄", () => {
  const utgang = [0, 0, 0, 1, 0, 0, 1, 0];
  assert.equal(l.sumAvProdukterTekst(["A", "B", "C"], utgang), `A${l.STREK}BC + ABC${l.STREK}`);
});

test("sum av produkter for A eller B, med rader 01, 10 og 11", () => {
  assert.equal(l.sumAvProdukterTekst(["A", "B"], [0, 1, 1, 1]), `A${l.STREK}B + AB${l.STREK} + AB`);
});

test("sum av produkter gir 0 når utgangen aldri er 1, og 1 når den alltid er 1", () => {
  assert.equal(l.sumAvProdukterTekst(["A", "B"], [0, 0, 0, 0]), "0");
  assert.equal(l.sumAvProdukterTekst(["A", "B"], [1, 1, 1, 1]), "1");
});

test("uttrykket fra produktene gir samme verdi som tabellen for alle rader", () => {
  const utgang = [1, 0, 0, 1, 0, 1, 1, 0];
  const produktene = l.produkter(utgang, 3);
  l.sannhetstabell(3).forEach((rad, i) => {
    assert.equal(l.evaluerSop(produktene, rad), utgang[i], `rad ${rad.join("")}`);
  });
});

test("halvadderen gir C = A XOR B og D = A AND B for alle fire rader", () => {
  for (const a of [0, 1]) {
    for (const b of [0, 1]) {
      const h = l.halvadderer(a, b);
      assert.equal(h.c, a ^ b, `C for A=${a}, B=${b}`);
      assert.equal(h.d, a & b, `D for A=${a}, B=${b}`);
      assert.equal(h.g1, 1 - (a & b), `g1 for A=${a}, B=${b}`);
    }
  }
});

test("kolonnene i addisjonen viser bærtall inn og ut for 0111 + 0001", () => {
  const kolonner = l.addisjonKolonner(l.tilBits("0111"), l.tilBits("0001"));
  assert.deepEqual(
    kolonner.map(k => [k.a, k.b, k.baerInn, k.sum, k.baerUt]),
    [
      [1, 1, 0, 0, 1],
      [1, 0, 1, 0, 1],
      [1, 0, 1, 0, 1],
      [0, 0, 1, 1, 0],
    ],
  );
});

test("kolonnene stemmer med summen og bærtallet ut for alle tall med fire bit", () => {
  for (let a = 0; a < 16; a++) {
    for (let b = 0; b < 16; b++) {
      const kolonner = l.addisjonKolonner(l.tilBits(a.toString(2).padStart(4, "0")), l.tilBits(b.toString(2).padStart(4, "0")));
      const sum = [...kolonner].reverse().map(k => k.sum).join("");
      assert.equal(parseInt(sum, 2), (a + b) % 16, `${a} + ${b}`);
      assert.equal(kolonner[kolonner.length - 1].baerUt, a + b >= 16 ? 1 : 0, `bærtall ut for ${a} + ${b}`);
    }
  }
});
