// Beregningene i forelesning 3 (instruksjoner, koding, dekoding og kjøring). Ren TypeScript uten avhengigheter, slik at logikken
// kan testes direkte (tests/tdt4160-forelesning-3.test.mjs). Kodingene følger RISC-V-standarden (RV32I), slik de står på referansekortet.
// Tallene i eksamensoppgavene brukes som testdata, med ett unntak: SUB. Se SUB_MERKNAD under.

export type Format = "R" | "I" | "S" | "B" | "U" | "J";

type Spec = { format: Format; opcode: number; funct3?: number; funct7?: number };

// Kodingene for hver instruksjon. Opcode er 7 bit, funct3 er 3 bit og funct7 er 7 bit.
export const SPEC: Record<string, Spec> = {
  add: { format: "R", opcode: 0b0110011, funct3: 0b000, funct7: 0b0000000 },
  sub: { format: "R", opcode: 0b0110011, funct3: 0b000, funct7: 0b0100000 },
  sll: { format: "R", opcode: 0b0110011, funct3: 0b001, funct7: 0b0000000 },
  slt: { format: "R", opcode: 0b0110011, funct3: 0b010, funct7: 0b0000000 },
  xor: { format: "R", opcode: 0b0110011, funct3: 0b100, funct7: 0b0000000 },
  srl: { format: "R", opcode: 0b0110011, funct3: 0b101, funct7: 0b0000000 },
  sra: { format: "R", opcode: 0b0110011, funct3: 0b101, funct7: 0b0100000 },
  or: { format: "R", opcode: 0b0110011, funct3: 0b110, funct7: 0b0000000 },
  and: { format: "R", opcode: 0b0110011, funct3: 0b111, funct7: 0b0000000 },
  addi: { format: "I", opcode: 0b0010011, funct3: 0b000 },
  slti: { format: "I", opcode: 0b0010011, funct3: 0b010 },
  xori: { format: "I", opcode: 0b0010011, funct3: 0b100 },
  ori: { format: "I", opcode: 0b0010011, funct3: 0b110 },
  andi: { format: "I", opcode: 0b0010011, funct3: 0b111 },
  lw: { format: "I", opcode: 0b0000011, funct3: 0b010 },
  lbu: { format: "I", opcode: 0b0000011, funct3: 0b100 },
  jalr: { format: "I", opcode: 0b1100111, funct3: 0b000 },
  sw: { format: "S", opcode: 0b0100011, funct3: 0b010 },
  sb: { format: "S", opcode: 0b0100011, funct3: 0b000 },
  beq: { format: "B", opcode: 0b1100011, funct3: 0b000 },
  bne: { format: "B", opcode: 0b1100011, funct3: 0b001 },
  lui: { format: "U", opcode: 0b0110111 },
  auipc: { format: "U", opcode: 0b0010111 },
  jal: { format: "J", opcode: 0b1101111 },
};

export const SUB_MERKNAD =
  "Offisiell RISC-V: sub har funct7 = 0100000, samme som sra. Tabellene i K25 og K26 oppgir 0110000. Den verdien er ikke i standarden. Følg tabellen i oppgaven på eksamen, og noter avviket.";

// Registernavn. x0–x31 er de fysiske navnene, og ABI-navnene brukes i kommentarer og i referansekortet.
const ABI: Record<string, number> = {
  zero: 0, ra: 1, sp: 2, gp: 3, tp: 4, t0: 5, t1: 6, t2: 7, fp: 8, s0: 8, s1: 9,
  a0: 10, a1: 11, a2: 12, a3: 13, a4: 14, a5: 15, a6: 16, a7: 17,
  s2: 18, s3: 19, s4: 20, s5: 21, s6: 22, s7: 23, s8: 24, s9: 25, s10: 26, s11: 27,
  t3: 28, t4: 29, t5: 30, t6: 31,
};

