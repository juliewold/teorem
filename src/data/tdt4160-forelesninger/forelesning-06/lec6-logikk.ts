// Logikken bak figurene og simuleringene i forelesning 6: flyttall (IEEE 754) og flersykelprosessoren.
// Ingen React her. Flyttallsreglene er kontrollert i testene mot DataView og Math.fround.

export type Bit = 0 | 1;

// Et flyttallsformat: antall bit i eksponent og fraksjon, og bias. Single og double er de to formatene i forelesningen.
export type Format = { navn: string; eksponentBit: number; fraksjonBit: number; bias: number };
export const SINGLE: Format = { navn: "single precision", eksponentBit: 8, fraksjonBit: 23, bias: 127 };
export const DOUBLE: Format = { navn: "double precision", eksponentBit: 11, fraksjonBit: 52, bias: 1023 };

// Feltene slik de ligger i minnet: fortegn, eksponent (med bias) og fraksjon.
export type Felt = { s: Bit; eksp: number; frac: bigint };
export type Klasse = "null" | "denormalisert" | "normalt" | "uendelig" | "NaN";
export type Tapt = "ingen" | "under halvparten" | "halvveis" | "over halvparten";
export type Avrundet = { felt: Felt; tapt: Tapt };

export function maksEksp(f: Format): number {
  return (1 << f.eksponentBit) - 1;
}

// Splitter et heltall med alle bitene i felt. Fortegnet er øverst, deretter eksponent og fraksjon.
export function feltFraBits(bits: bigint, f: Format): Felt {
  const F = BigInt(f.fraksjonBit);
  const E = BigInt(f.eksponentBit);
  return {
    s: Number((bits >> (F + E)) & 1n) as Bit,
    eksp: Number((bits >> F) & ((1n << E) - 1n)),
    frac: bits & ((1n << F) - 1n),
  };
}

export function bitsFraFelt(x: Felt, f: Format): bigint {
  return (BigInt(x.s) << BigInt(f.eksponentBit + f.fraksjonBit)) | (BigInt(x.eksp) << BigInt(f.fraksjonBit)) | x.frac;
}

// Hva feltene betyr. Eksponent 0 og fraksjon 0 er null, eksponent 0 med fraksjon er et denormalisert tall,
// og eksponent som er alle 1 gir uendelig eller NaN. Det er tabellen i forelesningen.
export function klasse(x: Felt, f: Format): Klasse {
  if (x.eksp === maksEksp(f)) return x.frac === 0n ? "uendelig" : "NaN";
  if (x.eksp === 0) return x.frac === 0n ? "null" : "denormalisert";
  return "normalt";
}

// Den eksakte verdien som M · 2^E. Null, uendelig og NaN har ingen slik verdi, og gir M = 0.
export function rasjonell(x: Felt, f: Format): { M: bigint; E: number } {
  const k = klasse(x, f);
  if (k === "null" || k === "uendelig" || k === "NaN") return { M: 0n, E: 0 };
  if (k === "denormalisert") return { M: x.frac, E: 1 - f.bias - f.fraksjonBit };
  return { M: (1n << BigInt(f.fraksjonBit)) | x.frac, E: x.eksp - f.bias - f.fraksjonBit };
}

// Verdien som desimaltall. Formelen er (−1)^s · (1 + fraksjon) · 2^(eksponent − bias).
export function verdi(x: Felt, f: Format): number {
  const k = klasse(x, f);
  const fortegn = x.s === 1 ? -1 : 1;
  if (k === "uendelig") return fortegn * Infinity;
  if (k === "NaN") return NaN;
  const { M, E } = rasjonell(x, f);
  return fortegn * Number(M) * 2 ** E;
}

