// Modell for høyere ytelse i forelesning 9: superskalar utførelse, i-rekkefølge og ut-av-rekkefølge med ROB og
// issue buffer, register renaming, spekulasjon og presise unntak. Alt i figurene, simuleringene og eksamenskortene
// regnes ut her, slik at tallene er like overalt. Modellen er forenklet og er beskrevet i kommentarene.

export type Enhet = "alu" | "mem";

// En instruksjon. Registre er navn som "x3" eller, etter renaming, "p6". `lat` er antall klokkesykler i utførelse.
export type Instr = {
  id: string;
  tekst: string;
  op: string;
  rd: string | null;
  kilder: string[];
  enhet: Enhet;
  lat: number;
  forgrening?: boolean;
  unntak?: boolean;
};

// Tilstanden til en instruksjon i én klokkesyklus:
// I hentes, D dispatch (ROB og issue buffer), V venter på operander, R klar men venter på enhet eller bredde,
// E utføres, F ferdig men venter på fullføring i rekkefølge, C fullført, U unntak, X forkastet (tømt).
export type Tilstand = "I" | "D" | "V" | "R" | "E" | "F" | "C" | "U" | "X" | "";

export const TILSTAND_TEKST: Record<Exclude<Tilstand, "">, string> = {
  I: "hentes (IF)",
  D: "dispatch: får plass i ROB og i issue buffer, etter renaming",
  V: "i issue buffer, venter på operander",
  R: "i issue buffer og klar, men enheten er opptatt",
  E: "utføres i enheten (utførelse)",
  F: "write-back: resultatet er sendt til ROB, venter på commit i programrekkefølge",
  C: "commit: ROB skriver verdien til registeret, i programrekkefølge",
  U: "gir unntak",
  X: "forkastet (tømt)",
};

// Løkka fra figuren «Eksempel: En ut-av-rekkefølge prosessor». Linjenummeret er identiteten, slik i figuren.
const LOKKE_MAL: Array<Omit<Instr, "id">> = [
  { tekst: "beq x1, x2, slutt", op: "beq", rd: null, kilder: ["x1", "x2"], enhet: "alu", lat: 1, forgrening: true },
  { tekst: "lw x3, 0(x1)", op: "lw", rd: "x3", kilder: ["x1"], enhet: "mem", lat: 2 },
  { tekst: "addi x3, x3, 1", op: "addi", rd: "x3", kilder: ["x3"], enhet: "alu", lat: 1 },
  { tekst: "sw x3, 0(x1)", op: "sw", rd: null, kilder: ["x3", "x1"], enhet: "mem", lat: 2 },
  { tekst: "addi x1, x1, 4", op: "addi", rd: "x1", kilder: ["x1"], enhet: "alu", lat: 1 },
  { tekst: "j lokke", op: "j", rd: null, kilder: [], enhet: "alu", lat: 1 },
];
const LOKKE_LINJE = ["5", "6", "7", "8", "10", "11"];

// Dynamisk spor for løkka med n iterasjoner. Id-en er linjenummer og iterasjon, for eksempel I6-1.
export function lokkeSpor(n: number): Instr[] {
  const ut: Instr[] = [];
  for (let it = 0; it < n; it++) {
    LOKKE_MAL.forEach((m, i) => ut.push({ ...m, id: `I${LOKKE_LINJE[i]}-${it}` }));
  }
  return ut;
}

