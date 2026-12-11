// Fagmodellen i forelesning 12: parallell utførelse, Amdahls lov, Flynns taksonomi, Roofline, cachekoherens og konsistens.
// Simuleringene, figurene og eksamenskortene bruker disse funksjonene, så tallene er de samme overalt.
// Testene står i tests/tdt4160-forelesning-12.test.mjs.

// ---- Amdahls lov og skalering (T7.1) ----

export type Amdahl = {
  f: number; // parallelliserbar andel av kjøretiden (0 til 1)
  p: number; // antall prosessorer
  seriell: number; // tid til den sekvensielle delen etter parallellisering
  parallell: number; // tid til den parallelle delen etter parallellisering
  tid: number; // total tid etter parallellisering
  speedup: number; // T før / T etter
  effektivitet: number; // speedup / p
  maks: number; // teoretisk maksimal speedup, 1 / (1 − f)
};

function kontrollerAndel(f: number): void {
  if (!Number.isFinite(f) || f < 0 || f > 1) throw new RangeError("Andelen f må være mellom 0 og 1");
}

function kontrollerProsessorer(p: number): void {
  if (!Number.isInteger(p) || p < 1) throw new RangeError("Antall prosessorer må være et heltall på minst 1");
}

// Amdahls lov: den sekvensielle delen (1 − f) står fast, og den parallelle delen (f) deles på p.
export function amdahl(T: number, f: number, p: number): Amdahl {
  if (!(T > 0)) throw new RangeError("Opprinnelig tid må være positiv");
  kontrollerAndel(f);
  kontrollerProsessorer(p);
  const seriell = (1 - f) * T;
  const parallell = (f * T) / p;
  const tid = seriell + parallell;
  const speedup = T / tid;
  return {
    f,
    p,
    seriell,
    parallell,
    tid,
    speedup,
    effektivitet: speedup / p,
    maks: f === 1 ? Number.POSITIVE_INFINITY : 1 / (1 - f),
  };
}

// Speedup for en gitt andel og antall prosessorer. Samme som amdahl(...).speedup.
export function speedup(f: number, p: number): number {
  kontrollerAndel(f);
  kontrollerProsessorer(p);
  return 1 / ((1 - f) + f / p);
}

// Sterk skalering: problemstørrelsen er den samme, og vi øker bare antall prosessorer.
export function sterkSkalering(S: number, P: number, p: number): { tid: number; speedup: number; effektivitet: number } {
  const r = amdahl(S + P, P / (S + P), p);
  return { tid: r.tid, speedup: r.speedup, effektivitet: r.effektivitet };
}

// Svak skalering: hver prosessor får like mye parallelt arbeid, og den sekvensielle delen er konstant.
// Arbeidet vokser med p, mens tiden holder seg omtrent konstant. Gjennomstrømning er arbeid per tidsenhet.
export function svakSkalering(s: number, P0: number, p: number): { arbeid: number; tid: number; gjennomstromning: number } {
  kontrollerProsessorer(p);
  if (s < 0 || P0 <= 0) throw new RangeError("Tidene må være ikke-negative, og P0 må være positiv");
  const arbeid = s + p * P0;
  const tid = s + P0;
  return { arbeid, tid, gjennomstromning: arbeid / tid };
}

// ---- Flynns taksonomi (T7.1) ----

export type Flynn = "SISD" | "SIMD" | "MISD" | "MIMD";

export type FlynnEksempel = {
  type: Flynn;
  prosessorer: number;
  instruksjonsstrommer: number;
  datastrommer: number;
  klokkesykler: number; // for å behandle n dataelementer
  speedupMotSISD: number;
};

