// Datastien til enkeltsykelprosessoren i forelesning 4. Modellen følger figur 4.21 i læreboken (RISC-V-utgaven) og lysarkene 25 og 36–38.
// Prosessoren støtter add, sub, and, or (R-format), lw (I-format), sw (S-format) og beq (B-format).
// Ren TypeScript uten importer, slik at logikken kan testes direkte (tests/tdt4160-forelesning-4.test.mjs).
// Registerverdier og minneord er 32-bit usignerte tall. Minneadresser må være delelige med 4.

export type Gruppe = "R" | "lw" | "sw" | "beq";
export type Signal = 0 | 1 | "X";
export type AluOp = "00" | "01" | "10";
export type AluKode = "0000" | "0001" | "0010" | "0110";

export type Kontrollord = {
  Branch: Signal;
  MemRead: Signal;
  MemtoReg: Signal;
  ALUOp: AluOp;
  MemWrite: Signal;
  ALUSrc: Signal;
  RegWrite: Signal;
};

// Opcode for hver gruppe. Opcode er bit 6–0 i alle instruksjonsformatene.
export const OPCODE_FOR_GRUPPE: Record<Gruppe, number> = {
  R: 0b0110011,
  lw: 0b0000011,
  sw: 0b0100011,
  beq: 0b1100011,
};

// Figur 4.22 i læreboken. Kontrollsignalene settes bare ut fra opcode. «X» betyr at verdien ikke brukes.
export const KONTROLLORD: Record<Gruppe, Kontrollord> = {
  R: { Branch: 0, MemRead: 0, MemtoReg: 0, ALUOp: "10", MemWrite: 0, ALUSrc: 0, RegWrite: 1 },
  lw: { Branch: 0, MemRead: 1, MemtoReg: 1, ALUOp: "00", MemWrite: 0, ALUSrc: 1, RegWrite: 1 },
  sw: { Branch: 0, MemRead: 0, MemtoReg: "X", ALUOp: "00", MemWrite: 1, ALUSrc: 1, RegWrite: 0 },
  beq: { Branch: 1, MemRead: 0, MemtoReg: "X", ALUOp: "01", MemWrite: 0, ALUSrc: 0, RegWrite: 0 },
};

export function grupperFraOpcode(opcode: number): Gruppe | undefined {
  return (Object.keys(OPCODE_FOR_GRUPPE) as Gruppe[]).find(g => OPCODE_FOR_GRUPPE[g] === opcode);
}

// «ALU control»: ALUOp og funct-feltene gir kontrollsignalene til ALUen (læreboken).
// Ved ALUOp 00 (lw og sw) er ALUen en adderer, og ved ALUOp 01 (beq) er den en subtraherer. Ved 10 avgjør funct7 og funct3.
export const SUB_FUNCT7 = 0b0100000;
export function aluKontroll(aluOp: AluOp, funct7: number, funct3: number): { kode: AluKode; operasjon: "AND" | "OR" | "add" | "subtract" } {
  if (aluOp === "00") return { kode: "0010", operasjon: "add" };
  if (aluOp === "01") return { kode: "0110", operasjon: "subtract" };
  if (funct3 === 0b111 && funct7 === 0) return { kode: "0000", operasjon: "AND" };
  if (funct3 === 0b110 && funct7 === 0) return { kode: "0001", operasjon: "OR" };
  if (funct3 === 0b000 && funct7 === 0) return { kode: "0010", operasjon: "add" };
  if (funct3 === 0b000 && funct7 === SUB_FUNCT7) return { kode: "0110", operasjon: "subtract" };
  throw new Error(`Ingen ALU-operasjon for funct7=${funct7.toString(2)} og funct3=${funct3.toString(2)}`);
}

export type Instruksjonsnavn = "add" | "sub" | "and" | "or" | "lw" | "sw" | "beq";

export function navnFor(gruppe: Gruppe, funct3: number, funct7: number): Instruksjonsnavn {
  if (gruppe === "lw" || gruppe === "sw" || gruppe === "beq") return gruppe;
  const op = aluKontroll("10", funct7, funct3);
  const navn = { AND: "and", OR: "or", add: "add", subtract: "sub" } as const;
  return navn[op.operasjon];
}

// Feltene i et 32-bit instruksjonsord.
export function feltene(ord: number) {
  return {
    opcode: ord & 0x7f,
    rd: (ord >>> 7) & 0x1f,
    funct3: (ord >>> 12) & 0x7,
    rs1: (ord >>> 15) & 0x1f,
    rs2: (ord >>> 20) & 0x1f,
    funct7: (ord >>> 25) & 0x7f,
  };
}