// Runder M · 2^E til nærmeste tall i formatet. Ved halvveis velges partall (IEEE 754 standard).
// Gir også hvor mye som ble kastet, slik at resultatet kan forklares.
export function avrund(s: Bit, M: bigint, E: number, f: Format): Avrundet {
  const F = f.fraksjonBit;
  const emin = 1 - f.bias;
  const emax = f.bias;
  if (M === 0n) return { felt: { s, eksp: 0, frac: 0n }, tapt: "ingen" };

  const e = M.toString(2).length - 1 + E; // eksponenten til den ledende bit
  const subnormal = e < emin;
  const qe = (subnormal ? emin : e) - F; // posisjonen til den minste bit vi beholder
  const skift = E - qe;
  const skjult = 1n << BigInt(F);

  let q: bigint;
  let tapt: Tapt = "ingen";
  if (skift >= 0) {
    q = M << BigInt(skift);
  } else {
    const k = BigInt(-skift);
    q = M >> k;
    const rest = M & ((1n << k) - 1n);
    const halv = 1n << (k - 1n);
    if (rest === 0n) tapt = "ingen";
    else if (rest < halv) tapt = "under halvparten";
    else if (rest === halv) tapt = "halvveis";
    else tapt = "over halvparten";
    if (rest > halv || (rest === halv && (q & 1n) === 1n)) q += 1n;
  }

  let ee = subnormal ? emin : e;
  if (subnormal) {
    if (q >= skjult) ee = emin; // runder opp til minste normale tall
  } else if (q === skjult << 1n) {
    q >>= 1n; // avrundingen bar over til en ny bit foran, og eksponenten øker
    ee += 1;
  }

  if (q === 0n) return { felt: { s, eksp: 0, frac: 0n }, tapt }; // rundet ned til null
  if (ee > emax) return { felt: { s, eksp: maksEksp(f), frac: 0n }, tapt }; // for stort: uendelig
  if (q >= skjult) return { felt: { s, eksp: ee + f.bias, frac: q - skjult }, tapt };
  return { felt: { s, eksp: 0, frac: q }, tapt }; // denormalisert
}

// Eksakt desimal til binær-verdi for et dobbelt tall. Brukes til å gjøre om et tall til IEEE-format.
export function rasjonellFraDouble(x: number): { s: Bit; M: bigint; E: number } {
  const v = new DataView(new ArrayBuffer(8));
  v.setFloat64(0, x);
  const bits = v.getBigUint64(0);
  const s = Number(bits >> 63n) as Bit;
  const eksp = Number((bits >> 52n) & 0x7ffn);
  const frac = bits & ((1n << 52n) - 1n);
  if (eksp === 0) return { s, M: frac, E: -1074 };
  return { s, M: (1n << 52n) | frac, E: eksp - 1075 };
}

// Gjør et desimaltall om til flyttall i formatet. Uendelig og NaN får sine egne felt.
export function tilFlyttall(x: number, f: Format): Avrundet {
  if (Number.isNaN(x)) return { felt: nan(f), tapt: "ingen" };
  if (!Number.isFinite(x)) return { felt: { s: x < 0 ? 1 : 0, eksp: maksEksp(f), frac: 0n }, tapt: "ingen" };
  const { s, M, E } = rasjonellFraDouble(x);
  return avrund(s, M, E, f);
}

export function nan(f: Format): Felt {
  return { s: 0, eksp: maksEksp(f), frac: 1n << BigInt(f.fraksjonBit - 1) };
}

// Brøkdelen gjentatt ganget med 2, slik forelesningen gjør 0,625 → 101. Stopper når resten er null.
export function brokTilBinaer(brok: number, antall: number): { steg: { verdi: number; bit: Bit }[]; bits: string } {
  const steg: { verdi: number; bit: Bit }[] = [];
  let r = brok;
  for (let i = 0; i < antall && r > 0; i++) {
    r *= 2;
    const bit: Bit = r >= 1 ? 1 : 0;
    if (bit === 1) r -= 1;
    steg.push({ verdi: r, bit });
  }
  return { steg, bits: steg.map(s => s.bit).join("") };
}

// Resultat av en flyttallsoperasjon. `verdi` er desimaltallet som flyttallet representerer.
export type Resultat = { felt: Felt; tapt: Tapt; verdi: number };