export function registernummer(navn: string): number {
  const t = navn.trim().toLowerCase();
  const x = /^x(\d{1,2})$/.exec(t);
  if (x) {
    const n = Number(x[1]);
    if (n <= 31) return n;
    throw new Error(`Registeret ${navn} finnes ikke. RISC-V har x0 til x31.`);
  }
  if (t in ABI) return ABI[t];
  throw new Error(`Ukjent register: ${navn}`);
}

// Leser et tall som desimal, heksadesimal (0x) eller binær (0b). Fortegn er tillatt.
export function leseTall(tekst: string): number {
  const t = tekst.trim().toLowerCase();
  const fortegn = t.startsWith("-") ? -1 : 1;
  const u = t.replace(/^[-+]/, "");
  let n: number;
  if (/^0x[0-9a-f]+$/.test(u)) n = parseInt(u.slice(2), 16);
  else if (/^0b[01]+$/.test(u)) n = parseInt(u.slice(2), 2);
  else if (/^\d+$/.test(u)) n = parseInt(u, 10);
  else throw new Error(`Ugyldig tall: ${tekst}`);
  return fortegn * n;
}

export type Instruksjon = {
  mnemonic: string;
  rd?: number;
  rs1?: number;
  rs2?: number;
  imm?: number;
};

// Leser en assemblylinje, for eksempel «addi x5, x20, -10» eller «lw x7, 8(x6)» eller «beq x1, x2, +8».
export function leseAssembly(linje: string): Instruksjon {
  const tekst = linje.trim().replace(/\s+/g, " ");
  if (!tekst) throw new Error("Skriv inn en instruksjon.");
  const [mnemonic, ...resten] = tekst.split(" ");
  const m = mnemonic.toLowerCase();
  const spec = SPEC[m];
  if (!spec) throw new Error(`Instruksjonen ${mnemonic} støttes ikke her.`);
  const deler = resten.join(" ").split(",").map(s => s.trim()).filter(s => s.length > 0);
  const minnereferanse = /^(.+)\((.+)\)$/;

  switch (spec.format) {
    case "R": {
      if (deler.length !== 3) throw new Error(`${m} skal ha tre registre, for eksempel ${m} x1, x2, x3.`);
      return { mnemonic: m, rd: registernummer(deler[0]), rs1: registernummer(deler[1]), rs2: registernummer(deler[2]) };
    }
    case "I": {
      if (m === "lw" || m === "lbu" || m === "jalr") {
        if (m === "jalr" && deler.length === 3) {
          return { mnemonic: m, rd: registernummer(deler[0]), rs1: registernummer(deler[1]), imm: leseTall(deler[2]) };
        }
        if (deler.length !== 2) throw new Error(`${m} skal ha formen ${m} rd, offset(rs1).`);
        const ref = minnereferanse.exec(deler[1]);
        if (!ref) throw new Error(`${m} skal ha formen ${m} rd, offset(rs1), for eksempel ${m} x7, 8(x6).`);
        return { mnemonic: m, rd: registernummer(deler[0]), rs1: registernummer(ref[2]), imm: leseTall(ref[1]) };
      }
      if (deler.length !== 3) throw new Error(`${m} skal ha formen ${m} rd, rs1, konstant.`);
      return { mnemonic: m, rd: registernummer(deler[0]), rs1: registernummer(deler[1]), imm: leseTall(deler[2]) };
    }
    case "S": {
      if (deler.length !== 2) throw new Error(`${m} skal ha formen ${m} rs2, offset(rs1), for eksempel ${m} x1, 1000(x2).`);
      const ref = minnereferanse.exec(deler[1]);
      if (!ref) throw new Error(`${m} skal ha formen ${m} rs2, offset(rs1).`);
      return { mnemonic: m, rs2: registernummer(deler[0]), rs1: registernummer(ref[2]), imm: leseTall(ref[1]) };
    }
    case "B": {
      if (deler.length !== 3) throw new Error(`${m} skal ha formen ${m} rs1, rs2, offset.`);
      return { mnemonic: m, rs1: registernummer(deler[0]), rs2: registernummer(deler[1]), imm: leseTall(deler[2]) };
    }
    case "U": {
      if (deler.length !== 2) throw new Error(`${m} skal ha formen ${m} rd, konstant.`);
      return { mnemonic: m, rd: registernummer(deler[0]), imm: leseTall(deler[1]) };
    }
    case "J": {
      if (deler.length !== 2) throw new Error(`${m} skal ha formen ${m} rd, offset.`);
      return { mnemonic: m, rd: registernummer(deler[0]), imm: leseTall(deler[1]) };
    }
  }
}