// Enkelt eksempel for superskalar utførelse: fire uavhengige ALU-instruksjoner, og en som avhenger av den første.
export const SUPER_EKSEMPEL: Instr[] = [
  { id: "I1", tekst: "addi x1, x0, 1", op: "addi", rd: "x1", kilder: ["x0"], enhet: "alu", lat: 1 },
  { id: "I2", tekst: "addi x2, x0, 2", op: "addi", rd: "x2", kilder: ["x0"], enhet: "alu", lat: 1 },
  { id: "I3", tekst: "addi x3, x0, 3", op: "addi", rd: "x3", kilder: ["x0"], enhet: "alu", lat: 1 },
  { id: "I4", tekst: "addi x4, x0, 4", op: "addi", rd: "x4", kilder: ["x0"], enhet: "alu", lat: 1 },
  { id: "I5", tekst: "add x5, x1, x2", op: "add", rd: "x5", kilder: ["x1", "x2"], enhet: "alu", lat: 1 },
  { id: "I6", tekst: "add x6, x3, x4", op: "add", rd: "x6", kilder: ["x3", "x4"], enhet: "alu", lat: 1 },
];

// Avhengigheter i en statisk liste. RAW er lest etter skriving, WAR er skriving etter lesing og WAW er skriving etter
// skriving. For RAW og WAW er det den nærmeste tidligere skrivingen som gjelder.
export type AvhType = "RAW" | "WAR" | "WAW";
export type Avh = { type: AvhType; fra: number; til: number; reg: string };

export function statiskeAvh(prog: Instr[]): Avh[] {
  const ut: Avh[] = [];
  prog.forEach((j, til) => {
    // Samme register lest to ganger, for eksempel add x2, x1, x1, gir én RAW-avhengighet.
    for (const r of new Set(j.kilder)) {
      const fra = naermesteSkriving(prog, til, r);
      if (fra >= 0) ut.push({ type: "RAW", fra, til, reg: r });
    }
    if (j.rd) {
      const w = naermesteSkriving(prog, til, j.rd);
      if (w >= 0) ut.push({ type: "WAW", fra: w, til, reg: j.rd });
      for (let i = w + 1; i < til; i++) {
        if (prog[i].kilder.includes(j.rd)) ut.push({ type: "WAR", fra: i, til, reg: j.rd });
      }
    }
  });
  return ut;
}

function naermesteSkriving(prog: Instr[], til: number, reg: string): number {
  for (let i = til - 1; i >= 0; i--) if (prog[i].rd === reg) return i;
  return -1;
}

// Renaming: hvert destinasjonsregister får et nytt fysisk register, og kildene peker på de fysiske registrene som
// er gjeldende. Startverdiene for arkitekturregistrene får også fysiske registre, i den rekkefølgen de først leses.
export type Omdopt = { prog: Instr[]; tabell: Array<{ fra: string; til: string; i: number }> };

export function omdop(prog: Instr[]): Omdopt {
  const kart: Record<string, string> = {};
  let neste = 1;
  const nytt = (): string => `p${neste++}`;
  const tabell: Array<{ fra: string; til: string; i: number }> = [];
  const ut = prog.map((j, i) => {
    // x0 er alltid nullregisteret, og får aldri et fysisk register.
    const kilder = j.kilder.map(r => {
      if (r === "x0") return r;
      if (!kart[r]) kart[r] = nytt();
      return kart[r];
    });
    let rd: string | null = null;
    if (j.rd) {
      rd = nytt();
      tabell.push({ fra: j.rd, til: rd, i });
      kart[j.rd] = rd;
    }
    return { ...j, kilder, rd, tekst: omskriv(j, kilder, rd) };
  });
  return { prog: ut, tabell };
}

function omskriv(j: Instr, kilder: string[], rd: string | null): string {
  const mnem = j.tekst.split(" ")[0];
  if (j.op === "lw") return `${mnem} ${rd}, 0(${kilder[0]})`;
  if (j.op === "sw") return `${mnem} ${kilder[0]}, 0(${kilder[1]})`;
  if (j.op === "beq" || j.op === "bne") return `${mnem} ${kilder[0]}, ${kilder[1]}, ${j.tekst.split(", ")[2] ?? ""}`;
  if (j.op === "j" || j.op === "nop" || j.op === "ugyldig") return j.tekst;
  if (j.op === "addi") return `${mnem} ${rd}, ${kilder[0]}, ${j.tekst.split(", ").pop()}`;
  return `${mnem} ${rd}, ${kilder.join(", ")}`;
}