function resultat(felt: Felt, tapt: Tapt, f: Format): Resultat {
  return { felt, tapt, verdi: verdi(felt, f) };
}

// Addisjon: justerer eksponentene, adderer significandene med fortegn og runder. Spesialverdiene følger IEEE 754.
export function leggSammen(a: Felt, b: Felt, f: Format): Resultat {
  const ka = klasse(a, f);
  const kb = klasse(b, f);
  if (ka === "NaN" || kb === "NaN") return resultat(nan(f), "ingen", f);
  if (ka === "uendelig" && kb === "uendelig") {
    return a.s === b.s ? resultat(a, "ingen", f) : resultat(nan(f), "ingen", f);
  }
  if (ka === "uendelig") return resultat(a, "ingen", f);
  if (kb === "uendelig") return resultat(b, "ingen", f);
  if (ka === "null" && kb === "null") return resultat({ s: (a.s & b.s) as Bit, eksp: 0, frac: 0n }, "ingen", f);
  if (ka === "null") return resultat(b, "ingen", f);
  if (kb === "null") return resultat(a, "ingen", f);

  const ra = rasjonell(a, f);
  const rb = rasjonell(b, f);
  const E0 = Math.min(ra.E, rb.E);
  const sa = a.s === 1 ? -1n : 1n;
  const sb = b.s === 1 ? -1n : 1n;
  const S = sa * (ra.M << BigInt(ra.E - E0)) + sb * (rb.M << BigInt(rb.E - E0));
  if (S === 0n) return resultat({ s: 0, eksp: 0, frac: 0n }, "ingen", f); // x + (−x) gir +0
  const { felt, tapt } = avrund(S < 0n ? 1 : 0, S < 0n ? -S : S, E0, f);
  return resultat(felt, tapt, f);
}

// Multiplikasjon: adderer eksponentene (og fjerner bias én gang), multipliserer significandene og runder.
export function multipliser(a: Felt, b: Felt, f: Format): Resultat {
  const ka = klasse(a, f);
  const kb = klasse(b, f);
  const s = (a.s ^ b.s) as Bit;
  if (ka === "NaN" || kb === "NaN") return resultat(nan(f), "ingen", f);
  if ((ka === "uendelig" && kb === "null") || (ka === "null" && kb === "uendelig")) return resultat(nan(f), "ingen", f);
  if (ka === "uendelig" || kb === "uendelig") return resultat({ s, eksp: maksEksp(f), frac: 0n }, "ingen", f);
  if (ka === "null" || kb === "null") return resultat({ s, eksp: 0, frac: 0n }, "ingen", f);

  const ra = rasjonell(a, f);
  const rb = rasjonell(b, f);
  const { felt, tapt } = avrund(s, ra.M * rb.M, ra.E + rb.E, f);
  return resultat(felt, tapt, f);
}

// Mellomsteg for addisjon, slik forelesningen viser dem. Bare for normale og denormaliserte tall.
export type AddisjonSteg = {
  eksponentA: number; // lokal eksponent (uten bias) til ledende bit i a
  eksponentB: number;
  flyttes: "a" | "b" | null; // operanden med lavest eksponent, som justeres
  skift: number; // antall plasser den flyttes
  justertA: string; // significand (med skjult bit) i samme posisjon som den andre
  justertB: string;
  sumBits: string; // summen av de justerte significandene, binært
  normalisering: number; // positiv: summen ble større og må skiftes mot høyre; negativ: summen ble mindre og må skiftes mot venstre
  resultat: Resultat;
};