// Et felt i instruksjonen: navn, de bitene det tar opp (høy:lav) og verdien som binærtekst.
export type Felt = { navn: string; hoy: number; lav: number; verdi: string; farge: string };

// Farger for bitfeltene og rollene. Samme rolle har samme farge overalt. Kilden er lec3-farger.ts (Algdat-paletten).
// FELT_FARGE er pastellbakgrunnen til feltet. Tekst på bakgrunnen og kant hentes med brikkeStil.
export const FELT_FARGE: Record<string, string> = {
  opcode: "var(--f3-opcode-bg)",
  rd: "var(--f3-rd-bg)",
  funct3: "var(--f3-funct3-bg)",
  rs1: "var(--f3-rs1-bg)",
  rs2: "var(--f3-rs2-bg)",
  funct7: "var(--f3-funct7-bg)",
  imm: "var(--f3-imm-bg)",
};

export const PC_FARGE = "var(--f3-pc-bg)";
export const MINNE_FARGE = "var(--f3-minne-bg)";

const ROLLER = new Set(["rs1", "rs2", "rd", "imm", "opcode", "funct3", "funct7", "pc", "minne"]);

// Farge for kanter, piler og tekst direkte på siden. Følger lys og mørk modus (se lec3-farger.ts).
export function rolleFarge(rolle: string): string {
  return ROLLER.has(rolle) ? `var(--f3-${rolle}-side)` : "var(--muted)";
}

// Forklarer et tall som binær ved å dele det opp i to-potenser. Negative tall vises i 2’s komplement.
export function binaerForklaring(n: number, bredde: number): { forklaring: string; bin: string } {
  const maks = 2 ** bredde;
  const u = n < 0 ? maks + n : n;
  const bitene: number[] = [];
  for (let b = bredde - 1; b >= 0; b--) if (Math.floor(u / 2 ** b) % 2 === 1) bitene.push(2 ** b);
  const sum = bitene.length ? bitene.join(" + ") : "0";
  const bin = u.toString(2).padStart(bredde, "0");
  const forklaring = n < 0 ? `${maks} − ${-n} = ${u}, og ${u} = ${sum}` : `${n} = ${sum}`;
  return { forklaring, bin };
}

// Én bit av en forklaring. «rolle» bestemmer farge, og samme rolle har samme farge i hele forelesningen.
export type DelForklaring = { tekst: string; rolle?: "rd" | "rs1" | "rs2" | "imm" | "pc" | "minne" };

