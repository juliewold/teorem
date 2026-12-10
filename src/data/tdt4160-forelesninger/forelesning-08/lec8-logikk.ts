// Forelesning 8: samlebåndsmodell med datafarer, kontrollfarer og prediksjon.
//
// Modellen bygger videre på forelesning 7. Programmet kjøres først i programrekkefølge, slik at vi
// vet hvilke instruksjoner som faktisk utføres og hva riktig verdi er. Samlebåndet tidfester så
// instruksjonene sykel for sykel. Hver operand regnes ut fra verdien samlebåndet faktisk leser, og
// en feil verdi markeres. Det gjør at modellen viser feil svar når farene ikke håndteres.
//
// Klokkesykler er 1-baserte. Alle stegene er 1 sykkel, og ingen steg er delt mellom to instruksjoner.

export type Op = "add" | "sub" | "and" | "or" | "addi" | "andi" | "lw" | "sw" | "beq" | "bne" | "ble";
export type Statisk = {
  adresse: string;
  op: Op;
  tekst: string;
  rd?: number;
  rs1?: number;
  rs2?: number;
  imm?: number;
  mål?: string;
};

export type Start = { regs?: Record<number, number>; mem?: Record<number, number> };

// En instruksjon i det dynamiske programmet: rekkefølgen den faktisk utføres i.
export type Dyn = Statisk & {
  k: number;
  v1: number;
  v2: number;
  res: number | null;
  adr: number | null;
  tatt: boolean | null;
};

export type Spor = { dyn: Dyn[]; start: Start };

const BRUKER_RS2 = new Set<Op>(["add", "sub", "and", "or", "sw", "beq", "bne", "ble"]);
const SKRIVER_REG = new Set<Op>(["add", "sub", "and", "or", "addi", "andi", "lw"]);
const GREN = new Set<Op>(["beq", "bne", "ble"]);

export function kilder(d: Statisk): number[] {
  const ut: number[] = [];
  if (d.rs1 !== undefined && d.rs1 !== 0) ut.push(d.rs1);
  if (d.rs2 !== undefined && d.rs2 !== 0 && BRUKER_RS2.has(d.op)) ut.push(d.rs2);
  return ut;
}

export function skriverRegister(d: Statisk): boolean {
  return SKRIVER_REG.has(d.op) && d.rd !== undefined && d.rd !== 0;
}

export function erGren(d: Statisk): boolean {
  return GREN.has(d.op);
}

// Kjører programmet i programrekkefølge og gir den korrekte utføringen.
export function kjør(prog: Statisk[], start: Start, maks = 500): Spor {
  const regs: number[] = Array(32).fill(0);
  for (const [r, v] of Object.entries(start.regs ?? {})) regs[Number(r)] = v;
  const mem: Record<number, number> = { ...(start.mem ?? {}) };
  const indeks = new Map(prog.map((p, i) => [p.adresse, i]));
  const dyn: Dyn[] = [];
  let pc = 0;
  while (pc < prog.length && dyn.length < maks) {
    const p = prog[pc];
    const v1 = p.rs1 !== undefined ? regs[p.rs1] : 0;
    const v2 = p.rs2 !== undefined ? regs[p.rs2] : 0;
    let res: number | null = null;
    let adr: number | null = null;
    let tatt: boolean | null = null;
    let neste = pc + 1;
    switch (p.op) {
      case "add": res = v1 + v2; break;
      case "sub": res = v1 - v2; break;
      case "and": res = v1 & v2; break;
      case "or": res = v1 | v2; break;
      case "addi": res = v1 + (p.imm ?? 0); break;
      case "andi": res = v1 & (p.imm ?? 0); break;
      case "lw": adr = v1 + (p.imm ?? 0); res = mem[adr] ?? 0; break;
      case "sw": adr = v1 + (p.imm ?? 0); mem[adr] = v2; break;
      case "beq": tatt = v1 === v2; break;
      case "bne": tatt = v1 !== v2; break;
      case "ble": tatt = v1 <= v2; break;
    }
    if (skriverRegister(p) && res !== null) regs[p.rd as number] = res;
    if (tatt) {
      const mål = indeks.get(p.mål ?? "");
      if (mål === undefined) throw new Error(`ukjent mål ${p.mål}`);
      neste = mål;
    }
    dyn.push({ ...p, k: dyn.length, v1, v2, res, adr, tatt });
    pc = neste;
  }
  return { dyn, start };
}