export function addisjonSteg(a: Felt, b: Felt, f: Format): AddisjonSteg {
  const ra = rasjonell(a, f);
  const rb = rasjonell(b, f);
  const ea = ra.M === 0n ? 0 : ra.M.toString(2).length - 1 + ra.E;
  const eb = rb.M === 0n ? 0 : rb.M.toString(2).length - 1 + rb.E;
  const flyttes: "a" | "b" | null = ea === eb ? null : ea < eb ? "a" : "b";
  const skift = Math.abs(ea - eb);
  const E0 = Math.min(ra.E, rb.E);
  const Ma = ra.M << BigInt(ra.E - E0);
  const Mb = rb.M << BigInt(rb.E - E0);
  const bredde = Math.max(Ma.toString(2).length, Mb.toString(2).length);
  const justertA = Ma.toString(2).padStart(bredde, "0");
  const justertB = Mb.toString(2).padStart(bredde, "0");
  const sa = a.s === 1 ? -1n : 1n;
  const sb = b.s === 1 ? -1n : 1n;
  const S = sa * Ma + sb * Mb;
  const sumBits = (S < 0n ? -S : S).toString(2).padStart(bredde + 1, "0");
  const ledendeRes = S === 0n ? 0 : sumBits.replace(/^0+/, "").length - 1 + E0;
  const ledendeStor = Math.max(ea, eb);
  return {
    eksponentA: ea,
    eksponentB: eb,
    flyttes,
    skift,
    justertA,
    justertB,
    sumBits,
    normalisering: S === 0n ? 0 : ledendeRes - ledendeStor,
    resultat: leggSammen(a, b, f),
  };
}

// Mellomsteg for multiplikasjon. Eksponentene adderes, og produktet normaliseres til 1,xxx.
export type MultiplikasjonSteg = {
  eksponentA: number;
  eksponentB: number;
  eksponentSum: number; // eksponentene adderes (uten bias)
  produktBits: string; // produktet av significandene, binært
  normaliseringsSkift: 0 | 1; // 1 når produktet må skiftes én plass for å bli 1,xxx
  resultat: Resultat;
};

export function multiplikasjonSteg(a: Felt, b: Felt, f: Format): MultiplikasjonSteg {
  const ra = rasjonell(a, f);
  const rb = rasjonell(b, f);
  const ea = ra.M === 0n ? 0 : ra.M.toString(2).length - 1 + ra.E;
  const eb = rb.M === 0n ? 0 : rb.M.toString(2).length - 1 + rb.E;
  const produktBits = (ra.M * rb.M).toString(2);
  // Ledende bit i produktet ligger ett steg høyere når produktet er 2 eller større, og da må det skiftes én plass.
  const ledendeProdukt = produktBits.length - 1 + ra.E + rb.E;
  return {
    eksponentA: ea,
    eksponentB: eb,
    eksponentSum: ea + eb,
    produktBits,
    normaliseringsSkift: ra.M === 0n || rb.M === 0n ? 0 : ledendeProdukt - (ea + eb) === 1 ? 1 : 0,
    resultat: multipliser(a, b, f),
  };
}

// ---- Forenklet 8-bit-format (fra forelesningen) ----

// 1 fortegnsbit, 4 eksponentbit og 3 fraksjonsbit. Verdien er (−1)^s · fraksjon · 2^eksponent, der eksponenten
// er et heltall uten bias, og fraksjonen er 0,fff uten skjult 1-er. Formatet er ikke normalisert, så samme
// verdi kan ha flere bit-mønstre. Da velger vi det med størst fraksjon, som er den mest normaliserte skrivemåten.
export type ToyFelt = { s: Bit; eksp: number; frac: number };

export const TOY_MAKS_EKSP = 15;

export function toyFraBits(bits: number): ToyFelt {
  return { s: ((bits >> 7) & 1) as Bit, eksp: (bits >> 3) & 0xf, frac: bits & 0x7 };
}

export function toyBits(x: ToyFelt): number {
  return (x.s << 7) | (x.eksp << 3) | x.frac;
}

export function toyVerdi(x: ToyFelt): number {
  const fortegn = x.s === 1 ? -1 : 1;
  return fortegn * (x.frac / 8) * 2 ** x.eksp;
}

// Den største verdien er 0,875 · 2^15 = 28672, og den minste positive er 0,125 · 2^0.
export const TOY_MAKS = toyVerdi({ s: 0, eksp: TOY_MAKS_EKSP, frac: 7 });
export const TOY_MINST = toyVerdi({ s: 0, eksp: 0, frac: 1 });