// Forklarer hva ett steg gjør, med mellomregninger. Verdiene er de som gjelder før steget kjøres.
export function forklarSteg(maskin: Maskin, linje: string): DelForklaring[] {
  const k = koding(linje);
  const i = k.instruksjon;
  const m2 = kjorEnSteg(maskin, linje);
  const r = (n?: number) => (n === undefined ? 0 : maskin.regs[n]);
  const x = (n?: number) => `x${n ?? 0}`;
  const imm = i.imm ?? 0;
  const neste = maskin.pc + 4;
  const t = (tekst: string): DelForklaring => ({ tekst });
  const v = (tekst: string, rolle: DelForklaring["rolle"]): DelForklaring => ({ tekst, rolle });
  const ALU: Record<string, string> = { add: "+", sub: "−", and: "&", or: "|", xor: "^", sll: "<<", srl: ">>>", sra: ">>", slt: "<", addi: "+", andi: "&", ori: "|", xori: "^", slti: "<" };
  const resultat = i.rd !== undefined && i.rd !== 0 ? m2.regs[i.rd] : undefined;
  const delresultat = resultat !== undefined ? [t(" = "), v(String(resultat), "rd")] : [t(" (x0 endres aldri)")];
  // Lagring av returadressen i jal og jalr. Skrives ikke når rd er x0.
  const lagre = (): DelForklaring[] => (i.rd && i.rd !== 0
    ? [v(x(i.rd), "rd"), t(" = PC + 4 = "), v(String(maskin.pc), "pc"), t(` + 4 = ${neste}`)]
    : []);

  switch (i.mnemonic) {
    case "add": case "sub": case "and": case "or": case "xor": case "sll": case "srl": case "sra": case "slt":
      return [v(x(i.rd), "rd"), t(" = "), v(x(i.rs1), "rs1"), t(` (${r(i.rs1)}) ${ALU[i.mnemonic]} `), v(x(i.rs2), "rs2"), t(` (${r(i.rs2)})`), ...delresultat];
    case "addi": case "andi": case "ori": case "xori": case "slti":
      return [v(x(i.rd), "rd"), t(" = "), v(x(i.rs1), "rs1"), t(` (${r(i.rs1)}) ${ALU[i.mnemonic]} `), v(String(imm), "imm"), ...delresultat];
    case "lw": case "lbu": {
      const adr = (r(i.rs1) + imm) >>> 0;
      return [t("Adresse = "), v(x(i.rs1), "rs1"), t(` (${r(i.rs1)}) + `), v(String(imm), "imm"), t(` = ${adr}`), t("   Les minne["), v(String(adr), "minne"), t("] → "), v(x(i.rd), "rd"), ...delresultat];
    }
    case "sw": case "sb": {
      const adr = (r(i.rs1) + imm) >>> 0;
      return [t("Adresse = "), v(x(i.rs1), "rs1"), t(` (${r(i.rs1)}) + `), v(String(imm), "imm"), t(` = ${adr}`), t("   Skriv "), v(x(i.rs2), "rs2"), t(` (${r(i.rs2)}) → minne[`), v(String(adr), "minne"), t("]")];
    }
    case "lui":
      return [v(x(i.rd), "rd"), t(" = "), v(String(imm), "imm"), t(" << 12"), ...delresultat];
    case "beq": case "bne": {
      const likt = r(i.rs1) === r(i.rs2);
      const hopper = i.mnemonic === "beq" ? likt : !likt;
      return [v(x(i.rs1), "rs1"), t(` (${r(i.rs1)}) og `), v(x(i.rs2), "rs2"), t(` (${r(i.rs2)}) er ${likt ? "like" : "ulike"}. `),
        ...(hopper ? [t("Hopp: PC = "), v("PC", "pc"), t(` (${maskin.pc}) + `), v(String(imm), "imm"), t(` = ${maskin.pc + imm}`)] : [t("Ikke hopp: PC = "), v("PC", "pc"), t(` (${maskin.pc}) + 4 = ${neste}`)])];
    }
    case "jal":
      return [...lagre(), t("   Hopp: PC = "), v("PC", "pc"), t(` (${maskin.pc}) + `), v(String(imm), "imm"), t(` = ${maskin.pc + imm}`)];
    case "jalr": {
      const mål = (r(i.rs1) + imm) & ~1;
      return [t("Hopp: PC = "), v(x(i.rs1), "rs1"), t(` (${r(i.rs1)}) + `), v(String(imm), "imm"), t(` = ${mål}`), ...lagre()];
    }
    default:
      return [t(`Ingen forklaring for ${i.mnemonic} her.`)];
  }
}

function bin(n: number, bredde: number): string {
  return (n & ((1 << bredde) - 1)).toString(2).padStart(bredde, "0");
}

function felt(navn: string, hoy: number, lav: number, verdi: number, farge: string): Felt {
  return { navn, hoy, lav, verdi: bin(verdi, hoy - lav + 1), farge };
}