// Eksempelet er å legge til 1 til n tall. n er antall dataelementer, og bredden i SIMD- og MIMD-maskinen.
export function flynnEksempel(type: Flynn, n = 4): FlynnEksempel {
  if (!Number.isInteger(n) || n < 1) throw new RangeError("n må være et heltall på minst 1");
  const sisd = n; // én operasjon per klokkesykel, ett element om gangen
  switch (type) {
    case "SISD":
      return { type, prosessorer: 1, instruksjonsstrommer: 1, datastrommer: 1, klokkesykler: sisd, speedupMotSISD: 1 };
    case "SIMD":
      // Én instruksjon, n baner: alle elementene i én operasjon.
      return { type, prosessorer: 1, instruksjonsstrommer: 1, datastrommer: n, klokkesykler: 1, speedupMotSISD: sisd / 1 };
    case "MIMD":
      // n prosessorer, hver med sin instruksjon og sitt dataelement.
      return { type, prosessorer: n, instruksjonsstrommer: n, datastrommer: n, klokkesykler: 1, speedupMotSISD: sisd / 1 };
    case "MISD":
      // Samme dataelement går gjennom n ulike operasjoner, for eksempel som et samlebånd. Ett element tar fortsatt n steg.
      return { type, prosessorer: n, instruksjonsstrommer: n, datastrommer: 1, klokkesykler: n, speedupMotSISD: 1 };
  }
}

// ---- SIMD og forgrening (T7.1 og T7.3) ----

export type SimdForgrening = {
  grupper: number; // antall grupper på bredde elementer
  sykluser: number; // klokkesykler med forgreningen
  sykluserUtenForgrening: number; // klokkesykler uten forgrening
  passer: number[]; // antall baner som kjøres per gruppe
};

// Hver gruppe på `bredde` elementer kjører en gren om gangen. En gruppe der alle tar samme gren bruker én sykel.
// En gruppe der noen tar hver gren, bruker to sykler: én for hver gren, med de andre banene maskert.
export function simdForgrening(betingelser: boolean[], bredde = 4): SimdForgrening {
  if (!Number.isInteger(bredde) || bredde < 1) throw new RangeError("Bredden må være et heltall på minst 1");
  const grupper: boolean[][] = [];
  for (let i = 0; i < betingelser.length; i += bredde) grupper.push(betingelser.slice(i, i + bredde));
  const passer = grupper.map(g => (g.some(Boolean) ? 1 : 0) + (g.some(b => !b) ? 1 : 0));
  return {
    grupper: grupper.length,
    sykluser: passer.reduce((a, b) => a + b, 0),
    sykluserUtenForgrening: grupper.length,
    passer,
  };
}

// ---- Roofline (T7.1) ----

export type Roofline = {
  ops: number; // operasjoner, i GFLOP
  bytes: number; // datamengde fra minnet, i GB
  topp: number; // maksimal beregningsytelse, i GFLOP/s
  bw: number; // minnebåndbredde, i GB/s
  ai: number; // operasjonsintensitet, i FLOP/byte (GFLOP/GB er det samme)
  knekk: number; // knekkpunkt, i FLOP/byte
  minnebegrenset: boolean;
  minneGrense: number; // minnebegrenset ytelse, GFLOP/s
  oppnaaelig: number; // oppnåelig ytelse, min av de to grensene
  tidBeregning: number; // sekunder
  tidMinne: number; // sekunder
  tid: number; // sekunder: det største av de to
  ytelse: number; // GFLOP/s som programmet faktisk oppnår
};

// Roofline-modellen. Beregningstid er ops/topp, og minnetid er bytes/bw. Begge foregår parallelt, og den lengste er kjøretiden.
export function roofline(ops: number, bytes: number, topp: number, bw: number): Roofline {
  if (!(ops > 0) || !(bytes > 0) || !(topp > 0) || !(bw > 0)) throw new RangeError("Alle verdiene må være positive");
  const ai = ops / bytes;
  const knekk = topp / bw;
  const minneGrense = bw * ai;
  const oppnaaelig = Math.min(minneGrense, topp);
  const tidBeregning = ops / topp;
  const tidMinne = bytes / bw;
  const tid = Math.max(tidBeregning, tidMinne);
  return {
    ops, bytes, topp, bw, ai, knekk,
    minnebegrenset: minneGrense < topp,
    minneGrense,
    oppnaaelig,
    tidBeregning,
    tidMinne,
    tid,
    ytelse: ops / tid,
  };
}

// ---- Akselerator med eget minne (K24 oppgave 5) ----