export type ToyUtfall = { bits: number; felt: ToyFelt; verdi: number; eksakt: boolean; underflyt: boolean; overflyt: boolean };

// Velger det formatet som ligger nærmest x. Ved like avstand til to ulike verdier velges partall (siste bit 0).
// Hvis flere bit-mønstre gir samme verdi, velges det med størst fraksjon.
export function toyTilFlyttall(x: number): ToyUtfall {
  let minst = Infinity;
  for (let bits = 0; bits < 256; bits++) minst = Math.min(minst, Math.abs(toyVerdi(toyFraBits(bits)) - x));
  const like = Array.from({ length: 256 }, (_, b) => b).filter(b => Math.abs(Math.abs(toyVerdi(toyFraBits(b)) - x) - minst) < 1e-12);
  const verdier = new Set(like.map(b => toyVerdi(toyFraBits(b))));
  const bits = verdier.size > 1
    ? (like.find(b => toyFraBits(b).frac % 2 === 0) ?? like[0])
    : like.reduce((best, b) => (toyFraBits(b).frac > toyFraBits(best).frac ? b : best));
  const felt = toyFraBits(bits);
  const verdi = toyVerdi(felt);
  return {
    bits,
    felt,
    verdi,
    eksakt: verdi === x,
    underflyt: x !== 0 && verdi === 0,
    overflyt: Math.abs(x) > TOY_MAKS,
  };
}

// Alle positive verdier i formatet, hver med den mest normaliserte skrivemåten, sortert fra minst til størst.
export function toyPositive(): { verdi: number; felt: ToyFelt }[] {
  const funnet = new Map<number, ToyFelt>();
  for (let bits = 0; bits < 128; bits++) {
    const felt = toyFraBits(bits);
    const v = toyVerdi(felt);
    const forrige = funnet.get(v);
    if (v > 0 && (!forrige || felt.frac > forrige.frac)) funnet.set(v, felt);
  }
  return [...funnet.entries()].map(([verdi, felt]) => ({ verdi, felt })).sort((a, b) => a.verdi - b.verdi);
}

// Avstanden til neste positive verdi i formatet. Det er presisjonen rundt tallet.
export function toyNeste(verdi: number): number | null {
  const liste = toyPositive();
  const neste = liste.find(v => v.verdi > verdi);
  return neste ? neste.verdi - verdi : null;
}

// ---- Flersykelprosessoren ----

export type Verdi = 0 | 1 | "X";

// Kontrollordet. ALUSrcB og ALUOp er to bit. «XX» betyr at begge bitene er «don't care».
export type KontrollOrd = {
  PCWrite: Verdi;
  IorD: Verdi;
  MemRead: Verdi;
  MemWrite: Verdi;
  IRWrite: Verdi;
  MemToReg: Verdi;
  RegWrite: Verdi;
  ALUSrcA: Verdi;
  ALUSrcB: string;
  ALUOp: string;
  PCSource: string;
  RegDst: Verdi;
  PCWriteCond: Verdi;
};

export type Tilstand = { id: number; navn: string; ord: KontrollOrd };

// Signalene som står i eksamensfigurene (K26 4 og D24 3), og signalene som bare står i læreboken (figur e4.5.12).
// Eksamen bruker ikke RegDst, PCSource og PCWriteCond, så de kan utelates i kontrollordet på eksamen.
export const EKSAMENSSIGNAL = ["PCWrite", "IorD", "MemRead", "MemWrite", "IRWrite", "MemToReg", "RegWrite", "ALUSrcA", "ALUSrcB", "ALUOp"] as const;
export const LAREBOKSIGNAL = ["PCSource", "RegDst", "PCWriteCond"] as const;

