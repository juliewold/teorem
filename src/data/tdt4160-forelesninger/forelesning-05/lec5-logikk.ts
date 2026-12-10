// Logikken bak figurene og simuleringene i forelesning 5 (ALU). Ingen React her.

export type Bit = 0 | 1;

// Tall til bit, mest signifikant bit først. Bredde gir antall bit.
export function tilBitsMsf(n: number, bredde: number): Bit[] {
  const ut: Bit[] = [];
  for (let i = bredde - 1; i >= 0; i--) ut.push(((n >> i) & 1) as Bit);
  return ut;
}

// Én 1-bit ALU: AND, OR og addisjon med bærtall, med valgfri invertering av B (figur A.5.6 og A.5.8).
export function enBitAlu(a: Bit, b: Bit, cin: Bit, binvert: Bit, op: 0 | 1 | 2) {
  const bi = (binvert ? 1 - b : b) as Bit;
  const and = (a & bi) as Bit;
  const or = (a | bi) as Bit;
  const sum = (a ^ bi ^ cin) as Bit;
  const cout = ((a & bi) | (cin & (a ^ bi))) as Bit;
  const res = (op === 0 ? and : op === 1 ? or : sum) as Bit;
  return { bi, and, or, sum, cout, res };
}

// Addisjon av n bit med bærtall inn, slik flerbitsadderen gjør den. carry[i] er bærtallet inn til bit i.
export function addBits(a: number, b: number, cin: Bit, n: number) {
  const mask = (1 << n) - 1;
  const carry: Bit[] = [cin];
  const sum: Bit[] = [];
  for (let i = 0; i < n; i++) {
    const ai = ((a >> i) & 1) as Bit;
    const bi = ((b >> i) & 1) as Bit;
    const c = carry[i];
    sum[i] = (ai ^ bi ^ c) as Bit;
    carry.push(((ai & bi) | (c & (ai ^ bi))) as Bit);
  }
  let resultat = 0;
  for (let i = 0; i < n; i++) resultat |= sum[i] << i;
  resultat &= mask;
  const msbA = (a >> (n - 1)) & 1;
  const msbB = (b >> (n - 1)) & 1;
  const msbS = (resultat >> (n - 1)) & 1;
  // Overflyt: to like fortegn gir motsatt fortegn. Det er det samme som bærtall inn og ut av MSB er ulike.
  const overflyt = msbA === msbB && msbS !== msbA;
  return { sum: resultat, carry, cout: carry[n], overflyt };
}

// Tall med fortegn i n bit (tomannskomplement).
export function medFortegn(n: number, bits: number): number {
  const mask = (1 << n) - 1;
  const v = bits & mask;
  return v & (1 << (n - 1)) ? v - (1 << n) : v;
}

// Multiplikasjon som i maskinvaren i figuren: multiplicand skiftes venstre, multiplier skiftes høyre,
// og produktet får addert multiplicand når den minste bit i multiplier er 1.
export type MultSteg = {
  nr: number;            // iterasjon, 1 til n
  multiplicand: number;  // 8-bit, skiftes venstre per steg
  multiplier: number;    // n-bit, skiftes høyre per steg
  lsb: Bit;              // minste bit i multiplier før steget
  leggTil: boolean;      // blir multiplicand lagt til i dette steget
  produkt: number;       // produktregisteret etter steget
};

export function multiplikasjonsSteg(multiplicand: number, multiplier: number, n = 4): MultSteg[] {
  const steg: MultSteg[] = [];
  let produkt = 0;
  let md = multiplicand & 0xff;
  let mr = multiplier & ((1 << n) - 1);
  for (let i = 0; i < n; i++) {
    const lsb = (mr & 1) as Bit;
    if (lsb === 1) produkt = (produkt + md) & 0xff;
    steg.push({ nr: i + 1, multiplicand: md, multiplier: mr, lsb, leggTil: lsb === 1, produkt });
    md = (md << 1) & 0xff;
    mr = mr >> 1;
  }
  return steg;
}

// Fire-bit eksempel: bærtall ut og overflyt, slik figuren viser dem.
export function overflytSjekk(a: number, b: number) {
  const r = addBits(a, b, 0, 4);
  return { sum: r.sum, cout: r.cout, overflyt: r.overflyt };
}