export type Akselerator = {
  datasett: number; // GB som må flyttes til akseleratorminnet
  utdata: number; // GB som må flyttes tilbake
  opsPerByte: number; // operasjonsintensitet for programmet
  cpuGOps: number; // GOps/s på CPU
  aksGOps: number; // GOps/s på akseleratoren
  cpuMinne: number; // GB/s mellom CPU og CPU-minne
  aksMinne: number; // GB/s mellom akselerator og akseleratorminne
  buss: number; // GB/s mellom CPU og akselerator (den svakeste bussen)
};

export type AkseleratorResultat = { cpuTid: number; aksTid: number; overforing: number; beregning: number; speedup: number };

// Modell fra K24 oppgave 5: kjøretiden på beregningsdelen er den lengste av minne og beregning, og overføringene kommer i tillegg.
export function akseleratorTid(a: Akselerator): AkseleratorResultat {
  const ops = a.datasett * a.opsPerByte; // GOps, siden GB · Ops/B = GOps
  const cpuTid = Math.max(a.datasett / a.cpuMinne, ops / a.cpuGOps);
  const beregning = ops / a.aksGOps;
  const minneAks = a.datasett / a.aksMinne;
  const overforing = a.datasett / a.buss + a.utdata / a.buss;
  const aksTid = a.datasett / a.buss + Math.max(beregning, minneAks) + a.utdata / a.buss;
  return { cpuTid, aksTid, overforing, beregning, speedup: cpuTid / aksTid };
}

// ---- Cachekoherens: MSI og invalideringsprotokoll (T7.2) ----

export type Tilstand = "M" | "S" | "I";

export type Cache = { tilstand: Tilstand; verdi: number | null };

export type Koherens = {
  cache: { A: Cache; B: Cache };
  minne: number;
};

export type Handling = { kjerne: "A" | "B"; type: "les" } | { kjerne: "A" | "B"; type: "skriv"; verdi: number };

export type KoherensSteg = { handling: Handling; buss: string; beskrivelse: string };

export const START_KOHERENS: Koherens = {
  cache: { A: { tilstand: "I", verdi: null }, B: { tilstand: "I", verdi: null } },
  minne: 0,
};

// Ett steg i MSI-protokollen med skriv-tilbake og invalidering (write-invalidate).
// Regler: en les-bom henter verdien, og en M-kopi skriver tilbake til minnet og går til S.
// Et skriv på S gir invalidering av den andre kopien. Et skriv på I henter linjen med skrivebom og invaliderer andre kopier.
export function steg(s: Koherens, h: Handling): { ny: Koherens; steg: KoherensSteg } {
  const x = h.kjerne;
  const y = x === "A" ? "B" : "A";
  const ny: Koherens = { cache: { A: { ...s.cache.A }, B: { ...s.cache.B } }, minne: s.minne };
  const egen = ny.cache[x];
  const annen = ny.cache[y];

  if (h.type === "les") {
    if (egen.tilstand !== "I") {
      return { ny, steg: { handling: h, buss: "Ingen", beskrivelse: `${x} leser fra egen kopi (treff).` } };
    }
    const buss = "Bom ved lesing (BusRd)";
    let verdi = ny.minne;
    let tekst = `${x} har ingen kopi, så den henter verdien fra minnet.`;
    if (annen.tilstand === "M") {
      verdi = annen.verdi ?? ny.minne;
      ny.minne = verdi;
      annen.tilstand = "S";
      tekst = `${y} har endret verdien. ${y} skriver den tilbake til minnet og går til S, og ${x} får verdien.`;
    } else if (annen.tilstand === "S") {
      verdi = ny.minne;
    }
    egen.tilstand = "S";
    egen.verdi = verdi;
    return { ny, steg: { handling: h, buss, beskrivelse: tekst } };
  }

  // Skriv
  if (egen.tilstand === "M") {
    egen.verdi = h.verdi;
    return { ny, steg: { handling: h, buss: "Ingen", beskrivelse: `${x} har eksklusiv kopi (M), så skrivingen skjer lokalt.` } };
  }
  if (egen.tilstand === "S") {
    if (annen.tilstand === "S") { annen.tilstand = "I"; annen.verdi = null; }
    egen.tilstand = "M";
    egen.verdi = h.verdi;
    return { ny, steg: { handling: h, buss: "Invalidering", beskrivelse: `${x} har en delt kopi. ${y} blir ugyldig, og ${x} får eksklusiv kopi.` } };
  }
  // egen er I: skrivebom
  let tekst = `${x} har ingen kopi, så linjen hentes med skrivebom.`;
  if (annen.tilstand === "M") {
    ny.minne = annen.verdi ?? ny.minne;
    tekst = `${y} har endret verdien. ${y} skriver den tilbake til minnet og blir ugyldig, og ${x} skriver den nye verdien.`;
  } else if (annen.tilstand === "S") {
    tekst = `${y} har en delt kopi, som blir ugyldig. ${x} skriver den nye verdien.`;
  }
  if (annen.tilstand !== "I") { annen.tilstand = "I"; annen.verdi = null; }
  egen.tilstand = "M";
  egen.verdi = h.verdi;
  return { ny, steg: { handling: h, buss: "Skrivebom (BusRdX)", beskrivelse: tekst } };
}