// Bitfeltene for et format, i riktig rekkefølge fra bit 31 til bit 0.
export function feltene(instr: Instruksjon, spec: Spec): Felt[] {
  const rd = instr.rd ?? 0;
  const rs1 = instr.rs1 ?? 0;
  const rs2 = instr.rs2 ?? 0;
  const f3 = spec.funct3 ?? 0;
  const f7 = spec.funct7 ?? 0;
  const imm = instr.imm ?? 0;
  const op = felt("opcode", 6, 0, spec.opcode, FELT_FARGE.opcode);
  switch (spec.format) {
    case "R":
      return [felt("funct7", 31, 25, f7, FELT_FARGE.funct7), felt("rs2", 24, 20, rs2, FELT_FARGE.rs2), felt("rs1", 19, 15, rs1, FELT_FARGE.rs1),
        felt("funct3", 14, 12, f3, FELT_FARGE.funct3), felt("rd", 11, 7, rd, FELT_FARGE.rd), op];
    case "I":
      return [felt("imm", 31, 20, imm, FELT_FARGE.imm), felt("rs1", 19, 15, rs1, FELT_FARGE.rs1),
        felt("funct3", 14, 12, f3, FELT_FARGE.funct3), felt("rd", 11, 7, rd, FELT_FARGE.rd), op];
    case "S":
      return [felt("imm", 31, 25, imm >> 5, FELT_FARGE.imm), felt("rs2", 24, 20, rs2, FELT_FARGE.rs2), felt("rs1", 19, 15, rs1, FELT_FARGE.rs1),
        felt("funct3", 14, 12, f3, FELT_FARGE.funct3), felt("imm", 11, 7, imm & 0x1f, FELT_FARGE.imm), op];
    case "B": {
      const i = imm;
      return [felt("imm", 31, 31, i >> 12, FELT_FARGE.imm), felt("imm", 30, 25, i >> 5, FELT_FARGE.imm),
        felt("rs2", 24, 20, rs2, FELT_FARGE.rs2), felt("rs1", 19, 15, rs1, FELT_FARGE.rs1), felt("funct3", 14, 12, f3, FELT_FARGE.funct3),
        felt("imm", 11, 8, i >> 1, FELT_FARGE.imm), felt("imm", 7, 7, i >> 11, FELT_FARGE.imm), op];
    }
    case "U":
      return [felt("imm", 31, 12, imm, FELT_FARGE.imm), felt("rd", 11, 7, rd, FELT_FARGE.rd), op];
    case "J": {
      const i = imm;
      return [felt("imm", 31, 31, i >> 20, FELT_FARGE.imm), felt("imm", 30, 21, i >> 1, FELT_FARGE.imm),
        felt("imm", 20, 20, i >> 11, FELT_FARGE.imm), felt("imm", 19, 12, i >> 12, FELT_FARGE.imm), felt("rd", 11, 7, rd, FELT_FARGE.rd), op];
    }
  }
}

function kontroll(instr: Instruksjon, spec: Spec) {
  const imm = instr.imm ?? 0;
  if (spec.format === "I" && (imm < -2048 || imm > 2047)) throw new Error(`Konstanten ${imm} får ikke plass i 12 bit med fortegn (-2048 til 2047).`);
  if (spec.format === "S" && (imm < -2048 || imm > 2047)) throw new Error(`Offsetet ${imm} får ikke plass i 12 bit med fortegn (-2048 til 2047).`);
  if (spec.format === "B" && (imm < -4096 || imm > 4094 || imm % 2 !== 0)) throw new Error(`Hoppet ${imm} må være et partall mellom -4096 og 4094.`);
  if (spec.format === "J" && (imm < -(1 << 20) || imm > (1 << 20) - 2 || imm % 2 !== 0)) throw new Error(`Hoppet ${imm} må være et partall innenfor ±1 MiB.`);
  if (spec.format === "U" && (imm < 0 || imm > 0xfffff)) throw new Error(`Konstanten ${imm} må være et 20-bit tall (0 til 0xFFFFF) i ${instr.mnemonic}.`);
  for (const r of [instr.rd, instr.rs1, instr.rs2]) {
    if (r !== undefined && (r < 0 || r > 31)) throw new Error("Registeret må være mellom x0 og x31.");
  }
}