// ---- Utførelse ----

export type Modus = "i-rekkefolge" | "ut-av-rekkefolge";

export type Konfig = {
  modus: Modus;
  bredde: number;        // antall instruksjoner som hentes, dispatches, starter og fullføres per klokkesykel
  enheter?: Record<Enhet, number>; // antall funksjonelle enheter per type. Standard er én ALU og én minneenhet.
  rob?: number;          // størrelse på ROB (ut-av-rekkefølge), eller kø (i-rekkefølge)
  buffer?: number;       // størrelse på issue buffer per funksjonell enhet
  spor: Instr[];
  // Feil prediksjon av forgreningen spor[indeks]: instruksjonene etter den tømmes når grenen er løst,
  // og programmet fortsetter med `korrekt`.
  avvik?: { indeks: number; korrekt: Instr[] };
  // Instruksjonen spor[indeks] gir unntak når den skal fullføres. Alle senere instruksjoner tømmes.
  unntakIndeks?: number;
};

export type Resultat = {
  instr: Instr[];                   // alle dynamiske instruksjoner (også korrekt sti)
  rekkefolge: number[];             // programrekkefølgen etter eventuell tømming
  hent: Array<number | null>;
  disp: Array<number | null>;
  start: Array<number | null>;
  slutt: Array<number | null>;
  fullfort: Array<number | null>;
  tomt: Array<number | null>;       // klokkesyklus instruksjonen ble tømt
  tilstand: Tilstand[][];           // tilstand[k][t] for klokkesyklus t, 1-basert
  sykler: number;                   // klokkesyklus for siste fullføring
  fullfort_antall: number;
  ipc: number;
  cpi: number;
  ventSykler: number;               // antall (instruksjon, syklus) med tilstand V
  konfliktSykler: number;           // antall (instruksjon, syklus) med tilstand R
  unntakKlar: boolean;
};

const MAKS_SYKLER = 400;