// Immediate-generatoren («Imm Gen»): henter konstanten ut av instruksjonen og utvider fortegnet.
export function immediate(ord: number, gruppe: Gruppe): number {
  switch (gruppe) {
    case "R":
      return 0;
    case "lw":
      return ord >> 20;
    case "sw":
      return ((ord >> 25) << 5) | ((ord >>> 7) & 0x1f);
    case "beq":
      return ((ord >> 31) << 12) | (((ord >>> 7) & 1) << 11) | (((ord >>> 25) & 0x3f) << 5) | (((ord >>> 8) & 0xf) << 1);
  }
}

export type Tilstand = {
  pc: number;
  reg: number[];
  minne: Record<number, number>;
};

export function nyTilstand(pc: number, registre: Record<number, number>, minne: Record<number, number> = {}): Tilstand {
  const reg = Array.from({ length: 32 }, () => 0);
  for (const [nr, verdi] of Object.entries(registre)) reg[Number(nr)] = verdi >>> 0;
  reg[0] = 0;
  return { pc: pc >>> 0, reg, minne: { ...minne } };
}

export type Spor = {
  ord: number;
  gruppe: Gruppe;
  navn: Instruksjonsnavn;
  felt: ReturnType<typeof feltene>;
  kontroll: Kontrollord;
  aluKontroll: { kode: AluKode; operasjon: "AND" | "OR" | "add" | "subtract" };
  imm: number;
  pc: number;
  pcPluss4: number;
  rs1Verdi: number;
  rs2Verdi: number;
  aluB: number;          // utgangen fra ALUSrc-multiplekseren
  aluResultat: number;
  zero: boolean;
  branchMaal: number;    // PC + immediate, fra den nederste adderen
  pcKilde: 0 | 1;        // PCSrc = Branch og Zero
  nestePc: number;
  minneAdresse?: number;
  minneLest?: number;    // verdien som kommer ut av dataminnet (lw)
  minneSkrevet?: { adresse: number; verdi: number }; // sw
  skriveData: number;    // utgangen fra MemtoReg-multiplekseren
  registerSkrevet?: { nr: number; fra: number; til: number };
  tilstandEtter: Tilstand;
};

// Kjører én instruksjon gjennom datastien, steg for steg, og returnerer alle verdiene som er på ledningene.
export function kjor(ord: number, t: Tilstand): Spor {
  const f = feltene(ord);
  const gruppe = grupperFraOpcode(f.opcode);
  if (!gruppe) throw new Error(`Ukjent opcode ${f.opcode.toString(2).padStart(7, "0")}. Prosessoren støtter bare lw, sw, add, sub, and, or og beq.`);
  if (gruppe === "R" && navnFor("R", f.funct3, f.funct7) === undefined) throw new Error("Ukjent R-type");

  const kontroll = KONTROLLORD[gruppe];
  const ak = aluKontroll(kontroll.ALUOp, f.funct7, f.funct3);
  const imm = immediate(ord, gruppe);
  const navn = navnFor(gruppe, f.funct3, f.funct7);

  const rs1Verdi = t.reg[f.rs1];
  const rs2Verdi = t.reg[f.rs2];
  const aluB = kontroll.ALUSrc === 1 ? imm >>> 0 : rs2Verdi;

  let aluResultat: number;
  switch (ak.operasjon) {
    case "add": aluResultat = (rs1Verdi + aluB) >>> 0; break;
    case "subtract": aluResultat = (rs1Verdi - aluB) >>> 0; break;
    case "AND": aluResultat = (rs1Verdi & aluB) >>> 0; break;
    case "OR": aluResultat = (rs1Verdi | aluB) >>> 0; break;
  }
  const zero = aluResultat === 0;

  const pcPluss4 = (t.pc + 4) >>> 0;
  const branchMaal = (t.pc + imm) >>> 0;
  const pcKilde: 0 | 1 = kontroll.Branch === 1 && zero ? 1 : 0;
  const nestePc = pcKilde === 1 ? branchMaal : pcPluss4;

  const spor: Spor = {
    ord: ord >>> 0,
    gruppe,
    navn,
    felt: f,
    kontroll,
    aluKontroll: ak,
    imm,
    pc: t.pc,
    pcPluss4,
    rs1Verdi,
    rs2Verdi,
    aluB,
    aluResultat,
    zero,
    branchMaal,
    pcKilde,
    nestePc,
    skriveData: aluResultat,
    tilstandEtter: { pc: nestePc, reg: [...t.reg], minne: { ...t.minne } },
  };

  if (kontroll.MemRead === 1 || kontroll.MemWrite === 1) {
    if (aluResultat % 4 !== 0) throw new Error(`Adressen ${aluResultat} må være delelig med 4`);
    spor.minneAdresse = aluResultat;
  }
  if (kontroll.MemRead === 1) {
    spor.minneLest = t.minne[aluResultat] ?? 0;
  }
  if (kontroll.MemWrite === 1) {
    spor.minneSkrevet = { adresse: aluResultat, verdi: rs2Verdi };
    spor.tilstandEtter.minne[aluResultat] = rs2Verdi;
  }
  // MemtoReg velger mellom ALU-resultatet og dataminnet. Ved «X» brukes ALU-resultatet, men det skrives ingenting.
  spor.skriveData = kontroll.MemtoReg === 1 ? (spor.minneLest ?? 0) : aluResultat;

  if (kontroll.RegWrite === 1 && f.rd !== 0) {
    const fra = t.reg[f.rd];
    spor.registerSkrevet = { nr: f.rd, fra, til: spor.skriveData };
    spor.tilstandEtter.reg[f.rd] = spor.skriveData;
  }
  return spor;
}

