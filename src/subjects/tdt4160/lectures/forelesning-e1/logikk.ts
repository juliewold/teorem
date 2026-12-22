// Beregningene i ekstraforelesning 1 (kombinatorisk logikk). Ren TypeScript uten avhengigheter, slik at logikken kan testes direkte
// (tests/tdt4160-ekstraforelesning-1.test.mjs). Et bit er 0 eller 1. Bitmønstre skrives med den mest signifikante biten først.

export type Bit = 0 | 1;
export type Port = "AND" | "OR" | "NAND" | "NOR" | "NOT";

// Kombinerende overstrek. Brukes når en variabel er inverter, for eksempel Ā.
export const STREK = "̅";

const AND = (a: Bit, b: Bit): Bit => (a === 1 && b === 1 ? 1 : 0);
const OR = (a: Bit, b: Bit): Bit => (a === 1 || b === 1 ? 1 : 0);

export function inverter(a: Bit): Bit {
  return a === 1 ? 0 : 1;
}

// Utgangen til en port. Inverteren har én inngang, og b brukes ikke. NAND og NOR er AND og OR med en inverter på utgangen.
export function portUt(port: Port, a: Bit, b: Bit): Bit {
  switch (port) {
    case "NOT":
      return inverter(a);
    case "AND":
      return AND(a, b);
    case "OR":
      return OR(a, b);
    case "NAND":
      return inverter(AND(a, b));
    case "NOR":
      return inverter(OR(a, b));
  }
}

// Multiplekser med to innganger: velg = 0 gir I0, og velg = 1 gir I1.
export function mux(velg: Bit, i0: Bit, i1: Bit): Bit {
  return velg === 0 ? i0 : i1;
}

// Dekoder: n inngangsbit gir 2^n utganger, der bare utgangen med nummer lik binærtallet er 1.
export function dekoder(inngang: Bit[]): Bit[] {
  const nummer = tallUtenFortegn(inngang);
  return Array.from({ length: 2 ** inngang.length }, (_, i) => (i === nummer ? 1 : 0));
}

// Bit i en buss. Notasjonen A[4-0] betyr at bit 4 er den mest signifikante og står lengst til venstre.
// Indeks 0 er den minst signifikante biten, altså den lengst til høyre.
export function bitIBuss(buss: Bit[], indeks: number): Bit {
  return buss[buss.length - 1 - indeks];
}

// Alle radene i en sannhetstabell med n innganger, i binær telleorden (000, 001, 010 …).
export function sannhetstabell(antall: number): Bit[][] {
  return Array.from({ length: 2 ** antall }, (_, rad) =>
    Array.from({ length: antall }, (_, k) => ((rad >> (antall - 1 - k)) & 1) as Bit),
  );
}

// Bitene i en tekst med 0 og 1, for eksempel "1010". Andre tegn gir 0.
export function tilBits(tekst: string): Bit[] {
  return tekst.split("").map(tegn => (tegn === "1" ? 1 : 0));
}

export function tallUtenFortegn(bits: Bit[]): number {
  return bits.reduce<number>((sum, bit) => sum * 2 + bit, 0);
}

// Verdien med to's komplement: fortegnsbiten har vekt −2^(n−1).
export function tallMedFortegn(bits: Bit[]): number {
  const utenFortegn = tallUtenFortegn(bits);
  return bits[0] === 1 ? utenFortegn - 2 ** bits.length : utenFortegn;
}

// Heksadesimal skrivemåte. Hvert siffer er fire bit.
export function tilHex(bits: Bit[]): string {
  const siffer = Math.ceil(bits.length / 4);
  return tallUtenFortegn(bits).toString(16).toUpperCase().padStart(siffer, "0");
}

// Bitvis AND eller OR av to bitmønstre med samme lengde. Hver bitposisjon behandles for seg.
export function bitvis(port: "AND" | "OR", a: Bit[], b: Bit[]): Bit[] {
  return a.map((bit, i) => portUt(port, bit, b[i]));
}