export function kjorUtforelse(k: Konfig): Resultat {
  const alle: Instr[] = [...k.spor];
  const korrektIdx: number[] = [];
  if (k.avvik) {
    for (const j of k.avvik.korrekt) {
      korrektIdx.push(alle.length);
      alle.push(j);
    }
  }
  let ordre: number[] = k.spor.map((_, i) => i);
  const bredde = k.bredde;
  const robMax = k.rob ?? (k.modus === "ut-av-rekkefolge" ? 8 : 4);
  const bufMax = k.buffer ?? 2;
  const n = alle.length;

  const hent: Array<number | null> = Array(n).fill(null);
  const disp: Array<number | null> = Array(n).fill(null);
  const start: Array<number | null> = Array(n).fill(null);
  const slutt: Array<number | null> = Array(n).fill(null);
  const fullfort: Array<number | null> = Array(n).fill(null);
  const tomt: Array<number | null> = Array(n).fill(null);
  const tilstand: Tilstand[][] = Array.from({ length: n }, () => []);

  let fetchPtr = 0;
  let fetchKo: number[] = [];
  let rob: number[] = [];                       // dispatchede instruksjoner i programrekkefølge
  const buffer: Record<Enhet, number[]> = { alu: [], mem: [] };
  const antEnh = k.enheter ?? { alu: 1, mem: 1 };
  // Siste klokkesyklus hver enhet er opptatt. En enhet er ledig i syklus t når verdien er mindre enn t.
  const enhetSlutt: Record<Enhet, number[]> = { alu: Array(antEnh.alu).fill(0), mem: Array(antEnh.mem).fill(0) };
  const ledigEnhet = (e: Enhet, t: number): number => enhetSlutt[e].findIndex(v => v < t);
  let avvikUtlost: number | null = null;        // klokkesyklus for tømming etter avvik
  let stopp = false;                            // etter unntak hentes ikke mer
  let unntakUtlost = false;

  const posAv = (k2: number): number => ordre.indexOf(k2);
  // Nærmeste tidligere produsent av hvert kilderegister. Renaming er implisitt: bare de nærmeste skrivingene teller.
  const produsenter = (k2: number): number[] => {
    const p = posAv(k2);
    const ut: number[] = [];
    for (const r of alle[k2].kilder) {
      for (let i = p - 1; i >= 0; i--) {
        const j = ordre[i];
        if (alle[j].rd === r) { ut.push(j); break; }
      }
    }
    return ut;
  };
  const klar = (k2: number, t: number): boolean =>
    produsenter(k2).every(j => slutt[j] !== null && (slutt[j] as number) < t);
  // I i-rekkefølge må også tidligere skrivinger til samme register være ferdige (WAW).
  const wawKlar = (k2: number, t: number): boolean => {
    const r = alle[k2].rd;
    if (!r) return true;
    const p = posAv(k2);
    for (let i = p - 1; i >= 0; i--) {
      const j = ordre[i];
      if (alle[j].rd === r) return slutt[j] !== null && (slutt[j] as number) < t;
    }
    return true;
  };

  // Fjerner alle instruksjoner som står etter posisjonen `fra` i programrekkefølgen og ikke er fullført.
  const tøm = (fra: number, t: number) => {
    const etter = new Set(ordre.slice(fra + 1));
    for (const j of etter) {
      if (hent[j] !== null && tomt[j] === null && fullfort[j] === null) {
        tomt[j] = t;
        tilstand[j][t] = "X";
      }
    }
    rob = rob.filter(j => !etter.has(j));
    fetchKo = fetchKo.filter(j => !etter.has(j));
    buffer.alu = buffer.alu.filter(j => !etter.has(j));
    buffer.mem = buffer.mem.filter(j => !etter.has(j));
  };

  for (let t = 1; t <= MAKS_SYKLER; t++) {
    // (a) Tømming etter feil prediksjon. Fetch fortsetter på korrekt sti.
    if (avvikUtlost !== null && avvikUtlost === t && k.avvik) {
      const b = k.avvik.indeks;
      const posB = ordre.indexOf(b);
      tøm(posB, t);
      ordre = [...ordre.slice(0, posB + 1), ...korrektIdx];
      fetchPtr = posB + 1;
      avvikUtlost = null;
    }

    // (b) Fullføring i programrekkefølge. Et unntak tømmer alt som står etter instruksjonen.
    let fullfortDenne = 0;
    while (rob.length > 0 && fullfortDenne < bredde) {
      const h = rob[0];
      if (slutt[h] === null || (slutt[h] as number) >= t) break;
      if (k.unntakIndeks !== undefined && h === k.unntakIndeks && !unntakUtlost) {
        fullfort[h] = t;
        tilstand[h][t] = "U";
        unntakUtlost = true;
        const posH = ordre.indexOf(h);
        rob.shift();
        tøm(posH, t);
        stopp = true;
        break;
      }
      fullfort[h] = t;
      tilstand[h][t] = "C";
      rob.shift();
      fullfortDenne++;
    }

    // (c) Start av utførelse. I ut-av-rekkefølge velger hver enhet den eldste klare instruksjonen i sin buffer.
    // I i-rekkefølge starter vi i programrekkefølge, og stopper ved første instruksjon som ikke kan starte.
    let startet = 0;
    if (k.modus === "ut-av-rekkefolge") {
      for (const e of ["alu", "mem"] as Enhet[]) {
        // Hver ledig enhet av denne typen tar den eldste klare instruksjonen i sin buffer.
        for (;;) {
          const u = ledigEnhet(e, t);
          if (u < 0) break;
          const kandidat: number | undefined = buffer[e].find(j => klar(j, t) && start[j] === null && (disp[j] as number) < t);
          if (kandidat === undefined) break;
          start[kandidat] = t;
          slutt[kandidat] = t + alle[kandidat].lat - 1;
          enhetSlutt[e][u] = slutt[kandidat] as number;
          buffer[e] = buffer[e].filter(j => j !== kandidat);
          if (alle[kandidat].forgrening && k.avvik && k.avvik.indeks === kandidat && avvikUtlost === null) {
            avvikUtlost = (slutt[kandidat] as number) + 1;
          }
        }
      }
    } else {
      // I-rekkefølge: start i programrekkefølge, og stopp ved første instruksjon som ikke kan starte.
      for (const j of rob) {
        if (startet >= bredde) break;
        if (start[j] !== null) continue;
        if ((disp[j] as number) >= t) break;
        const e = alle[j].enhet;
        const u = ledigEnhet(e, t);
        if (u < 0) break;
        if (!klar(j, t) || !wawKlar(j, t)) break;
        start[j] = t;
        slutt[j] = t + alle[j].lat - 1;
        enhetSlutt[e][u] = slutt[j] as number;
        startet++;
        if (alle[j].forgrening && k.avvik && k.avvik.indeks === j && avvikUtlost === null) {
          avvikUtlost = (slutt[j] as number) + 1;
        }
      }
    }

    // (d) Dispatch til ROB og issue buffer, i programrekkefølge.
    let dispatchet = 0;
    while (fetchKo.length > 0 && dispatchet < bredde) {
      const j = fetchKo[0];
      if (rob.length >= robMax) break;
      if (k.modus === "ut-av-rekkefolge" && buffer[alle[j].enhet].length >= bufMax) break;
      fetchKo.shift();
      disp[j] = t;
      tilstand[j][t] = "D";
      rob.push(j);
      if (k.modus === "ut-av-rekkefolge") buffer[alle[j].enhet].push(j);
      dispatchet++;
    }

    // (e) Henting. Hentede instruksjoner venter i fetchKo til de kan dispatches.
    let hentet = 0;
    while (!stopp && fetchPtr < ordre.length && hentet < bredde && fetchKo.length < bredde * 2) {
      const j = ordre[fetchPtr++];
      hent[j] = t;
      tilstand[j][t] = "I";
      fetchKo.push(j);
      hentet++;
    }

    // (f) Tilstand for alle instruksjoner som er i gang denne syklusen.
    for (const j of [...fetchKo, ...rob]) {
      if (tilstand[j][t] === "I" || tilstand[j][t] === "D" || tilstand[j][t] === "C" || tilstand[j][t] === "U") continue;
      if (tomt[j] !== null) continue;
      if (slutt[j] !== null && (slutt[j] as number) < t) tilstand[j][t] = "F";
      else if (start[j] !== null && (start[j] as number) <= t && (slutt[j] as number) >= t) tilstand[j][t] = "E";
      else if (start[j] === null && disp[j] !== null) tilstand[j][t] = klar(j, t) ? "R" : "V";
      else tilstand[j][t] = "I";
    }

    const ferdige = rob.length === 0 && fetchKo.length === 0 && (fetchPtr >= ordre.length || stopp);
    if (ferdige && avvikUtlost === null) break;
  }

  // Oppsummering
  // Antall fullførte instruksjoner er de som fikk tilstand C. Instruksjonen som ga unntak, og tømte instruksjoner, telles ikke.
  const kjorte = alle.map((_, i) => i).filter(i => tilstand[i].includes("C"));
  const sykler = Math.max(0, ...alle.map((_, i) => Math.max(fullfort[i] ?? 0, tomt[i] ?? 0)));
  const antall = kjorte.length;
  let vent = 0;
  let konflikt = 0;
  for (const rad of tilstand) for (const s of rad) {
    if (s === "V") vent++;
    if (s === "R") konflikt++;
  }
  return {
    instr: alle,
    rekkefolge: alle.map((_, i) => i).filter(i => hent[i] !== null),
    hent, disp, start, slutt, fullfort, tomt,
    tilstand,
    sykler,
    fullfort_antall: antall,
    ipc: sykler > 0 ? antall / sykler : 0,
    cpi: antall > 0 ? sykler / antall : 0,
    ventSykler: vent,
    konfliktSykler: konflikt,
    unntakKlar: unntakUtlost,
  };
}

