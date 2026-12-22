import { LATENS_PS, enkeltsyklusLatens, FORLOP, type InstruksjonsType } from "../forelesning-06/lec6-logikk";

// Logikken i forelesning 7: samlebåndsprosessoren med fem steg (læreboken kapittel 4.6 og 4.7, figur 4.43).
// Tallene er de samme som i forelesning 6, slik at de to forelesningene kan sammenlignes direkte.

// ---- Steg og latens ----

export const STEG = ["IF", "ID", "EX", "MEM", "WB"] as const;
export type Steg = (typeof STEG)[number];

export const STEGNAVN: Record<Steg, string> = {
  IF: "Instruksjonshenting",
  ID: "Dekoding og registerlesing",
  EX: "Utføring (ALU)",
  MEM: "Minneaksess",
  WB: "Tilbakeskriving",
};

// Latens per steg i ps. Steg som ikke bruker minne eller ALU, får registerlatensen.
// Lengste steg bestemmer klokkeperioden, og det er 200 ps (IF, EX og MEM).
export const STEG_LATENS_PS: Record<Steg, number> = {
  IF: LATENS_PS.instruksjonsminne,
  ID: LATENS_PS.registerLes,
  EX: LATENS_PS.alu,
  MEM: LATENS_PS.datminne,
  WB: LATENS_PS.registerSkriv,
};

// Klokkeperioden er det tregeste steget. Samlebåndet kan ikke gå raskere enn det.
export function klokkeperiode(latens: Record<Steg, number> = STEG_LATENS_PS): number {
  return Math.max(...STEG.map(s => latens[s]));
}

// Hvis alle steg er like lange, får vi den ideelle klokkeperioden: samlet tid delt på antall steg.
export function idealKlokke(latens: Record<Steg, number> = STEG_LATENS_PS): number {
  return STEG.reduce((sum, s) => sum + latens[s], 0) / STEG.length;
}

// ---- Instruksjoner ----

// Instruksjonstypene i denne forelesningen. addi er tatt med fordi D25 og K24 bruker den, og den går som R-format i ALU.
export type Type = "R" | "addi" | "lw" | "sw" | "beq";

export type Instr = {
  tekst: string; // assemblyteksten, for eksempel "add x3, x1, x2"
  type: Type;
  rd?: string; // registeret som skrives (ikke for sw og beq)
  rs1?: string; // første register som leses, og basisadressen i lw og sw
  rs2?: string; // andre register som leses, og verdien som lagres i sw
};

// Hvilken type i forelesning 6 som gir antall sykler i flersykelprosessoren. addi bruker samme vei som R.
export function flersyklusType(t: Type): InstruksjonsType {
  return t === "addi" ? "R" : t;
}

// Latens for en instruksjon i enkeltsykelprosessoren (lånt fra forelesning 6).
export function enkeltLatens(t: Type): number {
  return enkeltsyklusLatens(flersyklusType(t));
}

// Antall klokkesykler i flersykelprosessoren (lånt fra forelesning 6).
export function flersyklusSykler(t: Type): number {
  return FORLOP[flersyklusType(t)].length;
}

// ---- Tidsberegning ----

export const ANTALL_STEG = STEG.length;

// Samlebåndet bruker n + 4 sykler for n instruksjoner uten farer: det tar fire sykler å fylle og tømme samlebåndet.
export function samlebandSykler(n: number): number {
  return n <= 0 ? 0 : n + (ANTALL_STEG - 1);
}

export type Sammenligning = {
  enkelt: { klokke: number; sykler: number; tid: number };
  flersykel: { klokke: number; sykler: number; tid: number; cpi: number };
  samlebånd: { klokke: number; sykler: number; tid: number; cpi: number };
  speedup: number; // samlebånd sammenlignet med enkeltsyklus
};

// Sammenligner de tre prosessorene for samme instruksjonssekvens.
// Enkeltsyklus: klokkeperioden er den lengste instruksjonen i sekvensen, og hver instruksjon bruker én sykel.
// Flersyklus: klokkeperioden er det lengste steget (200 ps), og antall sykler følger tilstandsmaskinen.
// Samlebånd: klokkeperioden er det tregeste steget, og n + 4 sykler.
export function sammenlign(program: Instr[], latens: Record<Steg, number> = STEG_LATENS_PS): Sammenligning {
  const n = program.length;
  const klokkeSingle = Math.max(0, ...program.map(i => enkeltLatens(i.type)));
  const sykelFlersykel = Math.max(...Object.values(latens));
  const sykelSamleband = klokkeperiode(latens);
  const flerSykler = program.reduce((s, i) => s + flersyklusSykler(i.type), 0);
  const bandSykler = samlebandSykler(n);
  const enkeltTid = n * klokkeSingle;
  const bandTid = bandSykler * sykelSamleband;
  return {
    enkelt: { klokke: klokkeSingle, sykler: n, tid: enkeltTid },
    flersykel: { klokke: sykelFlersykel, sykler: flerSykler, tid: flerSykler * sykelFlersykel, cpi: n ? flerSykler / n : 0 },
    samlebånd: { klokke: sykelSamleband, sykler: bandSykler, tid: bandTid, cpi: n ? bandSykler / n : 0 },
    speedup: bandTid ? enkeltTid / bandTid : 0,
  };
}

