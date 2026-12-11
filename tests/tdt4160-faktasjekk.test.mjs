// Faktasjekker for TDT4160-innholdet som er rettet i kvalitetssikringen. Hver test gjelder én rettet feil eller
// én manglende figur. Verdiene er hentet fra læreboken (Patterson og Hennessy, RISC-V-utgaven) og fra forelesningsslidene.

import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const base = new URL("../src/data/tdt4160-forelesninger/", import.meta.url);
const les = relativSti => readFile(new URL(relativSti, base), "utf8");

// ---- Forelesning 10: minneteknologier (læreboken, tabell i avsnitt 5.2, typiske verdier for 2020) ----

test("F10 T6.2: teknologitabellen har læreboken sine aksesstider og priser", async () => {
  const kilde = await les("forelesning-10/lec10-minne.tsx");
  const forventet = [
    ['"SRAM"', '"0,5–2,5 ns"', '"$500–$1000 per GiB"'],
    ['"DRAM"', '"50–70 ns"', '"$3–$6 per GiB"'],
    ['"Flash"', '"5 000–50 000 ns"', '"$0,06–$0,12 per GiB"'],
    ['"Magnetisk disk"', '"5 000 000–20 000 000 ns"', '"$0,01–$0,02 per GiB"'],
  ];
  for (const rad of forventet) {
    const linje = kilde.split("\n").find(l => l.includes(`navn: ${rad[0]}`));
    assert.ok(linje, `mangler rad for ${rad[0]}`);
    for (const verdi of rad.slice(1)) assert.ok(linje.includes(verdi), `${rad[0]} har feil verdi, forventet ${verdi}`);
  }
});

test("F10 T6.2: teksten påstår ikke en fast faktor mellom DRAM og SRAM som læreboken ikke gir", async () => {
  const kilde = await les("forelesning-10/lec10.tsx");
  assert.ok(!kilde.includes("5 til 10 ganger"), "«5 til 10 ganger tregere» er ikke støttet av tabellen i læreboken");
});

test("F10 T6.2: SRAM-figuren viser skrivesignal, OG-port og tristate-utgang (figur A.9.3)", async () => {
  const kilde = await les("forelesning-10/lec10-minne.tsx");
  const figur = kilde.slice(kilde.indexOf("export function FigurSramCelle"), kilde.indexOf("export function FigurDramBrikke"));
  for (const ord of ["Skrivesignal", ">OG<", "Tristate", "Dout", "bare når ordlinja er aktiv"]) {
    assert.ok(figur.includes(ord), `SRAM-figuren mangler ${ord}`);
  }
});

test("F10 T6.2: DRAM-figuren viser rad- og kolonneadressering med RAS og CAS, og 2048 × 2048 (figur A.9.6)", async () => {
  const kilde = await les("forelesning-10/lec10-minne.tsx");
  const figur = kilde.slice(kilde.indexOf("export function FigurDramBrikke"));
  for (const ord of ["RAS", "CAS", "11 til 2048", "2048 × 2048", "Multiplekser", "Radlatcher"]) {
    assert.ok(figur.includes(ord), `DRAM-figuren mangler ${ord}`);
  }
});

test("F10 T6.2: DRAM-teksten sier at lesing tømmer cellen og krever tilbakeskriving", async () => {
  const kilde = await les("forelesning-10/lec10.tsx");
  assert.ok(kilde.includes("Lesing tømmer også kondensatoren"), "mangler at lesing tømmer kondensatoren");
});

// ---- Forelesning 9: eksamensløsninger skal være åpne som standard (pedagogisk standard) ----

test("F9: ingen eksamenskort i forelesning 9 er lukket som standard", async () => {
  const kilde = await les("forelesning-09/lec9-eksamen.tsx");
  assert.ok(!kilde.includes("startApen={false}"), "eksamenskort i F9 skal ha løsning åpen som standard");
});

test("Eksamenskort har løsning åpen som standard i delt komponent", async () => {
  const kilde = await les("shared/eksamenskort.tsx");
  assert.match(kilde, /startApen = true/);
});