// Tilstand for en instruksjon i én syklus, eller tom streng utenfor pipelinen.
export function tilstandVed(r: Resultat, k: number, t: number): Tilstand {
  return r.tilstand[k]?.[t] ?? "";
}

// Speedup: forholdet mellom sykler for basis og ny konfigurasjon.
export function speedup(basis: number, ny: number): number {
  return ny > 0 ? basis / ny : 0;
}

// Forenklet regel for en superskalar i-rekkefølge-prosessor uten avhengigheter: n instruksjoner med bredde b tar
// ceil(n / b) + (oppstart) sykler. Brukes som kontroll i testene, ikke som modell for hele kjøringen.
export function idealSyklerSuper(n: number, bredde: number, oppstart: number): number {
  return Math.ceil(n / bredde) + oppstart;
}

// Fire instruksjoner der en senere instruksjon kan starte før en tidligere. I2 venter på lw, mens I3 er uavhengig.
export const FIRE_EKSEMPEL: Instr[] = [
  { id: "I1", tekst: "lw x3, 0(x1)", op: "lw", rd: "x3", kilder: ["x1"], enhet: "mem", lat: 2 },
  { id: "I2", tekst: "add x4, x3, x2", op: "add", rd: "x4", kilder: ["x3", "x2"], enhet: "alu", lat: 1 },
  { id: "I3", tekst: "addi x5, x6, 1", op: "addi", rd: "x5", kilder: ["x6"], enhet: "alu", lat: 1 },
  { id: "I4", tekst: "add x7, x5, x2", op: "add", rd: "x7", kilder: ["x5", "x2"], enhet: "alu", lat: 1 },
];