export type Koding = {
  instruksjon: Instruksjon;
  format: Format;
  felt: Felt[];
  ord: number;
  hex: string;
  bin: string;
};

// Koder en assemblylinje til et 32-bit ord, med bitfeltene som trengs for å vise kodingen.
export function koding(linje: string): Koding {
  const instr = leseAssembly(linje);
  const spec = SPEC[instr.mnemonic];
  kontroll(instr, spec);
  const f = feltene(instr, spec);
  let ord = 0;
  for (const x of f) {
    ord = ((ord << (x.hoy - x.lav + 1)) | parseInt(x.verdi, 2)) >>> 0;
  }
  ord = ord >>> 0;
  return { instruksjon: instr, format: spec.format, felt: f, ord, hex: "0x" + ord.toString(16).toUpperCase().padStart(8, "0"), bin: ord.toString(2).padStart(32, "0") };
}

function signert(v: number, bredde: number): number {
  const s = 1 << (bredde - 1);
  return (v & s) ? v - (1 << bredde) : v;
}

// Dekoder et 32-bit ord til assembly. Returnerer feltene og teksten. Ukjente kombinasjoner gir en feilmelding.
export function dekod(ordTekst: string): { asm: string; format: Format; mnemonic: string; felt: Felt[]; instruksjon: Instruksjon } {
  const t = ordTekst.trim().toLowerCase().replace(/_/g, "").replace(/\s/g, "");
  let ord: number;
  if (/^0x[0-9a-f]{1,8}$/.test(t)) ord = parseInt(t.slice(2), 16) >>> 0;
  else if (/^[01]{1,32}$/.test(t)) ord = parseInt(t, 2) >>> 0;
  else throw new Error("Skriv et 32-bit ord, for eksempel 0xFF6A0293 eller 0b...");
  const opcode = ord & 0x7f;
  const rd = (ord >>> 7) & 0x1f;
  const f3 = (ord >>> 12) & 0x7;
  const rs1 = (ord >>> 15) & 0x1f;
  const rs2 = (ord >>> 20) & 0x1f;
  const f7 = (ord >>> 25) & 0x7f;
  const immI = signert((ord >>> 20) & 0xfff, 12);
  const immS = signert((((ord >>> 25) & 0x7f) << 5) | ((ord >>> 7) & 0x1f), 12);
  const immB = signert((((ord >>> 31) & 1) << 12) | (((ord >>> 7) & 1) << 11) | (((ord >>> 25) & 0x3f) << 5) | (((ord >>> 8) & 0xf) << 1), 13);
  const immU = (ord >>> 12) & 0xfffff;
  const immJ = signert((((ord >>> 31) & 1) << 20) | (((ord >>> 12) & 0xff) << 12) | (((ord >>> 20) & 1) << 11) | (((ord >>> 21) & 0x3ff) << 1), 21);

  const funn = Object.entries(SPEC).find(([, s]) =>
    s.opcode === opcode && (s.funct3 === undefined || s.funct3 === f3) && (s.funct7 === undefined || s.format !== "R" || s.funct7 === f7));
  if (!funn) throw new Error(`Kombinasjonen opcode ${opcode.toString(2).padStart(7, "0")} og funct3 ${f3.toString(2).padStart(3, "0")} støttes ikke her.`);
  const [mnemonic, spec] = funn;
  const instr: Instruksjon = { mnemonic };
  let imm: number | undefined;
  switch (spec.format) {
    case "R": instr.rd = rd; instr.rs1 = rs1; instr.rs2 = rs2; break;
    case "I": instr.rd = rd; instr.rs1 = rs1; imm = immI; break;
    case "S": instr.rs1 = rs1; instr.rs2 = rs2; imm = immS; break;
    case "B": instr.rs1 = rs1; instr.rs2 = rs2; imm = immB; break;
    case "U": instr.rd = rd; imm = immU; break;
    case "J": instr.rd = rd; imm = immJ; break;
  }
  instr.imm = imm;
  const reg = (n: number) => `x${n}`;
  let asm: string;
  switch (spec.format) {
    case "R": asm = `${mnemonic} ${reg(rd)}, ${reg(rs1)}, ${reg(rs2)}`; break;
    case "I":
      asm = mnemonic === "lw" || mnemonic === "lbu"
        ? `${mnemonic} ${reg(rd)}, ${immI}(${reg(rs1)})`
        : `${mnemonic} ${reg(rd)}, ${reg(rs1)}, ${immI}`;
      break;
    case "S": asm = `${mnemonic} ${reg(rs2)}, ${immS}(${reg(rs1)})`; break;
    case "B": asm = `${mnemonic} ${reg(rs1)}, ${reg(rs2)}, ${immB >= 0 ? "+" : ""}${immB}`; break;
    case "U": asm = `${mnemonic} ${reg(rd)}, 0x${immU.toString(16).toUpperCase()}`; break;
    case "J": asm = `${mnemonic} ${reg(rd)}, ${immJ >= 0 ? "+" : ""}${immJ}`; break;
  }
  const felt = feltene(instr, spec);
  return { asm, format: spec.format, mnemonic, felt, instruksjon: instr };
}