// Tiden for ett enkelt steg i samlebåndet: samme tid som den første instruksjonen trenger.
// Latensen per instruksjon blir større i samlebåndet, mens gjennomstrømningen blir høyere.
export function latensSamleband(latens: Record<Steg, number> = STEG_LATENS_PS): number {
  return ANTALL_STEG * klokkeperiode(latens);
}

// ---- Tidsdiagram ----

// Hvilket steg instruksjon nummer i (fra 0) er i ved sykel c (fra 1). Null hvis den ikke er i samlebåndet.
export function stegVed(i: number, sykel: number): Steg | null {
  const s = sykel - 1 - i;
  return s >= 0 && s < ANTALL_STEG ? STEG[s] : null;
}

// Hele diagrammet: rad per instruksjon, kolonne per sykel. Tomme celler er null.
export function tidsdiagram(n: number): (Steg | null)[][] {
  const sykler = samlebandSykler(n);
  return Array.from({ length: n }, (_, i) => Array.from({ length: sykler }, (_, c) => stegVed(i, c + 1)));
}

// Antall instruksjoner som er fullført etter sykel c. En instruksjon er ferdig når den har passert WB.
// Instruksjon nummer i (fra 0) er i WB i sykel i + 5, så etter sykel c er det c - 4 fullført (begrenset til n).
export function fullfort(n: number, sykel: number): number {
  return Math.max(0, Math.min(n, sykel - (ANTALL_STEG - 1)));
}

// ---- Kontrollsignaler ----

export const KONTROLL = ["ALUSrc", "ALUOp", "Branch", "MemRead", "MemWrite", "MemtoReg", "RegWrite"] as const;
export type Signal = (typeof KONTROLL)[number];
export type Verdi = 0 | 1 | "X" | "10" | "00" | "01";
export type Kontrollord = Record<Signal, Verdi>;

// Kontrollordet for hver instruksjonstype. Verdiene følger figur 4.22 i læreboken og D25 6.1.
// «X» betyr «don't care», altså at verdien ikke brukes.
export const KONTROLLORD: Record<Type, Kontrollord> = {
  R: { ALUSrc: 0, ALUOp: "10", Branch: 0, MemRead: 0, MemWrite: 0, MemtoReg: 0, RegWrite: 1 },
  addi: { ALUSrc: 1, ALUOp: "10", Branch: 0, MemRead: 0, MemWrite: 0, MemtoReg: 0, RegWrite: 1 },
  lw: { ALUSrc: 1, ALUOp: "00", Branch: 0, MemRead: 1, MemWrite: 0, MemtoReg: 1, RegWrite: 1 },
  sw: { ALUSrc: 1, ALUOp: "00", Branch: 0, MemRead: 0, MemWrite: 1, MemtoReg: "X", RegWrite: 0 },
  beq: { ALUSrc: 0, ALUOp: "01", Branch: 1, MemRead: 0, MemWrite: 0, MemtoReg: "X", RegWrite: 0 },
};

// Signalene som brukes i hvert steg. Kontrollenheten i ID lager alle, og de sendes videre i samlebåndsregistrene.
export const SIGNAL_STEG: Record<Steg, Signal[]> = {
  IF: [],
  ID: [],
  EX: ["ALUSrc", "ALUOp"],
  MEM: ["Branch", "MemRead", "MemWrite"],
  WB: ["MemtoReg", "RegWrite"],
};

// De samlebåndsregistrene som holder kontrollordet. Hvert register holder signalene for de stegene som gjenstår.
export type Register = "IF/ID" | "ID/EX" | "EX/MEM" | "MEM/WB";
export const REGISTER: Register[] = ["IF/ID", "ID/EX", "EX/MEM", "MEM/WB"];

// Hvilke steg som gjenstår etter et register, og derfor hvilke signaler registeret må holde.
const GJENSTAR: Record<Register, Steg[]> = {
  "IF/ID": ["ID", "EX", "MEM", "WB"],
  "ID/EX": ["EX", "MEM", "WB"],
  "EX/MEM": ["MEM", "WB"],
  "MEM/WB": ["WB"],
};

// Signalene som et register holder for en instruksjon. Dette er den delen av kontrollordet som ikke er brukt opp.
export function signalerIRegister(reg: Register): Signal[] {
  const aktive = new Set<Signal>(GJENSTAR[reg].flatMap(steg => SIGNAL_STEG[steg]));
  return KONTROLL.filter(s => aktive.has(s));
}

// Verdiene for signalene i et register for én instruksjonstype.
export function verdierIRegister(t: Type, reg: Register): Partial<Kontrollord> {
  const ut: Partial<Kontrollord> = {};
  for (const s of signalerIRegister(reg)) ut[s] = KONTROLLORD[t][s];
  return ut;
}

// ---- Avhengigheter og farer ----

// Dataavhengighet (RAW): instruksjon j leser et register som instruksjon i (i < j) skriver.
// Det er en avhengighet i programmet. Den blir en fare bare når avstanden er så liten at verdien ikke er klar.
export type Avhengighet = { fra: number; til: number; reg: string; avstand: number };