// Gir spor for en sekvens der hver gren har et gitt utfall. Programmet gjentas fra starten når det er ferdig,
// slik at en løkke kan vises med ønsket utfall. Målet må være en adresse i programmet, ellers går grenen videre.
export function sporFraUtfall(prog: Statisk[], utfall: boolean[]): Spor {
  const dyn: Dyn[] = [];
  let i = 0;
  let u = 0;
  let steg = 0;
  while (u < utfall.length && steg < 10000) {
    steg++;
    if (i >= prog.length) i = 0;
    const p = prog[i];
    if (erGren(p)) {
      const tatt = utfall[u++];
      dyn.push({ ...p, k: dyn.length, v1: 0, v2: 0, res: null, adr: null, tatt });
      const mål = prog.findIndex(x => x.adresse === p.mål);
      i = tatt && mål >= 0 ? mål : i + 1;
    } else {
      dyn.push({ ...p, k: dyn.length, v1: 0, v2: 0, res: null, adr: null, tatt: null });
      i += 1;
    }
  }
  return { dyn, start: {} };
}

export type Modus = "ingen" | "stans" | "videresending";
export type Prediksjon = "ikke-tatt" | "1-bit" | "2-bit";
export type Valg = {
  modus: Modus;
  // Når registrene leses: i ID (standard i F8) eller i EX (slik 22K-oppgaven er formulert).
  lesing?: "ID" | "EX";
  prediksjon?: Prediksjon;
  // Startverdi for 2-bit-prediktoren: 0 og 1 forutsier ikke tatt, 2 og 3 forutsier tatt.
  start2bit?: 0 | 1 | 2 | 3;
};

export type Kilde = {
  reg: number;
  fra: "register" | "EX/MEM" | "MEM/WB" | "ingen skriving";
  fraK: number | null;
  verdi: number;
  forventet: number;
  feil: boolean;
};

export type Steg = "I" | "D" | "S" | "E" | "M" | "W" | "F";
export type Celle = { c: number; s: Steg };

export type Rad = {
  navn: string;
  tekst: string;
  k: number | null;
  feilVei: boolean;
  trinn: { IF: number; ID: number; EX: number; MEM: number; WB: number } | null;
  celler: Celle[];
  stall: number;
  kilder: Kilde[];
};

export type Prediksjonshendelse = {
  k: number;
  adresse: string;
  predikert: boolean;
  faktisk: boolean;
  riktig: boolean;
  tilstandFor: number;
  tilstandEtter: number;
};

export type Resultat = {
  rader: Rad[];
  sykler: number;
  cpi: number;
  n: number;
  stallSum: number;
  flush: number;
  forventetSluttverdi: Record<number, number>;
  endeligeVerdier: Record<number, number>;
  prediksjoner: Prediksjonshendelse[];
  // Per instruksjon: første og siste sykel for hvert steg (for detaljer i UI).
  trinn: Array<{ IF: number; ID: number; EX: number; MEM: number; WB: number }>;
  feilKilder: number;
  flushSykler: number[];
};

function predikerer(p: Prediksjon, tilst: Map<string, number>, adr: string, start: number): boolean {
  if (p === "ikke-tatt") return false;
  const s = tilst.get(adr) ?? (p === "1-bit" ? 0 : start);
  return p === "1-bit" ? s === 1 : s >= 2;
}