// Kontrollordet for alle ni tilstandene i læreboken (figur e4.5.12). Signaler som ikke er nevnt er 0,
// og multiplekser-signaler som ikke trengs i en tilstand er X. Tilstand 6 og 7 er K26 4.2 og D24 3.
export const TILSTANDER: Record<number, Tilstand> = {
  0: { id: 0, navn: "Hent instruksjon", ord: { PCWrite: 1, IorD: 0, MemRead: 1, MemWrite: 0, IRWrite: 1, MemToReg: "X", RegWrite: 0, ALUSrcA: 0, ALUSrcB: "01", ALUOp: "00", PCSource: "00", RegDst: "X", PCWriteCond: 0 } },
  1: { id: 1, navn: "Dekod og les registre", ord: { PCWrite: 0, IorD: "X", MemRead: 0, MemWrite: 0, IRWrite: 0, MemToReg: "X", RegWrite: 0, ALUSrcA: 0, ALUSrcB: "10", ALUOp: "00", PCSource: "XX", RegDst: "X", PCWriteCond: 0 } },
  2: { id: 2, navn: "Beregn minneadresse", ord: { PCWrite: 0, IorD: "X", MemRead: 0, MemWrite: 0, IRWrite: 0, MemToReg: "X", RegWrite: 0, ALUSrcA: 1, ALUSrcB: "10", ALUOp: "00", PCSource: "XX", RegDst: "X", PCWriteCond: 0 } },
  3: { id: 3, navn: "Les minne", ord: { PCWrite: 0, IorD: 1, MemRead: 1, MemWrite: 0, IRWrite: 0, MemToReg: "X", RegWrite: 0, ALUSrcA: "X", ALUSrcB: "XX", ALUOp: "XX", PCSource: "XX", RegDst: "X", PCWriteCond: 0 } },
  4: { id: 4, navn: "Skriv fra minne til register", ord: { PCWrite: 0, IorD: "X", MemRead: 0, MemWrite: 0, IRWrite: 0, MemToReg: 1, RegWrite: 1, ALUSrcA: "X", ALUSrcB: "XX", ALUOp: "XX", PCSource: "XX", RegDst: 0, PCWriteCond: 0 } },
  5: { id: 5, navn: "Skriv til minne", ord: { PCWrite: 0, IorD: 1, MemRead: 0, MemWrite: 1, IRWrite: 0, MemToReg: "X", RegWrite: 0, ALUSrcA: "X", ALUSrcB: "XX", ALUOp: "XX", PCSource: "XX", RegDst: "X", PCWriteCond: 0 } },
  6: { id: 6, navn: "Utfør R-type", ord: { PCWrite: 0, IorD: "X", MemRead: 0, MemWrite: 0, IRWrite: 0, MemToReg: "X", RegWrite: 0, ALUSrcA: 1, ALUSrcB: "00", ALUOp: "10", PCSource: "XX", RegDst: "X", PCWriteCond: 0 } },
  7: { id: 7, navn: "Skriv resultat til register", ord: { PCWrite: 0, IorD: "X", MemRead: 0, MemWrite: 0, IRWrite: 0, MemToReg: 0, RegWrite: 1, ALUSrcA: "X", ALUSrcB: "XX", ALUOp: "XX", PCSource: "XX", RegDst: 1, PCWriteCond: 0 } },
  8: { id: 8, navn: "Fullfør beq", ord: { PCWrite: 0, IorD: "X", MemRead: 0, MemWrite: 0, IRWrite: 0, MemToReg: "X", RegWrite: 0, ALUSrcA: 1, ALUSrcB: "00", ALUOp: "01", PCSource: "01", RegDst: "X", PCWriteCond: 1 } },
};

// Navnene på tilstandene som ikke har eget kontrollord i forelesningen. Her er de alle med kontrollord,
// så navnene brukes bare som tekst i figurer og tabeller.
export const TILSTANDSNAVN: Record<number, string> = Object.fromEntries(Object.entries(TILSTANDER).map(([k, t]) => [k, t.navn]));

export type InstruksjonsType = "R" | "lw" | "sw" | "beq";

