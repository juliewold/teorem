// Logikken i ekstraforelesning 2 (sekvensiell logikk). Modulen er ren TypeScript, slik at figurene og testene bruker de samme reglene.
// Lysarkene for E2 bruker NOR-porter i SR-låsen, D-lås og D-vipper bygget av lås, og trafikklyset som tilstandsmaskin.
// Eksamenskretsen i D22 oppgave 2 er tegnet av oss etter figuren i oppgaven. Verdiene er kontrollert mot løsningsforslaget.

export type Bit = 0 | 1;
export type Flanke = "stigende" | "synkende";

// NOR-porten: utgangen er 1 bare når begge inngangene er 0.
export function nor(a: Bit, b: Bit): Bit {
  return a === 1 || b === 1 ? 0 : 1;
}

// SR-lås med to NOR-porter. Når S = R = 0 holder låsen forrige verdi, fordi utgangene låser hverandre.
// Når S = R = 1 blir begge utgangene 0. Det er ikke en gyldig tilstand, fordi Q̄ da ikke er motsatt av Q.
export type SrTilstand = { q: Bit; nq: Bit; udefinert: boolean };

export function srLas(s: Bit, r: Bit, forrige: Bit): SrTilstand {
  if (s === 1 && r === 1) return { q: 0, nq: 0, udefinert: true };
  if (s === 1) return { q: 1, nq: 0, udefinert: false };
  if (r === 1) return { q: 0, nq: 1, udefinert: false };
  return { q: forrige, nq: forrige === 1 ? 0 : 1, udefinert: false };
}

// D-lås: når klokken C er 1, er låsen åpen og Q følger D. Når C er 0, er låsen låst og Q beholder forrige verdi.
export function dLas(d: Bit, c: Bit, forrige: Bit): Bit {
  return c === 1 ? d : forrige;
}

// D-vippe: D leses bare på klokkeflanken. Forrige og nå er klokkeverdien før og etter en endring.
// Lysarkene bruker begge flankene (lysark 12 synkende, lysark 13 stigende), så flanken er et valg.
export function dVippe(q: Bit, d: Bit, forrigeKlokke: Bit, naKlokke: Bit, flanke: Flanke): Bit {
  const flankeSkjer = flanke === "stigende"
    ? forrigeKlokke === 0 && naKlokke === 1
    : forrigeKlokke === 1 && naKlokke === 0;
  return flankeSkjer ? d : q;
}

// Register med skrivesignal. Hver bit er en D-vippe med en multiplekser foran. Når Write er 0, velges den gamle verdien.
export function registerSkriv(gammel: Bit[], data: Bit[], skriv: boolean): Bit[] {
  return skriv ? [...data] : [...gammel];
}

// Registerfil: en dekoder velger hvilket register som skrives. Lesing bruker to multipleksere (én per leseport).
export function filSkriv(filer: Bit[][], nummer: number, data: Bit[], skriv: boolean): Bit[][] {
  return filer.map((reg, i) => (skriv && i === nummer ? [...data] : [...reg]));
}

// Trafikklyset har fire tilstander, som binære tall t1 t0. Tilstand 0 er grønt for GV, 1 er vent, 2 er grønt for GH, og 3 er vent.
// Bytt = 1 gir neste tilstand. Bytt = 0 beholder tilstanden.
export type TrafikkTilstand = 0 | 1 | 2 | 3;

export function trafikkNeste(t: TrafikkTilstand, bytt: Bit): TrafikkTilstand {
  return (bytt === 1 ? (t + 1) % 4 : t) as TrafikkTilstand;
}

// Likningene for neste tilstand. nt0 = t0 XOR Bytt, og nt1 = t1 XOR (t0 · Bytt).
// Testen sjekker at likningene gir samme resultat som tilstandstabellen for alle åtte rader.
export function trafikkLikningNeste(t: TrafikkTilstand, bytt: Bit): TrafikkTilstand {
  const t1 = (t >> 1) & 1;
  const t0 = t & 1;
  const nt0 = t0 ^ bytt;
  const nt1 = t1 ^ (t0 & bytt);
  return ((nt1 << 1) | nt0) as TrafikkTilstand;
}

// Utgangene: GV er 1 i tilstand 0 (t1 = 0, t0 = 0), og GH er 1 i tilstand 2 (t1 = 1, t0 = 0).
// I vent-tilstandene er begge utgangene 0.
export function trafikkUtgang(t: TrafikkTilstand): { gv: Bit; gh: Bit } {
  return { gv: t === 0 ? 1 : 0, gh: t === 2 ? 1 : 0 };
}

// Eksamenskretsen fra D22 oppgave 2 (tegnet av oss): D-vippe 1 får AND(input, out), D-vippe 2 får NOT(Q1), og out = NOT(Q1) OR Q2.
// Begge vippene er positivt flankestyrte, og startverdien er 0.
export type EksamenTilstand = { q1: Bit; q2: Bit };

export function eksamenUt(t: EksamenTilstand): Bit {
  const ikkeQ1 = t.q1 === 1 ? 0 : 1;
  return ikkeQ1 === 1 || t.q2 === 1 ? 1 : 0;
}

export function eksamenNeste(t: EksamenTilstand, input: Bit): EksamenTilstand {
  const ut = eksamenUt(t);
  return { q1: (input & ut) as Bit, q2: (t.q1 === 1 ? 0 : 1) as Bit };
}

// Inngangene i oppgaven, ett per klokkeflanke, og utgangene som løsningsforslaget gir for A–H.
export const EKSAMEN_INPUT: Bit[] = [0, 0, 1, 1, 0, 0, 1, 1];
export const EKSAMEN_FASIT: Bit[] = [1, 1, 1, 0, 1, 1, 1, 0];

// Tilstandsmaskinen fra K21 oppgave 4 (utsnitt, bare radene som trengs for oppgavens inngangsmønster).
// Utgangen X gis i tilstanden som nås etter hver inngang. Løsningsforslaget gir X = 0 i tilstand 00 og X = 1 i de andre tilstandene.
export const K21_OVERGANGER: Array<{ fra: string; inngang: string; til: string }> = [
  { fra: "00", inngang: "000", til: "00" },
  { fra: "00", inngang: "001", til: "01" },
  { fra: "01", inngang: "010", til: "10" },
  { fra: "10", inngang: "100", til: "11" },
  { fra: "11", inngang: "000", til: "00" },
];
export const K21_INNGANG = ["000", "001", "010", "100", "000"];
export const K21_FASIT = "01110";

export function k21Utgang(tilstand: string): Bit {
  return tilstand === "00" ? 0 : 1;
}

// Kritisk sti: den lengste signalveien mellom to vipper. Med tProp og tSetup får vi minste klokkeperiode T ≥ tProp + tComb + tSetup.
// I D22 oppgave 7 er koblingene 0 ns og hver port 1 ns, så tComb er antall porter ganger 1 ns.
export function minstePeriode(antallPorter: number, tPort: number, tProp = 0, tSetup = 0): number {
  return tProp + antallPorter * tPort + tSetup;
}

export function frekvens(periode: number): number {
  return 1 / periode;
}