function oppdaterTilstand(p: Prediksjon, s: number, tatt: boolean): number {
  if (p === "1-bit") return tatt ? 1 : 0;
  return tatt ? Math.min(3, s + 1) : Math.max(0, s - 1);
}

// Siste instruksjon før k som skriver til register r, eller -1.
function sisteSkriver(dyn: Dyn[], k: number, r: number): number {
  for (let j = k - 1; j >= 0; j--) {
    if (skriverRegister(dyn[j]) && dyn[j].rd === r) return j;
  }
  return -1;
}

export function simuler(spor: Spor, valg: Valg): Resultat {
  const { dyn, start } = spor;
  const n = dyn.length;
  const lesing = valg.lesing ?? "ID";
  const modus = valg.modus;
  const pred = valg.prediksjon ?? "ikke-tatt";
  const startTilst = valg.start2bit ?? 0;

  const IF: number[] = [];
  const ID: number[] = [];
  const EX: number[] = [];
  const MEM: number[] = [];
  const WB: number[] = [];
  const stall: number[] = [];
  const kilderUt: Kilde[][] = [];
  const beregnet: number[] = [];
  const flushEtter = new Set<number>();
  const tilst = new Map<string, number>();
  const prediksjoner: Prediksjonshendelse[] = [];
  const regVerdi = (c: number): number => (c === 0 ? 0 : start.regs?.[c] ?? 0);

  // Registerverdien som samlebåndet får når den leser register r ved sykel t.
  // Den siste skrivingen før t teller, også om den ikke er den nyeste i programmet.
  function lestVerdi(k: number, r: number, t: number): { verdi: number; fra: number | null } {
    let beste: number | null = null;
    for (let j = 0; j < k; j++) {
      if (skriverRegister(dyn[j]) && dyn[j].rd === r && WB[j] <= t) beste = j;
    }
    return beste === null ? { verdi: regVerdi(r), fra: null } : { verdi: beregnet[beste], fra: beste };
  }

  for (let k = 0; k < n; k++) {
    const d = dyn[k];
    let ifK = k === 0 ? 1 : Math.max(IF[k - 1] + 1, ID[k - 1]);
    if (k > 0 && flushEtter.has(k - 1)) ifK = EX[k - 1] + 1;
    IF[k] = ifK;
    const idK = Math.max(ifK + 1, k > 0 ? EX[k - 1] : 0);
    ID[k] = idK;
    const basisEX = Math.max(idK + 1, k > 0 ? EX[k - 1] + 1 : 0);
    let exK = basisEX;

    // Avhengigheter som krever at samlebåndet venter, og kilden til verdien.
    const kildeListe: Kilde[] = [];
    for (const r of kilder(d)) {
      const j = sisteSkriver(dyn, k, r);
      if (modus === "videresending") {
        if (j >= 0 && dyn[j].op === "lw") exK = Math.max(exK, MEM[j] + 1);
      } else if (modus === "stans") {
        if (j >= 0) exK = Math.max(exK, lesing === "ID" ? WB[j] + 1 : WB[j]);
      }
    }
    EX[k] = exK;
    stall[k] = exK - basisEX;

    // Verdiene som operandene faktisk får.
    const lesT = modus === "ingen" ? idK : lesing === "ID" ? exK - 1 : exK;
    for (const r of kilder(d)) {
      const j = sisteSkriver(dyn, k, r);
      const forventet = j < 0 ? regVerdi(r) : dyn[j].res ?? 0;
      let verdi: number;
      let fra: Kilde["fra"];
      let fraK: number | null = null;
      if (modus === "videresending" && j >= 0) {
        if (WB[j] <= exK - 1) {
          fra = "register";
          verdi = lestVerdi(k, r, exK - 1).verdi;
        } else if (MEM[j] === exK && dyn[j].op !== "lw") {
          fra = "EX/MEM";
          fraK = j;
          verdi = beregnet[j];
        } else {
          fra = "MEM/WB";
          fraK = j;
          verdi = beregnet[j];
        }
      } else if (j < 0) {
        fra = "ingen skriving";
        verdi = regVerdi(r);
      } else {
        const l = lestVerdi(k, r, lesT);
        fra = "register";
        verdi = l.verdi;
        fraK = l.fra;
      }
      kildeListe.push({ reg: r, fra, fraK, verdi, forventet, feil: verdi !== forventet });
    }
    kilderUt[k] = kildeListe;

    // Beregn resultatet fra operandene som faktisk ble lest.
    const v1 = d.rs1 !== undefined ? (kildeListe.find(x => x.reg === d.rs1)?.verdi ?? regVerdi(d.rs1)) : 0;
    const v2 = d.rs2 !== undefined && BRUKER_RS2.has(d.op) ? (kildeListe.find(x => x.reg === d.rs2)?.verdi ?? regVerdi(d.rs2)) : 0;
    let res: number | null;
    switch (d.op) {
      case "add": res = v1 + v2; break;
      case "sub": res = v1 - v2; break;
      case "and": res = v1 & v2; break;
      case "or": res = v1 | v2; break;
      case "addi": res = v1 + (d.imm ?? 0); break;
      case "andi": res = v1 & (d.imm ?? 0); break;
      case "lw": res = d.res; break;
      default: res = null;
    }
    beregnet[k] = res ?? 0;

    MEM[k] = Math.max(exK + 1, k > 0 ? MEM[k - 1] + 1 : 0);
    WB[k] = Math.max(MEM[k] + 1, k > 0 ? WB[k - 1] + 1 : 0);

    // Grener: utfallet er kjent i EX. Feil prediksjon gir flush av de to instruksjonene etter grenen.
    if (erGren(d)) {
      const tatt = !!d.tatt;
      const s0 = tilst.get(d.adresse) ?? (pred === "1-bit" ? 0 : startTilst);
      const predikert = predikerer(pred, tilst, d.adresse, startTilst);
      const riktig = predikert === tatt;
      if (pred !== "ikke-tatt") tilst.set(d.adresse, oppdaterTilstand(pred, s0, tatt));
      if (!riktig) flushEtter.add(k);
      prediksjoner.push({
        k,
        adresse: d.adresse,
        predikert,
        faktisk: tatt,
        riktig,
        tilstandFor: s0,
        tilstandEtter: pred === "ikke-tatt" ? s0 : tilst.get(d.adresse) ?? s0,
      });
    }
  }

  // Radene for diagrammet.
  const rader: Rad[] = [];
  const flushSykler: number[] = [];
  for (let k = 0; k < n; k++) {
    const celler: Celle[] = [];
    // Første sykel i IF er henting (I). Ventende sykler i IF og ID er stans (S), slik eksamenstabellene viser boble.
    for (let c = IF[k]; c < ID[k]; c++) celler.push({ c, s: c === IF[k] ? "I" : "S" });
    celler.push({ c: ID[k], s: "D" });
    for (let c = ID[k] + 1; c < EX[k]; c++) celler.push({ c, s: "S" });
    celler.push({ c: EX[k], s: "E" }, { c: MEM[k], s: "M" }, { c: WB[k], s: "W" });
    rader.push({
      navn: `I${k + 1}`,
      tekst: dyn[k].tekst,
      k,
      feilVei: false,
      trinn: { IF: IF[k], ID: ID[k], EX: EX[k], MEM: MEM[k], WB: WB[k] },
      celler,
      stall: stall[k],
      kilder: kilderUt[k],
    });
    if (flushEtter.has(k)) {
      const c0 = EX[k];
      const w1: Celle[] = [];
      for (let c = ID[k]; c < c0; c++) w1.push({ c, s: "I" });
      w1.push({ c: c0, s: "F" });
      rader.push({ navn: `Feil vei ${k + 1}a`, tekst: "neste instruksjon (ikke utført)", k: null, feilVei: true, trinn: null, celler: w1, stall: 0, kilder: [] });
      rader.push({ navn: `Feil vei ${k + 1}b`, tekst: "neste instruksjon (ikke utført)", k: null, feilVei: true, trinn: null, celler: [{ c: c0, s: "F" }], stall: 0, kilder: [] });
      flushSykler.push(c0);
    }
  }

  const sykler = n === 0 ? 0 : Math.max(...WB);
  const forventet: Record<number, number> = {};
  for (let k = 0; k < n; k++) {
    if (skriverRegister(dyn[k]) && dyn[k].rd !== undefined) forventet[dyn[k].rd as number] = dyn[k].res ?? 0;
  }
  return {
    rader,
    sykler,
    cpi: n === 0 ? 0 : sykler / n,
    n,
    stallSum: stall.reduce((a, b) => a + b, 0),
    flush: flushSykler.length * 2,
    forventetSluttverdi: forventet,
    endeligeVerdier: sluttverdier(dyn, WB, beregnet, start),
    prediksjoner,
    trinn: rader.filter(r => r.k !== null).map(r => r.trinn!),
    feilKilder: kilderUt.flat().filter(x => x.feil).length,
    flushSykler,
  };
}