// Tilstandene en instruksjon går gjennom. Antall tilstander er antall klokkesykler (læreboken 4.5).
export const FORLOP: Record<InstruksjonsType, number[]> = {
  R: [0, 1, 6, 7],
  lw: [0, 1, 2, 3, 4],
  sw: [0, 1, 2, 5],
  beq: [0, 1, 8],
};

// Hvorfor hver instruksjon trenger akkurat så mange sykler: hver sykel bruker minne eller ALU bare én gang.
// lw må bruke minnet to ganger (kode ↔ data), og det må være egne sykler, så lw får fem sykler.
export const SYKEL_BEGRUNNELSE: Record<InstruksjonsType, string> = {
  R: "Hent, dekod, ALU og skriv til register. Fire sykler, fordi hvert steg bruker én enhet.",
  lw: "Hent, dekod, adresse i ALU, les fra minne og skriv til register. Fem sykler, fordi minnet brukes både til instruksjon og til data, og det må skje i ulike sykler.",
  sw: "Hent, dekod, adresse i ALU og skriv til minne. Fire sykler, fordi det ikke er noe skriv til register.",
  beq: "Hent og dekod, deretter sammenligning og hopp i samme sykel. Tre sykler.",
};

// Registerverdiene på slutten av hver klokkesyklus for ett eksempel per instruksjonstype. «–» betyr at verdien
// ikke brukes i den syklusen (ALUOut, A og B lastes hver syklus, men verdien er uten betydning).
// Eksemplene: add x5, x1, x2 med x1 = 3 og x2 = 4. lw x5, 8(x2) med x2 = 100 og minne[108] = 42.
// sw x5, 8(x2) med x5 = 42 og x2 = 100. beq x1, x2, 16 med x1 = x2 = 3. PC starter på 100.
export type SporSteg = { tilstand: number; PC: string; IR: string; A: string; B: string; ALUOut: string; MDR: string; skrevet: string };

export const SPOR: Record<InstruksjonsType, { instruksjon: string; steg: SporSteg[] }> = {
  R: {
    instruksjon: "add x5, x1, x2",
    steg: [
      { tilstand: 0, PC: "104", IR: "add x5, x1, x2", A: "–", B: "–", ALUOut: "104", MDR: "–", skrevet: "–" },
      { tilstand: 1, PC: "104", IR: "add x5, x1, x2", A: "3", B: "4", ALUOut: "–", MDR: "–", skrevet: "–" },
      { tilstand: 6, PC: "104", IR: "add x5, x1, x2", A: "3", B: "4", ALUOut: "7", MDR: "–", skrevet: "–" },
      { tilstand: 7, PC: "104", IR: "add x5, x1, x2", A: "3", B: "4", ALUOut: "7", MDR: "–", skrevet: "x5 = 7" },
    ],
  },
  lw: {
    instruksjon: "lw x5, 8(x2)",
    steg: [
      { tilstand: 0, PC: "104", IR: "lw x5, 8(x2)", A: "–", B: "–", ALUOut: "104", MDR: "–", skrevet: "–" },
      { tilstand: 1, PC: "104", IR: "lw x5, 8(x2)", A: "100", B: "–", ALUOut: "–", MDR: "–", skrevet: "–" },
      { tilstand: 2, PC: "104", IR: "lw x5, 8(x2)", A: "100", B: "–", ALUOut: "108", MDR: "–", skrevet: "–" },
      { tilstand: 3, PC: "104", IR: "lw x5, 8(x2)", A: "100", B: "–", ALUOut: "108", MDR: "42", skrevet: "–" },
      { tilstand: 4, PC: "104", IR: "lw x5, 8(x2)", A: "100", B: "–", ALUOut: "108", MDR: "42", skrevet: "x5 = 42" },
    ],
  },
  sw: {
    instruksjon: "sw x5, 8(x2)",
    steg: [
      { tilstand: 0, PC: "104", IR: "sw x5, 8(x2)", A: "–", B: "–", ALUOut: "104", MDR: "–", skrevet: "–" },
      { tilstand: 1, PC: "104", IR: "sw x5, 8(x2)", A: "100", B: "42", ALUOut: "–", MDR: "–", skrevet: "–" },
      { tilstand: 2, PC: "104", IR: "sw x5, 8(x2)", A: "100", B: "42", ALUOut: "108", MDR: "–", skrevet: "–" },
      { tilstand: 5, PC: "104", IR: "sw x5, 8(x2)", A: "100", B: "42", ALUOut: "108", MDR: "–", skrevet: "minne[108] = 42" },
    ],
  },
  beq: {
    instruksjon: "beq x1, x2, 16",
    steg: [
      { tilstand: 0, PC: "104", IR: "beq x1, x2, 16", A: "–", B: "–", ALUOut: "104", MDR: "–", skrevet: "–" },
      { tilstand: 1, PC: "104", IR: "beq x1, x2, 16", A: "3", B: "3", ALUOut: "120", MDR: "–", skrevet: "–" },
      { tilstand: 8, PC: "120", IR: "beq x1, x2, 16", A: "3", B: "3", ALUOut: "120", MDR: "–", skrevet: "PC = 120, fordi x1 = x2" },
    ],
  },
};