// ---- Kjøring: en liten simulator for å følge en instruksjon om gangen. ----

export type Maskin = {
  pc: number;
  regs: number[]; // 32 verdier, 32-bit med fortegn
  minne: Record<number, number>; // byteadresse -> byte (0–255)
  sisteEndring?: { type: "reg" | "minne" | "pc"; nr: number | null; tekst: string };
};

export function nyMaskin(startPc = 0): Maskin {
  return { pc: startPc, regs: new Array(32).fill(0), minne: {} };
}

export function kjorEnSteg(maskin: Maskin, linje: string): Maskin {
  const k = koding(linje);
  const i = k.instruksjon;
  const m: Maskin = { pc: maskin.pc, regs: [...maskin.regs], minne: { ...maskin.minne } };
  const r = (n: number | undefined) => (n === undefined ? 0 : m.regs[n]);
  const sett = (n: number | undefined, v: number) => {
    if (n === undefined || n === 0) return;
    m.regs[n] = v | 0;
    m.sisteEndring = { type: "reg", nr: n, tekst: `x${n} = ${v | 0}` };
  };
  const neste = maskin.pc + 4;
  let pcNy = neste;
  switch (i.mnemonic) {
    case "add": sett(i.rd, r(i.rs1) + r(i.rs2)); break;
    case "sub": sett(i.rd, r(i.rs1) - r(i.rs2)); break;
    case "and": sett(i.rd, r(i.rs1) & r(i.rs2)); break;
    case "or": sett(i.rd, r(i.rs1) | r(i.rs2)); break;
    case "xor": sett(i.rd, r(i.rs1) ^ r(i.rs2)); break;
    case "sll": sett(i.rd, r(i.rs1) << (r(i.rs2) & 31)); break;
    case "srl": sett(i.rd, r(i.rs1) >>> (r(i.rs2) & 31)); break;
    case "sra": sett(i.rd, r(i.rs1) >> (r(i.rs2) & 31)); break;
    case "slt": sett(i.rd, r(i.rs1) < r(i.rs2) ? 1 : 0); break;
    case "addi": sett(i.rd, r(i.rs1) + (i.imm ?? 0)); break;
    case "andi": sett(i.rd, r(i.rs1) & (i.imm ?? 0)); break;
    case "ori": sett(i.rd, r(i.rs1) | (i.imm ?? 0)); break;
    case "xori": sett(i.rd, r(i.rs1) ^ (i.imm ?? 0)); break;
    case "slti": sett(i.rd, r(i.rs1) < (i.imm ?? 0) ? 1 : 0); break;
    case "lui": sett(i.rd, (i.imm ?? 0) << 12); break;
    case "auipc": sett(i.rd, maskin.pc + ((i.imm ?? 0) << 12)); break;
    case "lbu": {
      const adr = (r(i.rs1) + (i.imm ?? 0)) >>> 0;
      sett(i.rd, m.minne[adr] ?? 0);
      break;
    }
    case "lw": {
      const adr = (r(i.rs1) + (i.imm ?? 0)) >>> 0;
      let v = 0;
      for (let b = 3; b >= 0; b--) v = (v << 8) | (m.minne[adr + b] ?? 0);
      sett(i.rd, v);
      break;
    }
    case "sw": {
      const adr = (r(i.rs1) + (i.imm ?? 0)) >>> 0;
      const v = r(i.rs2);
      for (let b = 0; b < 4; b++) m.minne[adr + b] = (v >>> (8 * b)) & 0xff;
      m.sisteEndring = { type: "minne", nr: adr, tekst: `minne[${adr}..${adr + 3}] = ${v}` };
      break;
    }
    case "sb": {
      const adr = (r(i.rs1) + (i.imm ?? 0)) >>> 0;
      m.minne[adr] = r(i.rs2) & 0xff;
      m.sisteEndring = { type: "minne", nr: adr, tekst: `minne[${adr}] = ${r(i.rs2) & 0xff}` };
      break;
    }
    case "beq": if (r(i.rs1) === r(i.rs2)) pcNy = maskin.pc + (i.imm ?? 0); break;
    case "bne": if (r(i.rs1) !== r(i.rs2)) pcNy = maskin.pc + (i.imm ?? 0); break;
    case "jal": {
      sett(i.rd, neste);
      pcNy = maskin.pc + (i.imm ?? 0);
      break;
    }
    case "jalr": {
      const mål = (r(i.rs1) + (i.imm ?? 0)) & ~1;
      sett(i.rd, neste);
      pcNy = mål;
      break;
    }
    default:
      throw new Error(`Kjøring av ${i.mnemonic} er ikke med i denne simulatoren.`);
  }
  m.pc = pcNy >>> 0;
  if (m.pc !== neste) m.sisteEndring = { type: "pc", nr: null, tekst: `PC = ${m.pc}` };
  return m;
}