// Spekulasjon: grenen I2 er predikert ikke tatt, men er tatt. Med x1 = 1 er bne tatt, så prediksjonen er feil.
// I3 og I4 er feil sti, og I5 og I6 er riktig sti.
export const SPEK_SPOR: Instr[] = [
  { id: "I1", tekst: "addi x1, x0, 1", op: "addi", rd: "x1", kilder: ["x0"], enhet: "alu", lat: 1 },
  { id: "I2", tekst: "bne x1, x0, slutt", op: "bne", rd: null, kilder: ["x1"], enhet: "alu", lat: 1, forgrening: true },
  { id: "I3", tekst: "lw x3, 0(x1)", op: "lw", rd: "x3", kilder: ["x1"], enhet: "mem", lat: 2 },
  { id: "I4", tekst: "add x4, x3, x1", op: "add", rd: "x4", kilder: ["x3", "x1"], enhet: "alu", lat: 1 },
];
export const SPEK_KORREKT: Instr[] = [
  { id: "I5", tekst: "addi x5, x0, 7", op: "addi", rd: "x5", kilder: ["x0"], enhet: "alu", lat: 1 },
  { id: "I6", tekst: "add x6, x5, x1", op: "add", rd: "x6", kilder: ["x5", "x1"], enhet: "alu", lat: 1 },
];

// Unntak: den første instruksjonen gir unntak når den skal committes (i eksemplet er adressen gyldig, så unntaket er antatt).
// De senere er ferdige først.
export const UNNTAK_EKSEMPEL: Instr[] = [
  { id: "I1", tekst: "lw x3, 0(x1)", op: "lw", rd: "x3", kilder: ["x1"], enhet: "mem", lat: 2 },
  { id: "I2", tekst: "add x4, x2, x2", op: "add", rd: "x4", kilder: ["x2"], enhet: "alu", lat: 1 },
  { id: "I3", tekst: "addi x5, x0, 1", op: "addi", rd: "x5", kilder: ["x0"], enhet: "alu", lat: 1 },
  { id: "I4", tekst: "add x6, x5, x4", op: "add", rd: "x6", kilder: ["x5", "x4"], enhet: "alu", lat: 1 },
];