// Kjør en rekke handlinger fra en starttilstand. Returnerer hver tilstand, så simuleringen kan vise alle steg.
export function kjorKoherens(handlinger: Handling[], start: Koherens = START_KOHERENS): { tilstander: Koherens[]; steg: KoherensSteg[] } {
  const tilstander: Koherens[] = [start];
  const steg_: KoherensSteg[] = [];
  let s = start;
  for (const h of handlinger) {
    const r = steg(s, h);
    steg_.push(r.steg);
    tilstander.push(r.ny);
    s = r.ny;
  }
  return { tilstander, steg: steg_ };
}

// Eksempelet fra læreboken (figur 5.40): A leser, B leser, A skriver 1, B leser.
export const LAREBOKEN_540: Handling[] = [
  { kjerne: "A", type: "les" },
  { kjerne: "B", type: "les" },
  { kjerne: "A", type: "skriv", verdi: 1 },
  { kjerne: "B", type: "les" },
];

// ---- Minnekonsistens (T7.2) ----

// Eksempelet fra forelesningen: prosess 0 skriver til minne[4] og leser minne[8]. Prosess 1 gjør det motsatte.
// Startverdier: minne[8] = 7 og minne[4] = 3. Vi regner ut alle lovlige rekkefølger som bevarer programrekkefølgen i hver prosess.
export type Konsistensoppgave = { navn: string; rekkefolge: string[] };

export const KONSISTENS_START = { minne4: 3, minne8: 7 } as const;

export const KONSISTENS_OPS: Record<string, { prosess: 0 | 1; type: "skriv" | "les"; adresse: 4 | 8; verdi?: number; reg?: "x1" | "x2" }> = {
  "P0: minne[4] ← 0": { prosess: 0, type: "skriv", adresse: 4, verdi: 0 },
  "P0: x1 ← minne[8]": { prosess: 0, type: "les", adresse: 8, reg: "x1" },
  "P1: minne[8] ← 1": { prosess: 1, type: "skriv", adresse: 8, verdi: 1 },
  "P1: x2 ← minne[4]": { prosess: 1, type: "les", adresse: 4, reg: "x2" },
};

// Alle 6 måter å flette to prosesser med to operasjoner hver på, med programrekkefølgen bevart.
export const FLETINGER: string[][] = [
  ["P0: minne[4] ← 0", "P0: x1 ← minne[8]", "P1: minne[8] ← 1", "P1: x2 ← minne[4]"],
  ["P0: minne[4] ← 0", "P1: minne[8] ← 1", "P0: x1 ← minne[8]", "P1: x2 ← minne[4]"],
  ["P0: minne[4] ← 0", "P1: minne[8] ← 1", "P1: x2 ← minne[4]", "P0: x1 ← minne[8]"],
  ["P1: minne[8] ← 1", "P0: minne[4] ← 0", "P0: x1 ← minne[8]", "P1: x2 ← minne[4]"],
  ["P1: minne[8] ← 1", "P0: minne[4] ← 0", "P1: x2 ← minne[4]", "P0: x1 ← minne[8]"],
  ["P1: minne[8] ← 1", "P1: x2 ← minne[4]", "P0: minne[4] ← 0", "P0: x1 ← minne[8]"],
];