// Registerverdiene etter siste skriving, i rekkefølgen WB-sykler.
function sluttverdier(dyn: Dyn[], WB: number[], beregnet: number[], start: Start): Record<number, number> {
  const ut: Record<number, number> = { ...(start.regs ?? {}) };
  const order = dyn.map((_, k) => k).filter(k => skriverRegister(dyn[k])).sort((a, b) => WB[a] - WB[b]);
  for (const k of order) ut[dyn[k].rd as number] = beregnet[k];
  return ut;
}

// Hvilken instruksjon som står i hvert steg i en sykel, for å fylle ut datastien.
export type Stadium = "IF" | "ID" | "EX" | "MEM" | "WB";
export function stadiumVed(r: Resultat, c: number): Partial<Record<Stadium, { k: number; status: "normal" | "stall" | "flush" }>> {
  const ut: Partial<Record<Stadium, { k: number; status: "normal" | "stall" | "flush" }>> = {};
  for (const rad of r.rader) {
    for (const cel of rad.celler) {
      if (cel.c !== c) continue;
      if (rad.feilVei) {
        // Feil vei: den første raden er i IF før den er i ID, og flushes i ID. Den andre raden flushes i IF.
        const stadium: Stadium = cel.s === "F" ? (rad.navn.endsWith("b") ? "IF" : "ID") : "IF";
        ut[stadium] = { k: -1, status: "flush" };
        continue;
      }
      if (rad.k === null) continue;
      const tr = rad.trinn!;
      const stadium: Stadium | null = cel.s === "I" || cel.s === "S" && c < tr.ID ? "IF" : cel.s === "D" || cel.s === "S" ? "ID" : cel.s === "E" ? "EX" : cel.s === "M" ? "MEM" : cel.s === "W" ? "WB" : null;
      if (!stadium) continue;
      ut[stadium] = { k: rad.k, status: cel.s === "S" ? "stall" : "normal" };
    }
  }
  return ut;
}