// Renaming-eksempelet: I2 leser x1 før I3 skriver det (WAR), og I1 og I3 skriver begge x1 (WAW). I4 leser verdien fra I3.
export const REN_EKSEMPEL: Instr[] = [
  { id: "I1", tekst: "addi x1, x0, 5", op: "addi", rd: "x1", kilder: ["x0"], enhet: "alu", lat: 1 },
  { id: "I2", tekst: "add x2, x1, x1", op: "add", rd: "x2", kilder: ["x1", "x1"], enhet: "alu", lat: 1 },
  { id: "I3", tekst: "addi x1, x0, 9", op: "addi", rd: "x1", kilder: ["x0"], enhet: "alu", lat: 1 },
  { id: "I4", tekst: "add x3, x1, x2", op: "add", rd: "x3", kilder: ["x1", "x2"], enhet: "alu", lat: 1 },
];

// ---- Registerverdier ----
// Den arkitektoniske tilstanden endres bare ved commit, og bare i programrekkefølge. Verdiene regnes derfor ut
// bare for instruksjoner som er committet til og med syklus t. Instruksjoner som er forkastet, eller som bare er
// utført, påvirker ikke verdiene. Det er det som gjør spekulasjon trygt.

export type Start = { regs: Record<string, number>; mem: Record<number, number> };

const TOM_START: Start = { regs: {}, mem: {} };

// Registerverdiene etter syklus t, regnet ut av de committede instruksjonene i programrekkefølge.
// tilstand[k][t] er tilstanden til instruksjon k i syklus t, så commit-syklusen er indeksen til "C".
export function registerEtter(r: Resultat, start: Start = TOM_START, t: number = Infinity): Record<string, number> {
  const regs: Record<string, number> = { x0: 0, ...start.regs };
  const mem: Record<number, number> = { ...start.mem };
  const verdi = (reg: string) => regs[reg] ?? 0;
  for (const k of r.rekkefolge) {
    const c = r.tilstand[k].indexOf("C");
    if (c < 0 || c > t) continue;
    const tekst = r.instr[k].tekst;
    const lw = tekst.match(/^(lw|sw)\s+(x\d+),\s*(-?\d+)\((x\d+)\)$/);
    if (lw) {
      const adr = verdi(lw[4]) + Number(lw[3]);
      if (lw[1] === "lw") regs[lw[2]] = mem[adr] ?? 0;
      else mem[adr] = verdi(lw[2]);
      continue;
    }
    const ai = tekst.match(/^addi\s+(x\d+),\s*(x\d+),\s*(-?\d+)$/);
    if (ai) { regs[ai[1]] = verdi(ai[2]) + Number(ai[3]); continue; }
    const a = tekst.match(/^add\s+(x\d+),\s*(x\d+),\s*(x\d+)$/);
    if (a) { regs[a[1]] = verdi(a[2]) + verdi(a[3]); continue; }
  }
  regs.x0 = 0;
  return regs;
}

// Startverdier for simuleringene. Verdiene er valgt slik at utregningen er lett å følge.
export const START_FIRE: Start = { regs: { x1: 1024, x2: 5, x6: 7 }, mem: { 1024: 10 } };
export const START_SPEK: Start = { regs: {}, mem: {} };
export const START_UNNTAK: Start = { regs: { x1: 1024, x2: 3 }, mem: {} };
export const START_LOKKE: Start = { regs: { x1: 1024, x2: 1064 }, mem: { 1024: 10, 1028: 20 } };
export const START_SUPER: Start = { regs: {}, mem: {} };
