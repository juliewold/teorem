// Forelesning 4: steg for simuleringene. Rene funksjoner uten React, så de kan kjøres og kontrolleres.
// Hver simulering lager en liste med steg. Et steg har: line (aktiv pseudokodelinje), nxt (neste hopp),
// eq (overskrift i den gule boksen), txt, cond, vars ([navn, verdi, farge]), counters ([navn, verdi]),
// og fig (tilstanden til figuren i steget).
// Pseudokoden er lysarkets (forelesn04_kort.pdf). Navn og linjenumre er de samme som på lysarkene.

import type { CodeLine, NextLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";

export type Var4 = readonly [name: string, value: string | number, key: string];
export type Step4<F> = {
  line: string | null;
  nxt: NextLine[];
  eq: string;
  txt: string;
  cond: string;
  vars: Var4[];
  counters: (readonly [name: string, value: number])[];
  final?: boolean;
  fig: F;
};
/** Et steg i en simulering. Det som ikke er oppgitt, er tomt. */
const step = <F>(o: Pick<Step4<F>, "fig"> & Partial<Step4<F>>): Step4<F> => ({ line: null, nxt: [], eq: "", txt: "", cond: "", vars: [], counters: [], ...o });

// Markup i den gule boksen, slik som i Insertion-Sort (forelesning 1): {{K:v}} er en verdi-firkant i farge K,
// {{pK:v}} er en indeks-pille i farge K. Som i variabelpanelet er p, q, r, i, j og k piller, og x, n og key er firkanter.
// Farger: b nøytral, g grønn (på sin plass), x rosa (pivot), i blå (lav del), key lilla (høy del), j oransje (flyttes).
const ix = (k: string, v: string | number) => `{{p${k}:${v}}}`;
const vb = (k: string, v: string | number) => `{{${k}:${v}}}`;

// ============ Kodelinjer (lysarkene, sider 41, 129, 141, 157–162) ============

export const CS_CODE: CodeLine[] = [
  { hdr: true, t: "COUNTING-SORT(A, n, k)" },
  { n: "1", ln: 1, t: "new: B[1 : n], C[0 : k]", m: "Ny tabell B for resultatet, og ny teller-tabell C med én plass for hver verdi 0…k." },
  { n: "2", ln: 2, t: "for i = 0 to k", m: "Gå gjennom alle mulige verdier." },
  { n: "3", ln: 3, t: "  C[i] = 0", m: "Ingen elementer er talt ennå." },
  { n: "4", ln: 4, t: "for j = 1 to n", m: "Gå gjennom alle elementene i A." },
  { n: "5", ln: 5, t: "  C[A[j]] = C[A[j]] + 1", m: "Tell ett til for verdien A[j]." },
  { n: "6", ln: 6, t: "for i = 1 to k", m: "Gjør tellerne om til akkumulerte summer." },
  { n: "7", ln: 7, t: "  C[i] = C[i] + C[i − 1]", m: "C[i] blir antall elementer ≤ i. Det er siste plass for verdi i i B." },
  { n: "8", ln: 8, t: "for j = n downto 1", m: "Gå baklengs gjennom A. Det gjør algoritmen stabil." },
  { n: "9", ln: 9, t: "  B[C[A[j]]] = A[j]", m: "Legg A[j] på den siste ledige plassen for verdien sin." },
  { n: "10", ln: 10, t: "  C[A[j]] = C[A[j]] − 1", m: "Neste element med samme verdi havner én plass lenger til venstre." },
  { n: "11", ln: 11, t: "return B", m: "B er den sorterte tabellen." }
];

export const RX_CODE: CodeLine[] = [
  { hdr: true, t: "RADIX-SORT(A, n, d)" },
  { n: "1", ln: 1, t: "for i = 1 to d", m: "Gå gjennom sifrene, fra det minste (i = 1) til det største (i = d)." },
  { n: "2", ln: 2, t: "  sort A[1 : n] on digit i", m: "Sorter hele tall etter siffer i. Sorteringen må være stabil." }
];

// Feilvariantene fra lysarkene (side 225 og 235): sorteringen går fra høyre, eller er ustabil.
export const RX_CODE_FEIL: CodeLine[] = [
  { hdr: true, t: "RADIX-SORT (feil retning)" },
  { n: "1", ln: 1, t: "for i = d downto 1", m: "Feil retning: starter med det viktigste sifferet." },
  { n: "2", ln: 2, t: "  sort A[1 : n] on digit i", m: "Sorter hele tall etter siffer i." }
];
export const RX_CODE_USTABIL: CodeLine[] = [
  { hdr: true, t: "RADIX-SORT (ustabil subrutine)" },
  { n: "1", ln: 1, t: "for i = 1 to d", m: "Riktig retning." },
  { n: "2", ln: 2, t: "  sort A on digit i (unstable)", m: "Subrutinen er ikke stabil." }
];

export const BK_CODE: CodeLine[] = [
  { hdr: true, t: "BUCKET-SORT(A, n)" },
  { n: "1", ln: 1, t: "new: B[0 : n − 1]", m: "n bøtter, nummerert fra 0." },
  { n: "2", ln: 2, t: "for i = 0 to n − 1", m: "Gå gjennom alle bøttene." },
  { n: "3", ln: 3, t: "  make B[i] an empty list", m: "Hver bøtte starter tom." },
  { n: "4", ln: 4, t: "for i = 1 to n", m: "Gå gjennom alle elementene i A." },
  { n: "5", ln: 5, t: "  add A[i] to B[⌊n · A[i]⌋]", m: "Bøtteindeksen regnes ut av verdien. Tallene er i [0, 1)." },
  { n: "6", ln: 6, t: "for i = 0 to n − 1", m: "Gå gjennom bøttene én gang til." },
  { n: "7", ln: 7, t: "  sort list B[i]", m: "Bruk Insertion-Sort. Forventet lengde for B[i] er O(1)." },
  { n: "8", ln: 8, t: "concatenate B[0] … B[n − 1]", m: "Les ut bøttene i rekkefølge. Da er alt sortert." },
  { n: "9", ln: 9, t: "return the resulting list", m: "Ferdig sortert liste." }
];

export const RS_CODE: CodeLine[] = [
  { hdr: true, t: "RS(A, p, r, i)" },
  { n: "1", ln: 1, t: "if p == r", m: "Bare ett element: det må være det vi leter etter." },
  { n: "2", ln: 2, t: "  return A[p]", m: "" },
  { n: "3", ln: 3, t: "q = Rand-Partition(A, p, r)", m: "Tilfeldig pivot, og delen rundt pivot. Samme som i Quicksort." },
  { n: "4", ln: 4, t: "k = q − p + 1", m: "Pivots rang i delarrayet A[p : r]." },
  { n: "5", ln: 5, t: "if i == k", m: "Pivot er det vi leter etter." },
  { n: "6", ln: 6, t: "  return A[q]", m: "" },
  { n: "7", ln: 7, t: "elseif i < k", m: "Det vi leter etter er minst pivot, så det er i venstre del." },
  { n: "8", ln: 8, t: "  return RS(A, p, q − 1, i)", m: "Fortsett bare i venstre del. Høyre del forkastes." },
  { n: "9", ln: 9, t: "else return RS(A, q + 1, r, i − k)", m: "Fortsett bare i høyre del. Rangen må trekkes fra med k elementer." }
];

// Select, slik lysarkene viser den (s. 88–110), med Partition-Around (s. 86).
export const SELECT_CODE: CodeLine[] = [
  "while (r − p + 1) mod 5 ≠ 0",
  "  for j = p + 1 to r",
  "    if A[p] > A[j]",
  "      exchange A[p] with A[j]",
  "  if i == 1",
  "    return A[p]",
  "  p = p + 1",
  "  i = i − 1",
  "g = (r − p + 1)/5",
  "for j = p to p + g − 1",
  "  sort A[j + (0…4) · g] in place",
  "x = Select(A, p + 2g, p + 3g − 1, ⌈g/2⌉)",
  "q = Partition-Around(A, p, r, x)",
  "k = q − p + 1",
  "if i == k",
  "  return A[q]",
  "elseif i < k",
  "  return Select(A, p, q − 1, i)",
  "else return Select(A, q + 1, r, i − k)"
].map((t, i) => ({ n: String(i + 1), ln: i + 1, t }));

// ============ 1. Sorteringsgrensen: beslutningstre for n = 3 (statisk) ============

// Input er ⟨4, 9, 2⟩. Treet har én node per sammenligning og ett løv per rekkefølge.
// Ett løv er en sortert rekkefølge av indeksene (1-basert), slik at løv [3,1,2] betyr A[3] ≤ A[1] ≤ A[2].
export const LB_A = [4, 9, 2];
type LbNode = { kind: "cmp"; a: number; b: number; yes: string; no: string } | { kind: "leaf"; order: number[] };
export const LB_NODES: Record<string, LbNode> = {
  root: { kind: "cmp", a: 1, b: 2, yes: "L", no: "R" },
  L: { kind: "cmp", a: 2, b: 3, yes: "LL", no: "LR" },
  LL: { kind: "leaf", order: [1, 2, 3] },
  LR: { kind: "cmp", a: 1, b: 3, yes: "LRL", no: "LRR" },
  LRL: { kind: "leaf", order: [1, 3, 2] },
  LRR: { kind: "leaf", order: [3, 1, 2] },
  R: { kind: "cmp", a: 1, b: 3, yes: "RL", no: "RR" },
  RL: { kind: "leaf", order: [2, 1, 3] },
  RR: { kind: "cmp", a: 2, b: 3, yes: "RRL", no: "RRR" },
  RRL: { kind: "leaf", order: [2, 3, 1] },
  RRR: { kind: "leaf", order: [3, 2, 1] }
};

// ============ 2. Randomized-Select: én side per steg ============

// Input ⟨5, 2, 4, 1, 3⟩, i = 4. Tilfeldige valg er faste: Random(1,5) = 2, Random(3,5) = 4, Random(3,4) = 3.
export const RS_A = [5, 2, 4, 1, 3];
export const RS_I = 4;
export const RS_SEEDS = [2, 4, 3];

/** pivot, j, le (≤ pivot) og gt (> pivot) er plasser i A[p..r]. done står på sin endelige plass, og drop og dropSide er forkastet. */
export type RsView = {
  arr: number[]; p?: number; r?: number; i: number;
  pivot?: number; j?: number; le: number[]; gt: number[]; done?: number;
  swap?: readonly [number, number]; drop: number[]; dropSide: number[];
};
export function rsSteps(A0 = RS_A, i0 = RS_I, seeds = RS_SEEDS) {
  const A = A0.slice();
  const out: Step4<RsView>[] = [];
  let seedPos = 0;
  const push = (o: Parameters<typeof step<RsView>>[0]) => out.push(step(o));
  const mk = (p: number | undefined, r: number | undefined, i: number, extra: Partial<RsView>): RsView => ({ arr: A.slice(), p, r, i, le: [], gt: [], drop: [], dropSide: [], ...extra });
  const varsOf = (p: number, r: number, i: number, q: number | null, k: number | null, extra: Var4[] = []) => {
    const v: Var4[] = [["p", p, "p"], ["r", r, "r"], ["i", i, "i"]];
    if (q !== null) v.push(["q", q, "q"]);
    if (k !== null) v.push(["k", k, "k"]);
    return [...v, ...extra];
  };

  function rec(p: number, r: number, i: number, depth: number): number {
    // Hvert kall: linje 1
    push({
      line: "1",
      // Bare den grenen som faktisk tas vises, slik som i Insertion-Sort (lysark 1): grønn ved sann, rød ved usann.
      nxt: p === r ? [{ n: "2", c: "ja", tag: "sant → return" }] : [{ n: "3", c: "nei", tag: "usant → partisjonér" }],
      eq: `${ix('p', p)} == ${ix('r', r)}?`,
      txt: p === r ? "Bare ett element igjen. Det må være det vi leter etter." : `Mer enn ett element. Vi fortsetter.`,
      cond: p === r ? "Ja" : "Nei",
      vars: varsOf(p, r, i, null, null),
      counters: [["Kall", depth + 1]],
      fig: mk(p, r, i, { drop: dropOf(p, r) })
    });
    if (p === r) {
      push({
        line: "2", eq: `return A[${ix('p', p)}] = ${vb('g', A[p - 1])}`,
        txt: `Det ${ix('i', i)}. minste elementet er ${vb('g', A[p - 1])}.`,
        vars: varsOf(p, r, i, null, null), counters: [["Kall", depth + 1]],
        fig: mk(p, r, i, { done: p, drop: dropOf(p, r) })
      });
      return A[p - 1];
    }

    // Rand-Partition: velg tilfeldig indeks, bytt med A[r], partisjoner
    const pick = seeds[seedPos++];
    push({
      line: "3", eq: `Random(${ix('p', p)}, ${ix('r', r)}) = ${ix('x', pick)}   ⇒   pivot = A[${ix('x', pick)}] = ${vb('x', A[pick - 1])}`,
      txt: `Det tilfeldige valget er indeks ${ix('x', pick)}. Pivot skal stå på plass ${ix('r', r)} før partisjonen.`,
      vars: varsOf(p, r, i, null, null, [["x", A[pick - 1], "x"]]), counters: [["Kall", depth + 1]],
      fig: mk(p, r, i, { pivot: pick, drop: dropOf(p, r) })
    });
    if (pick !== r) {
      [A[pick - 1], A[r - 1]] = [A[r - 1], A[pick - 1]];
      push({
        line: "3", eq: `bytt A[${ix('r', r)}] med A[${ix('x', pick)}]`,
        txt: `Pivot ${vb('x', A[r - 1])} står nå på plass ${ix('r', r)}. Partisjonen er den samme som i Quicksort.`,
        vars: varsOf(p, r, i, null, null, [["x", A[r - 1], "x"]]), counters: [["Kall", depth + 1]],
        fig: mk(p, r, i, { pivot: r, swap: [pick, r], drop: dropOf(p, r) })
      });
    }
    const x = A[r - 1];
    let ip = p - 1;
        for (let j = p; j <= r - 1; j++) {
      const yes = A[j - 1] <= x;
      push({
        line: "3", eq: `A[${ix('j', j)}] = ${vb('j', A[j - 1])} ≤ ${vb('x', x)}?`,
        txt: yes ? `Ja. ${vb('j', A[j - 1])} hører til den lave delen.` : `Nei. ${vb('j', A[j - 1])} er større enn pivot, og blir værende til høyre.`,
        cond: yes ? "Ja" : "Nei",
        vars: varsOf(p, r, i, null, null, [["x", x, "x"], ["j", j, "j"]]), counters: [["Kall", depth + 1]],
        fig: mk(p, r, i, { pivot: r, j, le: rangeOf(p, ip), gt: rangeOf(ip + 1, j - 1), drop: dropOf(p, r) })
      });
      if (yes) {
        ip++;
        if (ip !== j) {
          [A[ip - 1], A[j - 1]] = [A[j - 1], A[ip - 1]];
          push({
            line: "3", eq: `bytt A[${ix('b', ip)}] med A[${ix('j', j)}]`,
            txt: `Den lave delen vokser. ${vb('i', A[ip - 1])} flyttes til venstre.`,
            vars: varsOf(p, r, i, null, null, [["x", x, "x"], ["j", j, "j"]]), counters: [["Kall", depth + 1]],
            fig: mk(p, r, i, { pivot: r, j, swap: [ip, j], le: rangeOf(p, ip), gt: rangeOf(ip + 1, j), drop: dropOf(p, r) })
          });
        }
      }
    }
    // Pivot på sin plass
    const q = ip + 1;
    if (q !== r) {
      [A[q - 1], A[r - 1]] = [A[r - 1], A[q - 1]];
      push({
        line: "3", eq: `bytt A[${ix('q', q)}] med A[${ix('r', r)}]`,
        txt: `Pivot ${vb('g', x)} står på sin endelige plass ${ix('q', q)}. Alle til venstre er mindre, og alle til høyre er større.`,
        vars: varsOf(p, r, i, q, null, [["x", x, "x"]]), counters: [["Kall", depth + 1]],
        fig: mk(p, r, i, { done: q, swap: [q, r], le: rangeOf(p, q - 1), gt: rangeOf(q + 1, r), drop: dropOf(p, r) })
      });
    }
    const k = q - p + 1;
    push({
      line: "4", eq: `${ix('k', k)} = ${ix('q', q)} − ${ix('p', p)} + 1`,
      txt: `Pivot er det ${ix('k', k)}. minste i A[${ix('p', p)} : ${ix('r', r)}].`,
      vars: varsOf(p, r, i, q, k), counters: [["Kall", depth + 1]],
      fig: mk(p, r, i, { done: q, le: rangeOf(p, q - 1), gt: rangeOf(q + 1, r), drop: dropOf(p, r) })
    });
    if (i === k) {
      push({
        line: "5", nxt: [{ n: "6", c: "ja", tag: "ja → return" }], eq: `${ix('i', i)} == ${ix('k', k)}?`,
        txt: `Pivot er det vi leter etter.`, cond: "Ja", vars: varsOf(p, r, i, q, k), counters: [["Kall", depth + 1]],
        fig: mk(p, r, i, { done: q, drop: dropOf(p, r) })
      });
      push({
        line: "6", eq: `return A[${ix('q', q)}] = ${vb('g', A[q - 1])}`, txt: `Svaret er ${vb('g', A[q - 1])}.`,
        vars: varsOf(p, r, i, q, k), counters: [["Kall", depth + 1]],
        fig: mk(p, r, i, { done: q, drop: dropOf(p, r) })
      });
      return A[q - 1];
    }
    push({
      line: "5", nxt: [{ n: "7", c: "nei", tag: "nei → sjekk venstre" }], eq: `${ix('i', i)} == ${ix('k', k)}?`,
      txt: `Nei. ${ix('i', i)} er ikke ${ix('k', k)}.`, cond: "Nei", vars: varsOf(p, r, i, q, k), counters: [["Kall", depth + 1]],
      fig: mk(p, r, i, { done: q, le: rangeOf(p, q - 1), gt: rangeOf(q + 1, r), drop: dropOf(p, r) })
    });
    if (i < k) {
      push({
        line: "7", nxt: [{ n: "8", c: "ja", tag: "ja → venstre" }], eq: `${ix('i', i)} < ${ix('k', k)}?`,
        txt: `Det vi leter etter er mindre enn pivot. Vi fortsetter i venstre del A[${ix('p', p)} : ${ix('r', q - 1)}], og høyre del forkastes.`,
        cond: "Ja", vars: varsOf(p, r, i, q, k), counters: [["Kall", depth + 1]],
        fig: mk(p, r, i, { done: q, le: rangeOf(p, q - 1), gt: rangeOf(q + 1, r), drop: dropOf(p, r), dropSide: rangeOf(q + 1, r) })
      });
      return rec(p, q - 1, i, depth + 1);
    }
    push({
      line: "7", nxt: [{ n: "9", c: "nei", tag: "nei → else" }], eq: `${ix('i', i)} < ${ix('k', k)}?`,
      txt: `Nei. ${ix('i', i)} er større enn ${ix('k', k)}, så svaret ligger i høyre del.`,
      cond: "Nei", vars: varsOf(p, r, i, q, k), counters: [["Kall", depth + 1]],
      fig: mk(p, r, i, { done: q, le: rangeOf(p, q - 1), gt: rangeOf(q + 1, r), drop: dropOf(p, r) })
    });
    const i2 = i - k;
    push({
      line: "9", nxt: [], eq: `${ix('i', i)} − ${ix('k', k)} = ${ix('i', i2)}`,
      txt: `Pivot og de ${ix('k', k)} minste forkastes. Rangen går fra ${ix('i', i)} til ${ix('i', i2)} i høyre del A[${ix('p', q + 1)} : ${ix('r', r)}].`,
      cond: "", vars: varsOf(q + 1, r, i2, q, k), counters: [["Kall", depth + 1]],
      fig: mk(q + 1, r, i2, { done: q, le: rangeOf(p, q - 1), gt: rangeOf(q + 1, r), drop: dropOf(q + 1, r), dropSide: rangeOf(p, q - 1) })
    });
    return rec(q + 1, r, i2, depth + 1);
  }

  // Forkastede deler: alt utenfor [p, r] er forkastet. Hvis vi går til høyre eller venstre, forkastes den andre delen i steget.
  function dropOf(p: number, r: number) {
    const d: number[] = [];
    for (let t = 1; t <= A.length; t++) if (t < p || t > r) d.push(t);
    return d;
  }
  function rangeOf(a: number, b: number) {
    const d: number[] = [];
    for (let t = a; t <= b; t++) d.push(t);
    return d;
  }

  push({
    line: null, eq: `RS(A, ${ix('p', 1)}, ${ix('r', A.length)}, ${ix('i', i0)}):   finn det ${ix('i', i0)}. minste tallet`,
    txt: `Vi søker i hele arrayet. Svaret blir det tallet vi returnerer.`,
    vars: [["p", 1, "p"], ["r", A.length, "r"], ["i", i0, "i"]], counters: [["Kall", 1]],
    fig: mk(1, A.length, i0, {})
  });
  const result = rec(1, A.length, i0, 0);
  // Siste steg: Ferdig. Det algoritmen skulle finne er rang i0 i hele A. Den lokale rangen i siste delarray kan være en annen.
  const last = out[out.length - 1];
  const lokal = last.fig.i;
  // Figuren viser hele arrayet, med svaret grønt, og ingen pekere (p og r gjelder bare det siste delarrayet).
  const svarPos = A.indexOf(result) + 1;
  Object.assign(last, {
    final: true,
    eq: `Det ${ix('i', i0)}. minste tallet er ${vb('g', result)}`,
    txt: lokal === i0 ? `Svaret er ${vb('g', result)}.` : `I siste delarray var den lokale rangen ${ix('i', lokal)}. Svaret gjelder hele A, så det er ${vb('g', result)} som returneres.`,
    vars: [["i", i0, "i"]],
    fig: mk(undefined, undefined, i0, { done: svarPos })
  });
  return out;
}

export const RS_STEPS = rsSteps();

// ============ 3. Counting-Sort: A, C og B ============

// Input A = ⟨2, 0, 2, 3, 0, 1⟩, k = 3. Like verdier har identitetsmarkører som på lysarkene (2, 2′; 0, 0′).
export const CS_A = [2, 0, 2, 3, 0, 1];
export const CS_K = 3;
export const CS_MARK = ["", "", "′", "", "′", ""];

/** jA er plassen vi leser i A, cIdx er ruten i C, og pos er plassen i B. */
export type CsView = {
  A: number[]; mark: string[]; C: number[]; B: ({ v: number; mark: string } | null)[];
  jA?: number; cIdx?: number; cArrow?: boolean; pos?: number; bActive?: number; done?: boolean;
};
export function csSteps(A0 = CS_A, k = CS_K) {
  const n = A0.length;
  const A = A0.slice();
  const out: Step4<CsView>[] = [];
  const C: number[] = new Array(k + 1).fill(0);
  const B: CsView["B"] = new Array(n).fill(null);
  const push = (o: Parameters<typeof step<CsView>>[0]) => out.push(step(o));
  const fig = (o: Partial<CsView> = {}): CsView => ({ A: A.slice(), mark: CS_MARK.slice(), C: C.slice(), B: B.slice(), ...o });
  const vars = (extra: Var4[] = []): Var4[] => [["n", n, "n"], ["k", k, "k"], ...extra];

  push({
    line: "1", eq: `C[${ix('C', 0)} : ${ix('C', k)}] = ${vb('C', 0)},   B[${ix('B', 1)} : ${ix('B', n)}] er tom`,
    txt: `Vi lager en teller-tabell C med en plass for hver verdi ${vb('C', 0)} til ${ix('k', k)}, og en tom tabell B for resultatet.`,
    vars: vars(), counters: [],
    fig: fig()
  });

  push({
    line: "3", eq: `C[${ix('C', 0)} : ${ix('C', k)}] = ${vb('C', 0)}`, txt: "Alle tellerne starter på null.",
    vars: vars(), counters: [], fig: fig()
  });

  // Telling
  for (let j = 1; j <= n; j++) {
    const v = A[j - 1];
    const before = C[v];
    C[v] = before + 1;
    push({
      line: "5", eq: `C[A[{{pj:${j}}}]] = C[{{pC:${v}}}] = {{C:${before}}} + 1 = {{C:${C[v]}}}`,
      txt: `Verdien {{A:${v}}} har nå talt {{C:${C[v]}}} gang${C[v] === 1 ? "" : "er"} så langt.`,
      vars: vars([["j", j, "j"], ["A[j]", v, "A"]]), counters: [["Talt", j]],
      fig: fig({ jA: j, cIdx: v, cArrow: true })
    });
  }

  // Kumulering
  for (let i = 1; i <= k; i++) {
    const before = C[i];
    C[i] = C[i] + C[i - 1];
    push({
      line: "7", eq: `C[{{pi:${i}}}] = {{C:${before}}} + {{C:${C[i - 1]}}} = {{C:${C[i]}}}`,
      txt: `C[{{pi:${i}}}] er nå antall elementer ≤ {{pi:${i}}}. Det er den siste plassen for verdi {{pi:${i}}} i B.`,
      vars: vars([["i", i, "i"]]), counters: [["Talt", n]],
      fig: fig({ cIdx: i })
    });
  }

  // Plassering baklengs
  let placed = 0;
  for (let j = n; j >= 1; j--) {
    const v = A[j - 1];
    const pos = C[v];
    B[pos - 1] = { v, mark: CS_MARK[j - 1] };
    push({
      line: "9", eq: `B[C[A[{{pj:${j}}}]]] = B[{{pC:${v}}}] = B[{{pB:${pos}}}] = {{A:${v}${CS_MARK[j - 1]}}}`,
      txt: `Element {{pj:${j}}} har verdi {{A:${v}${CS_MARK[j - 1]}}}, og legges på plass {{pB:${pos}}} i B.`,
      vars: vars([["j", j, "j"], ["A[j]", v, "A"], ["C[A[j]]", pos, "C"]]), counters: [["Plassert", placed + 1]],
      fig: fig({ jA: j, cIdx: v, pos, bActive: pos, cArrow: true })
    });
    C[v] = C[v] - 1;
    placed++;
    push({
      line: "10", eq: `C[A[{{pj:${j}}}]] = C[{{pC:${v}}}] = {{C:${C[v] + 1}}} − 1 = {{C:${C[v]}}}`,
      txt: `Neste plass for verdi {{A:${v}}} er nå {{pB:${C[v]}}}. Den brukes av neste {{A:${v}}} som plasseres.`,
      vars: vars([["j", j, "j"], ["A[j]", v, "A"], ["C[A[j]]", C[v], "C"]]), counters: [["Plassert", placed]],
      fig: fig({ jA: j, cIdx: v, cArrow: true })
    });
  }

  push({
    line: "11", final: true, eq: `B = ⟨${B.map(x => x && vb('g', x.v + x.mark)).join(", ")}⟩`,
    txt: "Algoritmen har sortert A. Hver verdi ble plassert én gang, og like verdier står i samme rekkefølge som i A.",
    vars: vars(), counters: [["Plassert", n]],
    fig: fig({ done: true })
  });
  return out;
}

export const CS_STEPS = csSteps();

// ============ 4. Radix-Sort: hele tall flyttes, aktivt siffer markeres ============

// Input ⟨457, 329, 451, 839⟩. 457 og 451 har samme første to siffer, så stabilitet må til for å skille dem.
export const RX_A = [457, 329, 451, 839];

// Stabil sortering etter siffer d (1 = enere). Like siffer beholder rekkefølgen fra input.
export function digitOf(v: number, d: number) { return Math.floor(v / Math.pow(10, d - 1)) % 10; }

export function stableByDigit(arr: readonly number[], d: number) {
  const buckets: number[][] = Array.from({ length: 10 }, () => []);
  arr.forEach(v => buckets[digitOf(v, d)].push(v));
  return buckets.flat();
}

// Ustabil variant: like siffer snus (for å vise hva som går galt uten stabilitet).
export function unstableByDigit(arr: readonly number[], d: number) {
  const out = stableByDigit(arr, d);
  const res: number[] = [];
  let i = 0;
  while (i < out.length) {
    let j = i;
    while (j < out.length && digitOf(out[j], d) === digitOf(out[i], d)) j++;
    res.push(...out.slice(i, j).reverse());
    i = j;
  }
  return res;
}

/** ties er tallene som har likt siffer i denne runden. */
export type RxView = { rowIn: number[]; rowOut?: number[]; digit?: number; passLabel: string; ties: number[]; sorted?: boolean };
export function rxSteps(variant: "riktig" | "feil_retning" | "ustabil") {
  // variant: "riktig" (LSD, stabil), "feil_retning" (MSD-rekkefølge d..1), "ustabil" (LSD, ustabil sortering)
  const A = RX_A.slice();
  const out: Step4<RxView>[] = [];
  const digits = variant === "feil_retning" ? [3, 2, 1] : [1, 2, 3];
  const sortFn = variant === "ustabil" ? (arr: number[], d: number) => (d === 2 ? unstableByDigit(arr, d) : stableByDigit(arr, d)) : stableByDigit;
  const push = (o: Parameters<typeof step<RxView>>[0]) => out.push(step(o));
  const dname: Record<number, string> = { 1: "enere", 2: "tiere", 3: "hundrere" };

  push({
    line: "1", eq: `A = ⟨${A.map(v => vb('b', v)).join(", ")}⟩`,
    txt: variant === "feil_retning" ? "Feil variant: vi sorterer fra venstre siffer mot høyre." : "Vi sorterer etter ett siffer om gangen, fra det minste.",
    vars: [["n", A.length, "n"], ["d", 3, "d"]], counters: [],
    fig: { rowIn: A.slice(), passLabel: "Start", ties: [] }
  });

  let cur = A.slice();
  for (const d of digits) {
    const outArr = sortFn(cur, d);
    // Vis hvilke tall som har samme siffer (ties) og hvilket siffer som sorteres på
    const digs = cur.map(v => digitOf(v, d));
    const tieVals = cur.filter(v => cur.some(w => w !== v && digitOf(w, d) === digitOf(v, d)));
    push({
      line: "1", eq: `Sorter på ${dname[d]} (siffer ${ix('i', d)}):   ${cur.map((v, idx) => `${vb('b', v)}→${vb('i', digs[idx])}`).join(",  ")}`,
      txt: tieVals.length ? `${tieVals.map(v => vb('b', v)).join(" og ")} har samme siffer. Stabil sortering beholder rekkefølgen mellom dem.` : `Alle tall har ulikt siffer her, så rekkefølgen er klar.`,
      vars: [["i", d, "i"]], counters: [["Siffer", d]],
      fig: { rowIn: cur.slice(), digit: d, passLabel: `Siffer ${d}`, ties: tieVals.slice() }
    });
    push({
      line: "2", eq: `Ny rekkefølge: ⟨${outArr.map(v => vb('b', v)).join(", ")}⟩`,
      txt: variant === "ustabil" && d === 2 ? "Ustabil sortering snudde rekkefølgen mellom like sifre. Det ble feil." : "Resultatet etter denne runden.",
      vars: [["i", d, "i"]], counters: [["Siffer", d]],
      fig: { rowIn: cur.slice(), rowOut: outArr.slice(), digit: d, passLabel: `Etter siffer ${d}`, ties: [] }
    });
    cur = outArr;
  }

  const sortedOK = cur.every((v, idx, arr) => idx === 0 || arr[idx - 1] <= v);
  push({
    line: null, eq: `Resultat: ⟨${cur.map(v => vb(sortedOK ? 'g' : 'b', v)).join(", ")}⟩`,
    txt: variant === "riktig" ? `Algoritmen har sortert etter alle tre siffer. Stabiliteten gjorde at ${vb('b', 451)} og ${vb('b', 457)} er i riktig rekkefølge.` : sortedOK ? "Denne varianten ga riktig resultat for dette eksemplet." : "Algoritmen har ikke sortert tallene, så svaret er feil.",
    vars: [], counters: [],
    fig: { rowIn: cur.slice(), rowOut: cur.slice(), passLabel: "Resultat", ties: [], sorted: sortedOK }
  });
  // Siste steg er Ferdig. Den aktive linjen er den siste sorteringen, som før.
  Object.assign(out[out.length - 1], { final: true, line: "2" });
  return out;
}

export const RX_STEPS = rxSteps("riktig");
export const RX_STEPS_FEIL = rxSteps("feil_retning");
export const RX_STEPS_USTABIL = rxSteps("ustabil");

// ============ 5. Bucket-Sort: input → bøtte → sortering → resultat ============

export const BK_A = [0.78, 0.17, 0.39, 0.26, 0.72];

/** moving er tallet som legges i en bøtte, og sorting er bøtta som sorteres. */
export type BkView = {
  input: number[]; inputDone: number[]; B: number[][];
  moving?: { i: number; v: number; b: number };
  sorting?: { b: number; key: number; list: number[]; moved?: number };
  result?: number[];
};
export function bkSteps(A0 = BK_A) {
  const n = A0.length;
  const A = A0.slice();
  const out: Step4<BkView>[] = [];
  const B: number[][] = Array.from({ length: n }, () => []);
  const push = (o: Parameters<typeof step<BkView>>[0]) => out.push(step(o));
  const f2 = (v: number) => v.toFixed(2);
  const snapB = () => B.map(b => b.slice());
  const vars = (extra: Var4[] = []): Var4[] => [["n", n, "n"], ...extra];
  push({
    line: "1", eq: `B[${ix('B', 0)} : ${ix('B', n - 1)}] = tomme lister`, txt: `Vi lager ${vb('n', n)} bøtter, og hver dekker en del av intervallet [${vb('b', 0)}, ${vb('b', 1)}).`,
    vars: vars(), counters: [], fig: { input: A.slice(), inputDone: [], B: snapB() }
  });
  const inputDone: number[] = [];
  for (let i = 1; i <= n; i++) {
    const v = A[i - 1];
    const b = Math.floor(n * v);
    B[b].push(v);
    inputDone.push(i);
    push({
      line: "5", eq: `⌊${vb('n', n)} · A[${ix('i', i)}]⌋ = ⌊${vb('n', n)} · ${vb('i', f2(v))}⌋ = ⌊${vb('b', +(n * v).toFixed(2))}⌋ = ${ix('B', b)}`,
      txt: `${vb('i', f2(v))} legges i bøtte ${ix('B', b)}.`,
      vars: vars([["i", i, "i"], ["A[i]", f2(v), "A"], ["bøtte", b, "B"]]), counters: [["Fordelt", i]],
      fig: { input: A.slice(), inputDone: inputDone.slice(), B: snapB(), moving: { i, v, b } }
    });
  }
  // Sortering i bøttene med Insertion-Sort
  for (let b = 0; b < n; b++) {
    const list = B[b];
    if (list.length < 2) continue;
    const arr = list.slice();
    for (let t = 1; t < arr.length; t++) {
      const key = arr[t];
      let s = t - 1;
      while (s >= 0 && arr[s] > key) {
        arr[s + 1] = arr[s];
        s--;
        push({
          line: "7", eq: `key = ${vb('key', f2(key))}:   ${vb('j', f2(arr[s + 2]))} > ${vb('key', f2(key))}, så ${vb('j', f2(arr[s + 2]))} flyttes til høyre`,
          txt: `Bøtte ${ix('i', b)} sorteres. ${vb('key', f2(key))} skal stå foran ${vb('j', f2(arr[s + 2]))}.`,
          vars: vars([["i", b, "i"], ["key", f2(key), "key"]]), counters: [["Bøtte", b]],
          fig: { input: A.slice(), inputDone, B: snapB(), sorting: { b, key, list: arr.slice(), moved: s + 2 } }
        });
      }
      arr[s + 1] = key;
      B[b] = arr.slice();
      push({
        line: "7", eq: `key = ${vb('key', f2(key))} settes inn på plass ${ix('b', s + 2)} i bøtte ${ix('i', b)}`,
        txt: `Bøtte ${ix('i', b)} er nå ⟨${arr.map(v => vb('b', f2(v))).join(", ")}⟩.`,
        vars: vars([["i", b, "i"], ["key", f2(key), "key"]]), counters: [["Bøtte", b]],
        fig: { input: A.slice(), inputDone, B: snapB(), sorting: { b, key, list: arr.slice() } }
      });
    }
  }
  // Sammenslåing
  const result: number[] = [];
  for (let b = 0; b < n; b++) {
    result.push(...B[b]);
    push({
      line: "8", eq: B[b].length ? `B[${ix('B', b)}] = ⟨${B[b].map(v => vb('b', f2(v))).join(", ")}⟩   legges til` : `B[${ix('B', b)}] er tom`,
      txt: B[b].length ? `Vi legger til bøtte ${ix('B', b)} i resultatet.` : `Ingen verdier i bøtte ${ix('B', b)}.`,
      vars: vars([["bøtte", b, "B"]]), counters: [["Bøtter lest", b + 1]],
      fig: { input: A.slice(), inputDone, B: snapB(), result: result.slice() }
    });
  }
  push({
    line: "9", final: true, eq: `Resultat: ⟨${result.map(v => vb('g', f2(v))).join(", ")}⟩`,
    txt: `Bøttene er lest ut i rekkefølge, og alle ${vb('b', n)} tallene er sortert.`,
    vars: vars(), counters: [],
    fig: { input: A.slice(), inputDone, B: snapB(), result: result.slice() }
  });
  return out;
}

export const BK_STEPS = bkSteps();