// Hjelpefunksjon: antall sykler et sett av instruksjoner tar uten farer (n + 4).
export function idealSykler(n: number): number {
  return n === 0 ? 0 : n + 4;
}

// Dynamiske avhengigheter i sporet. Par med produsent, konsument og register.
// En avhengighet er ett par produsent og konsument for ett register. Bruker konsumenten registeret i begge
// operandene (for eksempel add x3, x1, x1), teller operander-feltet to, men avhengigheten listes én gang.
export type Avhengighet = { fra: number; til: number; reg: number; avstand: number; lastBruk: boolean; operander: number };
export function avhengigheter(dyn: Dyn[]): Avhengighet[] {
  const ut: Avhengighet[] = [];
  for (let k = 0; k < dyn.length; k++) {
    for (const r of kilder(dyn[k])) {
      const j = sisteSkriver(dyn, k, r);
      if (j < 0) continue;
      const finnes = ut.find(a => a.fra === j && a.til === k && a.reg === r);
      if (finnes) {
        finnes.operander++;
        continue;
      }
      ut.push({ fra: j, til: k, reg: r, avstand: k - j, lastBruk: dyn[j].op === "lw", operander: 1 });
    }
  }
  return ut;
}

// En avhengighet er en fare på denne maskinen hvis samlebåndet ellers ville lest en feil verdi.
export function erFareUtenHåndtering(a: Avhengighet): boolean {
  return a.avstand <= 2;
}