export type Addisjon = {
  sum: Bit[]; // resultatet med samme antall bit som inngangene
  baerInn: Bit[]; // bærtallet som går inn i hver posisjon
  baerUt: Bit; // bærtallet ut av den mest signifikante biten
  fortegnsOverflyt: boolean; // to tall med samme fortegn gir et resultat med motsatt fortegn
};

// Binær addisjon sifre for sifre, fra høyre. Hver posisjon regner a + b + bærtall inn.
export function addisjon(a: Bit[], b: Bit[]): Addisjon {
  const n = a.length;
  const sum: Bit[] = new Array<Bit>(n);
  const baerInn: Bit[] = new Array<Bit>(n);
  let baer: number = 0;
  for (let i = n - 1; i >= 0; i--) {
    baerInn[i] = baer as Bit;
    const total = a[i] + b[i] + baer;
    sum[i] = (total % 2) as Bit;
    baer = total >> 1;
  }
  const fortegnsOverflyt = n > 0 && a[0] === b[0] && sum[0] !== a[0];
  return { sum, baerInn, baerUt: baer as Bit, fortegnsOverflyt };
}

// Én kolonne i binær addisjon, regnet fra høyre. Den viser a, b, bærtallet inn, summen og bærtallet ut til venstre.
export type Kolonne = { posisjon: number; a: Bit; b: Bit; baerInn: Bit; sum: Bit; baerUt: Bit };

export function addisjonKolonner(a: Bit[], b: Bit[]): Kolonne[] {
  const res = addisjon(a, b);
  const n = a.length;
  return Array.from({ length: n }, (_, posisjon) => {
    const i = n - 1 - posisjon;
    return {
      posisjon,
      a: a[i],
      b: b[i],
      baerInn: res.baerInn[i],
      sum: res.sum[i],
      baerUt: i === 0 ? res.baerUt : res.baerInn[i - 1],
    };
  });
}

// Halvadderen fra D22 oppgave 4 og 5: fire NAND-porter og én inverter. g1 er NAND(A, B), og D er inverteren på g1.
// C = A XOR B (summen), og D = A AND B (bærtallet).
export type Halvadderer = { g1: Bit; g2: Bit; g3: Bit; c: Bit; d: Bit };

export function halvadderer(a: Bit, b: Bit): Halvadderer {
  const g1 = portUt("NAND", a, b);
  const g2 = portUt("NAND", a, g1);
  const g3 = portUt("NAND", g1, b);
  const c = portUt("NAND", g2, g3);
  const d = inverter(g1);
  return { g1, g2, g3, c, d };
}

// Sum av produkter. Hver rad der utgangen er 1 gir et produkt.
// En variabel står uten strek når den er 1 på raden, og med strek når den er 0.
export type Literal = { variabel: number; positiv: boolean };

export function produkter(utgang: Bit[], antall: number): Literal[][] {
  return sannhetstabell(antall)
    .filter((_, rad) => utgang[rad] === 1)
    .map(rad => rad.map((verdi, variabel) => ({ variabel, positiv: verdi === 1 })));
}

// Uttrykket regnes ut fra produktene, og ikke fra tabellen. Da kan vi sjekke at uttrykket gir det tabellen sier.
export function evaluerSop(produktene: Literal[][], rad: Bit[]): Bit {
  return produktene.some(produkt => produkt.every(l => (rad[l.variabel] === 1) === l.positiv)) ? 1 : 0;
}

export function sumAvProdukterTekst(navn: string[], utgang: Bit[]): string {
  if (utgang.length > 0 && utgang.every(verdi => verdi === 1)) return "1";
  const produktene = produkter(utgang, navn.length);
  if (produktene.length === 0) return "0";
  return produktene
    .map(produkt => produkt.map(l => (l.positiv ? navn[l.variabel] : navn[l.variabel] + STREK)).join(""))
    .join(" + ");
}