export function avhengigheter(program: Instr[]): Avhengighet[] {
  const ut: Avhengighet[] = [];
  program.forEach((j, til) => {
    const leses = [j.rs1, j.rs2].filter((r): r is string => !!r && r !== "x0" && r !== "zero");
    for (const reg of leses) {
      // Siste instruksjon før j som skriver til registeret.
      for (let fra = til - 1; fra >= 0; fra--) {
        if (program[fra].rd === reg) {
          ut.push({ fra, til, reg, avstand: til - fra });
          break;
        }
      }
    }
  });
  return ut;
}

// Registerfila skriver i første halvdel av sykelen og leser i andre halvdel. Derfor er en avhengighet med avstand 3
// ikke en fare: verdien er skrevet før den leses i ID. Avstand 1 og 2 gir en fare i denne designen.
export function erFare(a: Avhengighet): boolean {
  return a.avstand <= 2;
}

// Stegene der en avhengighet må løses: verdien skrives i WB til instruksjon fra, og leses i ID til instruksjon til.
export function farerFra(program: Instr[]): Avhengighet[] {
  return avhengigheter(program).filter(erFare);
}

// Datafarene som er aktive i en sykel: instruksjonen som leser i ID, og verdien er ikke skrevet ennå.
// Det er bare de farlige avhengighetene (avstand 1 og 2) som gir en fare, og de er aktive i sykelen der lesingen skjer.
export function farerVed(program: Instr[], sykel: number): Avhengighet[] {
  return farerFra(program).filter(a => stegVed(a.til, sykel) === "ID");
}

// ---- Eksempelprogrammer ----

// Programmene fra forelesningen og eksamen, med registrene som brukes i avhengighetene.
export const PROGRAM: Record<"kontroll" | "k24" | "d23" | "d25" | "fri", Instr[]> = {
  // D25 6.1: I1 sw i WB, I2 lw i MEM, I3 addi i EX og I4 beq i ID i samme klokkesyklus (sykel 5).
  d25: [
    { tekst: "sw x1, 0(x2)", type: "sw", rs1: "x2", rs2: "x1" },
    { tekst: "lw x1, 4(x2)", type: "lw", rd: "x1", rs1: "x2" },
    { tekst: "addi x3, x2, 4", type: "addi", rd: "x3", rs1: "x2" },
    { tekst: "beq x4, x5, merkelapp", type: "beq", rs1: "x4", rs2: "x5" },
  ],
  // Eksempelet fra slidene: add, lw og beq (I1, I2, I3).
  kontroll: [
    { tekst: "add x3, x1, x2", type: "R", rd: "x3", rs1: "x1", rs2: "x2" },
    { tekst: "lw x5, 16(x4)", type: "lw", rd: "x5", rs1: "x4" },
    { tekst: "beq x7, x8, -8", type: "beq", rs1: "x7", rs2: "x8" },
  ],
  // K24 3.2: fem instruksjoner med avhengigheter, og lengst avstand mellom I2 og I5.
  k24: [
    { tekst: "addi t1, zero, 8", type: "addi", rd: "t1", rs1: "zero" },
    { tekst: "addi t2, t1, 2", type: "addi", rd: "t2", rs1: "t1" },
    { tekst: "addi t3, zero, 5", type: "addi", rd: "t3", rs1: "zero" },
    { tekst: "addi t4, t3, 5", type: "addi", rd: "t4", rs1: "t3" },
    { tekst: "add t5, t2, t4", type: "R", rd: "t5", rs1: "t2", rs2: "t4" },
  ],
  // 23D 4a: fire instruksjoner med avhengigheter i a4 og t1.
  d23: [
    { tekst: "add a4, a2, a3", type: "R", rd: "a4", rs1: "a2", rs2: "a3" },
    { tekst: "sw t0, 100(a4)", type: "sw", rs1: "a4", rs2: "t0" },
    { tekst: "lw t1, 200(a4)", type: "lw", rd: "t1", rs1: "a4" },
    { tekst: "sub t2, t0, t1", type: "R", rd: "t2", rs1: "t0", rs2: "t1" },
  ],
  // Eksempel for egen øvelse: fem instruksjoner der de to første er uavhengige av hverandre.
  fri: [
    { tekst: "addi x1, x0, 1", type: "addi", rd: "x1", rs1: "x0" },
    { tekst: "addi x2, x0, 2", type: "addi", rd: "x2", rs1: "x0" },
    { tekst: "add x3, x4, x5", type: "R", rd: "x3", rs1: "x4", rs2: "x5" },
    { tekst: "lw x6, 0(x7)", type: "lw", rd: "x6", rs1: "x7" },
    { tekst: "sub x8, x9, x10", type: "R", rd: "x8", rs1: "x9", rs2: "x10" },
  ],
};

// Verdiene fra 22K 1: klokkeperioden er det tregeste steget. Eksamensfasiten bruker 305 ps.
export const K22_STEG_PS: Record<Steg, number> = { IF: 305, ID: 275, EX: 280, MEM: 305, WB: 250 };