// Henter instruksjonen som ligger på en byteadresse i et program der hver linje er en 32-bit instruksjon.
export function linjeForPc(program: string[], pc: number): string | undefined {
  if (pc % 4 !== 0 || pc < 0) return undefined;
  return program[pc / 4];
}

type Del = { tekst: string; rolle?: string };

// Delene av en assembly-linje med rollen for hver del. Brukes av KodeLinje og av figurene.
export function kodeDeler(linje: string): Del[] {
  const i = koding(linje).instruksjon;
  const m = i.mnemonic;
  const f = SPEC[m].format;
  const x = (n?: number) => `x${n ?? 0}`;
  const deler: Del[] = [{ tekst: m, rolle: "opcode" }];
  const legg = (tekst: string, rolle?: string) => deler.push({ tekst, rolle });
  if (f === "R") {
    legg(" "); legg(x(i.rd), "rd"); legg(", "); legg(x(i.rs1), "rs1"); legg(", "); legg(x(i.rs2), "rs2");
  } else if (m === "lw" || m === "lbu" || m === "jalr") {
    legg(" "); legg(x(i.rd), "rd"); legg(", "); legg(String(i.imm ?? 0), "imm"); legg("("); legg(x(i.rs1), "rs1"); legg(")");
  } else if (f === "I") {
    legg(" "); legg(x(i.rd), "rd"); legg(", "); legg(x(i.rs1), "rs1"); legg(", "); legg(String(i.imm ?? 0), "imm");
  } else if (f === "S") {
    legg(" "); legg(x(i.rs2), "rs2"); legg(", "); legg(String(i.imm ?? 0), "imm"); legg("("); legg(x(i.rs1), "rs1"); legg(")");
  } else if (f === "B") {
    legg(" "); legg(x(i.rs1), "rs1"); legg(", "); legg(x(i.rs2), "rs2"); legg(", "); legg(String(i.imm ?? 0), "imm");
  } else {
    legg(" "); legg(x(i.rd), "rd"); legg(", "); legg(String(i.imm ?? 0), "imm");
  }
  return deler;
}
