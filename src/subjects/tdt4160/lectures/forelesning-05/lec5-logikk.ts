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

// Divisjon i maskinvare slik forelesningen viser den (fra forelesningen). Divisoren skiftes høyre hvert steg,
// og resten sammenlignes med den. Er differansen negativ, beholdes forrige rest og kvotientbiten blir 0.
// Divisoren er n bit, og kvotienten får n + 1 bit internt, slik at de n laveste bitene vises i figuren.
export type DivSteg = {
  nr: number;            // steg 1 til n + 1
  restFor: number;       // rest før subtraksjonen
  divisor: number;       // divisoren i denne posisjonen (8-bit, skiftet n − (nr − 1) ganger)
  diff: number;          // rest − divisor (kan være negativ)
  positiv: boolean;      // er differansen ≥ 0
  restEtter: number;     // rest etter steget
  kvotientEtter: number; // kvotient etter steget (internt n + 1 bit)
};

export function divisjonsSteg(utbytte: number, divisor: number, n = 4): DivSteg[] {
  const steg: DivSteg[] = [];
  let rest = utbytte & 0xff;
  let kvotient = 0;
  let dreg = (divisor << n) & 0xff;
  for (let i = 0; i <= n; i++) {
    const diff = rest - dreg;
    const positiv = diff >= 0;
    const restFor = rest;
    rest = positiv ? diff : rest;
    kvotient = (kvotient << 1) | (positiv ? 1 : 0);
    steg.push({ nr: i + 1, restFor, divisor: dreg, diff, positiv, restEtter: rest, kvotientEtter: kvotient });
    dreg = dreg >> 1;
  }
  return steg;
}

// Kvotient og rest fra divisjonen. Gyldig når kvotienten er mindre enn 2^(n + 1).
export function divisjon(utbytte: number, divisor: number, n = 4) {
  const s = divisjonsSteg(utbytte, divisor, n);
  const siste = s[s.length - 1];
  return { kvotient: siste.kvotientEtter, rest: siste.restEtter };
}

// SIMD: flere små verdier behandles i samme addisjon. Bærtallet fra ett felt blir stoppet ved feltgrensen
// når stoppCarry er true. Uten stopp er det én vanlig addisjon over alle feltene.
export function simdAdd(a: number[], b: number[], feltBredde = 8, stoppCarry = true) {
  const mask = (1 << feltBredde) - 1;
  if (stoppCarry) {
    const lanes = a.map((av, i) => (av + b[i]) & mask);
    const cout = a.map((av, i) => ((av + b[i]) >> feltBredde) & 1);
    return { lanes, cout };
  }
  let total = 0;
  for (let i = a.length - 1; i >= 0; i--) total = total * (mask + 1) + a[i] + b[i];
  const bredde = a.length * feltBredde;
  const sum = total % (2 ** bredde);
  const lanes: number[] = [];
  for (let i = 0; i < a.length; i++) lanes.push(Math.floor(sum / (mask + 1) ** i) & mask);
  return { lanes, cout: [Math.floor(total / 2 ** bredde)] };
}

// Set-signal for slt: Set = MSB i resultatet av a − b, xor overflyt. Less-inngangen i bit 0 mottar Set.
// Resultatet er 1 hvis a < b med fortegn.
export function sltSet(a: number, b: number, n = 8): Bit {
  const mask = (1 << n) - 1;
  const r = addBits(a, ~b & mask, 1, n);
  const msbSum = ((r.sum >> (n - 1)) & 1) as Bit;
  return (msbSum ^ (r.overflyt ? 1 : 0)) as Bit;
}