// Stegene i datastien for én instruksjon. Den samme rekkefølgen brukes i simuleringen og i forklaringene.
export const STEG = ["hent", "kontroll", "les", "alu", "minne", "skriv", "pc"] as const;
export type Steg = (typeof STEG)[number];

export const STEG_TITTEL: Record<Steg, string> = {
  hent: "Hent instruksjonen",
  kontroll: "Kontrollenheten setter signalene",
  les: "Les registrene",
  alu: "ALUen regner ut",
  minne: "Dataminnet",
  skriv: "Skriv til registerfila",
  pc: "Velg neste PC",
};

// Eksemplene viser utførelsen av tre instruksjoner. Registerverdiene og minneordene er startverdier for eksemplene.
export type Eksempel = {
  asm: string;
  ord: number;
  pc: number;
  registre: Record<number, number>;
  minne: Record<number, number>;
  // Navnet på registeret som skrives, og fra hvilken forklaring, vises i forklaringsteksten.
  kommentar: string;
  // Kort etikett for knappen, brukes når to eksempler har samme instruksjon.
  etikett?: string;
};

const MINNE_EKSEMPEL = { 1024: 15, 1028: 16, 1032: 17 };

export const EKSEMPLER: Eksempel[] = [
  { asm: "add x3, x1, x2", ord: 0x002081b3, pc: 0, registre: { 1: 10, 2: 20, 3: 12 }, minne: {}, kommentar: "x3 har verdien 12 før instruksjonen." },
  { asm: "sub x3, x1, x2", ord: 0x402081b3, pc: 0, registre: { 1: 10, 2: 20, 3: 12 }, minne: {}, kommentar: "Subtraksjon bruker funct7 = 0100000." },
  { asm: "and x3, x1, x2", ord: 0x0020f1b3, pc: 0, registre: { 1: 10, 2: 20, 3: 12 }, minne: {}, kommentar: "Bitvis AND. 01010 og 10100 gir 00000." },
  { asm: "or x3, x1, x2", ord: 0x0020e1b3, pc: 0, registre: { 1: 10, 2: 20, 3: 12 }, minne: {}, kommentar: "Bitvis OR. 01010 og 10100 gir 11110." },
  { asm: "lw x5, 8(x4)", ord: 0x00822283, pc: 0, registre: { 4: 1024, 5: 20 }, minne: { ...MINNE_EKSEMPEL }, kommentar: "Adressen er x4 + 8 = 1032." },
  { asm: "sw x10, -4(x1)", ord: 0xfea0ae23, pc: 0, registre: { 1: 1032, 10: 2 }, minne: { ...MINNE_EKSEMPEL }, kommentar: "Adressen er x1 − 4 = 1028." },
  { asm: "beq x1, x2, 8", ord: 0x00208463, pc: 16, registre: { 1: 2, 2: 2 }, minne: {}, kommentar: "x1 er lik x2, så hoppet tas.", etikett: "tatt" },
  { asm: "beq x1, x2, 8", ord: 0x00208463, pc: 16, registre: { 1: 15, 2: 2 }, minne: {}, kommentar: "x1 er ulik x2, så hoppet tas ikke.", etikett: "ikke tatt" },
];