// Prediktorer (lærebokens figur 4.65 for 2-bit).
export function tilstandsoverganger(p: "1-bit" | "2-bit"): Array<{ fra: number; tatt: boolean; til: number; prediksjonFra: boolean }> {
  const ut: Array<{ fra: number; tatt: boolean; til: number; prediksjonFra: boolean }> = [];
  const tilstander = p === "1-bit" ? [0, 1] : [0, 1, 2, 3];
  for (const s of tilstander) {
    for (const tatt of [true, false]) {
      ut.push({ fra: s, tatt, til: oppdaterTilstand(p, s, tatt), prediksjonFra: p === "1-bit" ? s === 1 : s >= 2 });
    }
  }
  return ut;
}

// Faste programmer som brukes i simuleringene og eksamenskortene.
export const K26_PROGRAM: Statisk[] = [
  { adresse: "L2", op: "lw", tekst: "lw x6, 0(x5)", rd: 6, rs1: 5, imm: 0 },
  { adresse: "L3", op: "lw", tekst: "lw x7, 4(x5)", rd: 7, rs1: 5, imm: 4 },
  { adresse: "L4", op: "add", tekst: "add x8, x8, x7", rd: 8, rs1: 8, rs2: 7 },
  { adresse: "L5", op: "add", tekst: "add x5, x5, x6", rd: 5, rs1: 5, rs2: 6 },
  { adresse: "L6", op: "bne", tekst: "bne x6, x0, loop", rs1: 6, rs2: 0, mål: "L2" },
  { adresse: "L7", op: "andi", tekst: "andi x5, x5, 0x800", rd: 5, rs1: 5, imm: 0x800 },
];

export const K26_START: Start = {
  regs: { 5: 0x10000000, 8: 0 },
  mem: {
    0x10000000: 12, 0x10000004: 16, 0x10000008: 15, 0x1000000c: 16, 0x10000010: 14,
    0x10000014: 24, 0x10000018: 5, 0x1000001c: 12, 0x10000020: 4, 0x10000024: 256,
    0x10000028: 0, 0x1000002c: 8,
  },
};

// K25 oppgave 3: programmet kjøres uten videresending, og verdiene leses fra registerfila.
export const K25_PROGRAM: Statisk[] = [
  { adresse: "1", op: "addi", tekst: "addi x1, x0, 10", rd: 1, rs1: 0, imm: 10 },
  { adresse: "2", op: "addi", tekst: "addi x2, x0, 11", rd: 2, rs1: 0, imm: 11 },
  { adresse: "3", op: "addi", tekst: "addi x3, x0, 12", rd: 3, rs1: 0, imm: 12 },
  { adresse: "4", op: "add", tekst: "add x3, x1, x1", rd: 3, rs1: 1, rs2: 1 },
  { adresse: "5", op: "add", tekst: "add x5, x2, x3", rd: 5, rs1: 2, rs2: 3 },
];