// Gjennomsnittlig antall klokkesykler per instruksjon: summen av frekvens · sykler per instruksjonstype.
export function cpi(fordeling: Record<InstruksjonsType, number>): number {
  return (Object.keys(FORLOP) as InstruksjonsType[]).reduce((sum, t) => sum + fordeling[t] * FORLOP[t].length, 0);
}

// Tid for å kjøre én instruksjon i enkeltsykelprosessoren og flersykelprosessoren.
// Enkeltsyklus: klokkeperioden er lengste sti. Flersykel: klokkeperioden er lengste steg.
// Eksemplet er ikke fullstendig: setup-tid og overhead for registre og multipleksere er utelatt.
// Add 1 (PC + 4) og Add 2 (branch-adderen) står i latenstabellen i forelesningen. De er ikke på lw-stien, så de påvirker ikke klokkeperioden.
export const LATENS_PS = { instruksjonsminne: 200, registerLes: 100, registerSkriv: 100, alu: 200, datminne: 200, add1: 50, add2: 200 } as const;

export function enkeltsyklusLatens(type: InstruksjonsType): number {
  const { instruksjonsminne, registerLes, registerSkriv, alu, datminne } = LATENS_PS;
  switch (type) {
    case "R": return instruksjonsminne + registerLes + alu + registerSkriv;
    case "lw": return instruksjonsminne + registerLes + alu + datminne + registerSkriv;
    case "sw": return instruksjonsminne + registerLes + alu + datminne;
    case "beq": return instruksjonsminne + registerLes + alu;
  }
}

// Lengste steg i flersykelprosessoren: enten minneaksess eller ALU, begge 200 ps.
export function flersyklusKlokke(): number {
  return Math.max(...Object.values(LATENS_PS));
}

// Makshastighet i GHz: 1 / (lengste sti + slack). Eksemplet i forelesningen bruker slack 200 ps.
export function fmaxGHz(latensPs: number, slackPs = 200): number {
  return 1000 / (latensPs + slackPs);
}

// Enkeltsyklus: klokken er fast og lik den lengste stien blant instruksjonene som kjøres, og hver instruksjon
// bruker én sykel. Klokken kan ikke variere per instruksjon, så tiden er lik for alle instruksjonene.
export function enkeltsyklusKlokke(fordeling: Record<InstruksjonsType, number>): number {
  return Math.max(...(Object.keys(fordeling) as InstruksjonsType[]).filter(t => fordeling[t] > 0).map(enkeltsyklusLatens));
}

// Tiden per instruksjon i ps for en fordeling, uten slack. Brukes til å sammenligne de to prosessorene.
export function tidPerInstruksjon(fordeling: Record<InstruksjonsType, number>) {
  const enkelt = enkeltsyklusKlokke(fordeling);
  const flersykel = cpi(fordeling) * flersyklusKlokke();
  return { enkelt, flersykel };
}