// Kjør en flettet rekkefølge mot delt minne, og returner verdiene i x1 og x2.
export function kjorFletting(rekkefolge: string[]): { x1: number; x2: number } {
  const minne: Record<4 | 8, number> = { 4: KONSISTENS_START.minne4, 8: KONSISTENS_START.minne8 };
  const reg: { x1: number; x2: number } = { x1: NaN, x2: NaN };
  for (const navn of rekkefolge) {
    const op = KONSISTENS_OPS[navn];
    if (op.type === "skriv") minne[op.adresse] = op.verdi!;
    else reg[op.reg!] = minne[op.adresse];
  }
  return reg;
}

// Alle utfall som er mulige når hver prosess holder sin programrekkefølge (sekvensiell konsistens).
export function lovligeUtfall(): { x1: number; x2: number }[] {
  const seen = new Map<string, { x1: number; x2: number }>();
  for (const f of FLETINGER) {
    const r = kjorFletting(f);
    seen.set(`${r.x1},${r.x2}`, r);
  }
  return [...seen.values()].sort((a, b) => a.x1 - b.x1 || a.x2 - b.x2);
}

// ---- Synkronisering: tapt oppdatering (T7.2) ----

// To tråder øker en teller med 1 hver. Uten lås kan begge lese samme verdi før noen skriver.
export function tellerUtenLas(start: number): { x: number; trad1: number; trad2: number } {
  const lest = start;
  const skrevet = lest + 1;
  return { x: skrevet, trad1: skrevet, trad2: skrevet }; // tråd 2 leste også start, og skriver samme verdi
}

// Med lås kjøres den ene tråden helt før den andre får lov til å lese. Begge økningene telles med.
export function tellerMedLas(start: number): number {
  return start + 2;
}

// ---- Eksamenskort: K25 og 22K ----

// 22K oppgave 9: CPI for en kjerne og grensen for flerkjerne. Løsningsforslaget skriver 1,36, men regningen gir 1,3456.
export function cpiEnkeltkjerne(bom: number, aksesser: number, straff: number): number {
  if (!(aksesser > 0)) throw new RangeError("Antall aksesser må være positivt");
  return 1 + (bom / aksesser) * straff;
}

export function grenseFlerkjerne(cpi1: number, bomFler: number, aksesser: number, straffFler: number): number {
  return cpi1 - (bomFler / aksesser) * straffFler;
}

// ---- Kommunikasjon og venting (T7.1 og T7.2) ----

// Amdahl med kommunikasjonskostnad. k er tid per ekstra prosessor, som for synkronisering og meldinger.
// Venting er samlet tid prosessorene står og venter: p · tid − T, der T er arbeidet som faktisk gjøres.
export function amdahlKommunikasjon(T: number, f: number, p: number, k: number): { tid: number; speedup: number; effektivitet: number; venting: number } {
  if (!(T > 0)) throw new RangeError("Opprinnelig tid må være positiv");
  kontrollerAndel(f);
  kontrollerProsessorer(p);
  if (!(k >= 0)) throw new RangeError("Kommunikasjonskostnaden kan ikke være negativ");
  const tid = (1 - f) * T + (f * T) / p + k * (p - 1);
  const speedup = T / tid;
  return { tid, speedup, effektivitet: speedup / p, venting: p * tid - T };
}

// ---- Minnetilgang i multiprosessorer (T7.2) ----

// Gjennomsnittlig latens med en andel lokale tilganger. Tallene er eksempeltall, ikke målinger.
export function numaLatens(andelLokal: number, lokal: number, ekstern: number): number {
  if (!(andelLokal >= 0 && andelLokal <= 1)) throw new RangeError("Andelen må være mellom 0 og 1");
  return andelLokal * lokal + (1 - andelLokal) * ekstern;
}