// D23 oppgave 4 (RISC-V, fra eksamen 2023). Registernavn: t0 = x5, t1 = x6, t2 = x7, a2 = x12, a3 = x13, a4 = x14.
export const D23_START: Start = { regs: { 5: 7, 12: 1, 13: 2 }, mem: { 105: 0, 205: 0 } };
export const D23_PROGRAM: Statisk[] = [
  { adresse: "1", op: "add", tekst: "add a4, a2, a3", rd: 14, rs1: 12, rs2: 13 },
  { adresse: "2", op: "sw", tekst: "sw t0, 100(a4)", rs1: 14, rs2: 5, imm: 100 },
  { adresse: "3", op: "lw", tekst: "lw t1, 200(a4)", rd: 6, rs1: 14, imm: 200 },
  { adresse: "4", op: "sub", tekst: "sub t2, t0, t1", rd: 7, rs1: 5, rs2: 6 },
];

// Bok-eksempelet fra kapittel 4.8.
export const BOK_PROGRAM: Statisk[] = [
  { adresse: "1", op: "sub", tekst: "sub x2, x1, x3", rd: 2, rs1: 1, rs2: 3 },
  { adresse: "2", op: "and", tekst: "and x12, x2, x5", rd: 12, rs1: 2, rs2: 5 },
  { adresse: "3", op: "or", tekst: "or x13, x6, x2", rd: 13, rs1: 6, rs2: 2 },
  { adresse: "4", op: "add", tekst: "add x14, x2, x2", rd: 14, rs1: 2, rs2: 2 },
  { adresse: "5", op: "sw", tekst: "sw x15, 100(x2)", rs1: 2, rs2: 15, imm: 100 },
];
export const BOK_START: Start = { regs: { 1: 10, 3: 30, 5: 1, 6: 2, 15: 7 } };

// Bok-eksempelet med lw og avhengig instruksjon (load-use).
export const LOAD_USE_PROGRAM: Statisk[] = [
  { adresse: "1", op: "lw", tekst: "lw x3, 0(x1)", rd: 3, rs1: 1, imm: 0 },
  { adresse: "2", op: "add", tekst: "add x4, x3, x2", rd: 4, rs1: 3, rs2: 2 },
];
export const LOAD_USE_START: Start = { regs: { 1: 1024, 2: 5 }, mem: { 1024: 10 } };

// Prioritet: to instruksjoner skriver samme register, og en tredje leser det. Den nyeste verdien skal brukes.
export const PRIORITET_PROGRAM: Statisk[] = [
  { adresse: "1", op: "addi", tekst: "addi x1, x0, 1", rd: 1, rs1: 0, imm: 1 },
  { adresse: "2", op: "addi", tekst: "addi x1, x0, 2", rd: 1, rs1: 0, imm: 2 },
  { adresse: "3", op: "add", tekst: "add x2, x1, x0", rd: 2, rs1: 1, rs2: 0 },
];

// Kontrollfare: ett hopp som ikke er avgjort før neste instruksjon hentes. Utfallet styres av x1.
export const KONTROLL_PROGRAM: Statisk[] = [
  { adresse: "A", op: "bne", tekst: "bne x1, x0, H", rs1: 1, rs2: 0, mål: "H" },
  { adresse: "B", op: "addi", tekst: "addi x2, x0, 1", rd: 2, rs1: 0, imm: 1 },
  { adresse: "C", op: "addi", tekst: "addi x3, x0, 1", rd: 3, rs1: 0, imm: 1 },
  { adresse: "H", op: "addi", tekst: "addi x4, x0, 1", rd: 4, rs1: 0, imm: 1 },
];

export type Forlop = { steg: number; tatt: boolean; predikert: boolean; riktig: boolean; før: number; etter: number };

// Prediksjonsforløpet for én gren: gjetning, utfall, riktig eller feil, og tilstanden før og etter.
export function prediksjonsforlop(utfall: boolean[], p: "1-bit" | "2-bit", start: 0 | 1 | 2 | 3 = 0): Forlop[] {
  let s: number = p === "1-bit" ? 0 : start;
  return utfall.map((tatt, i) => {
    const predikert = p === "1-bit" ? s === 1 : s >= 2;
    const før = s;
    s = oppdaterTilstand(p, s, tatt);
    return { steg: i + 1, tatt, predikert, riktig: predikert === tatt, før, etter: s };
  });
}
