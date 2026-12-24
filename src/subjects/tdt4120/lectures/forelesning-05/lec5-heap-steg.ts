// Forelesning 5: steg for heap-simuleringene. Rene funksjoner uten React, så de kan kjøres og kontrolleres.
// Pseudokoden er lysarkets (forelesn05_kort.pdf, s. 118–213). Navn og linjenumre er de samme som på lysarkene.
// Hvert steg har: line (aktiv linje), nxt (neste hopp), eq (formel i gul boks), txt, cond, vars, counters og fig.
// Verdier og indekser i teksten får samme rolle som plassen har i figuren (cellRole og pillRole i lec5-farger.tsx),
// så en verdi har samme farge i figur, variabelpanel og gul boks.
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { cellRole, pillRole, type CellState } from "./lec5-farger";
import { step5, type Step5, type StepInput } from "./lec5-steg";

// ============ Kodelinjer ============

export const HEAPIFY_CODE: CodeLine[] = [
  { hdr: true, t: "MAX-HEAPIFY(A, i)" },
  { n: "1", ln: 1, t: "l = LEFT(i)", m: "Venstre barn av i ligger på plass 2i." },
  { n: "2", ln: 2, t: "r = RIGHT(i)", m: "Høyre barn av i ligger på plass 2i + 1." },
  { n: "3", ln: 3, t: "if l ≤ A.size and A[l] > A[i]", m: "Finnes venstre barn i heapen, og er det større enn forelderen?" },
  { n: "4", ln: 4, t: "  m = l", m: "Ja: det største så langt er venstre barn." },
  { n: "5", ln: 5, t: "else m = i", m: "Nei: forelderen er størst så langt." },
  { n: "6", ln: 6, t: "if r ≤ A.size and A[r] > A[m]", m: "Finnes høyre barn i heapen, og er det større enn det største så langt?" },
  { n: "7", ln: 7, t: "  m = r", m: "Ja: høyre barn er det største." },
  { n: "8", ln: 8, t: "if m ≠ i", m: "Er det største et barn? Da er heapegenskapen brutt." },
  { n: "9", ln: 9, t: "  exchange A[i] with A[m]", m: "Bytt forelderen med det største barnet." },
  { n: "10", ln: 10, t: "  MAX-HEAPIFY(A, m)", m: "Forelderen er nå på riktig plass. Det bytte barnet kan ha brutt heapen lenger ned, så vi fortsetter der." }
];

export const BUILD_CODE: CodeLine[] = [
  { hdr: true, t: "BUILD-MAX-HEAP(A, n)" },
  { n: "B1", ln: 1, t: "A.size = n", m: "Hele tabellen er med i heapen." },
  { n: "B2", ln: 2, t: "for i = ⌊n/2⌋ downto 1", m: "Gå baklengs fra den siste forelderen til roten. Bladene er allerede heaper." },
  { n: "B3", ln: 3, t: "  MAX-HEAPIFY(A, i)", m: "Gjør delen under i til en heap. Delene under i er allerede heaper." }
];

export const HEAPSORT_CODE: CodeLine[] = [
  { hdr: true, t: "HEAPSORT(A, n)" },
  { n: "H1", ln: 1, t: "BUILD-MAX-HEAP(A, n)", m: "Gjør hele tabellen om til en maks-heap." },
  { n: "H2", ln: 2, t: "for i = n downto 2", m: "Hent ut det største elementet én gang for hver plass, bakfra." },
  { n: "H3", ln: 3, t: "  exchange A[1] with A[i]", m: "Det største står på toppen. Flytt det til plass i." },
  { n: "H4", ln: 4, t: "  A.size = A.size − 1", m: "Plass i er ferdig sortert, så den er ikke lenger en del av heapen." },
  { n: "H5", ln: 5, t: "  MAX-HEAPIFY(A, 1)", m: "Det nye elementet på toppen kan være for lite. Heapify fra roten." }
];

export const PQ_CODE: CodeLine[] = [
  { hdr: true, t: "MAX-HEAP-INSERT(A, x, n)" },
  { n: "I1", ln: 1, t: "if A.size == n", m: "Er heapen full?" },
  { n: "I2", ln: 2, t: "  error \"heap overflow\"", m: "Bare hvis heapen er full." },
  { n: "I3", ln: 3, t: "A.size = A.size + 1", m: "Heapen får en plass til, nederst til høyre." },
  { n: "I4", ln: 4, t: "k = x.key", m: "Husk den nye verdien i k." },
  { n: "I5", ln: 5, t: "x.key = −∞", m: "Sett den nye plassen til −∞ først." },
  { n: "I6", ln: 6, t: "A[A.size] = x", m: "Legg x nederst til høyre." },
  { n: "I7", ln: 7, t: "MAX-HEAP-INCREASE-KEY(A, x, k)", m: "Øk verdien til k. Den kan stige oppover i treet." },
  { hdr: true, t: "MAX-HEAP-INCREASE-KEY(A, x, key)" },
  { n: "K1", ln: 1, t: "if key < x.key", m: "Den nye nøkkelen må ikke være mindre enn den gamle." },
  { n: "K2", ln: 2, t: "  error \"new key is smaller\"", m: "Bare ved feil." },
  { n: "K3", ln: 3, t: "x.key = key", m: "Sett den nye verdien." },
  { n: "K4", ln: 4, t: "i = plassen til x i A", m: "Finn plassen i som x står på." },
  { n: "K5", ln: 5, t: "while i > 1 and A[PARENT(i)].key < A[i].key", m: "Så lenge vi ikke er i roten, og forelderen er mindre enn oss ..." },
  { n: "K6", ln: 6, t: "  exchange A[i] with A[PARENT(i)]", m: "... bytt med forelderen, slik at den største stiger opp." },
  { n: "K7", ln: 7, t: "  i = PARENT(i)", m: "Fortsett fra den nye plassen." },
  { hdr: true, t: "MAX-HEAP-EXTRACT-MAX(A)" },
  { n: "X1", ln: 1, t: "max = MAX-HEAP-MAXIMUM(A)", m: "Det største står alltid på toppen, A[1]." },
  { n: "X2", ln: 2, t: "A[1] = A[A.size]", m: "Flytt det siste elementet til toppen." },
  { n: "X3", ln: 3, t: "A.size = A.size − 1", m: "Heapen blir ett element mindre." },
  { n: "X4", ln: 4, t: "MAX-HEAPIFY(A, 1)", m: "Gjenopprett heapegenskapen fra roten." },
  { n: "X5", ln: 5, t: "return max", m: "Returner det største elementet." }
];

// ============ Tilstand og steg ============

/** ids er elementet på hver plass, og val er verdien til hvert element. Heapen er plass 1 til size, og sorted er starten på det sorterte. */
type HeapState = { ids: number[]; val: number[]; size: number; n: number; sorted: number | null };
/** at er plassene variablene peker på, fill er rollen til enkelte plasser, swap er et bytte, og ret er verdien som er returnert. */
export type HeapView = HeapState & { at: Record<string, number>; fill: Record<number, string>; swap?: readonly [number, number]; ret?: number };
type HeapStep = Omit<StepInput<HeapView>, "fig"> & Partial<Pick<HeapView, "at" | "fill" | "swap" | "ret">>;
type Marks = Pick<CellState, "at" | "fill" | "sorted">;

function mkState(values: readonly number[], capacity?: number): HeapState {
  return { ids: values.map((_, k) => k), val: values.slice(), size: values.length, n: capacity || values.length, sorted: null };
}

function push(out: Step5<HeapView>[], S: HeapState, { at = {}, fill = {}, swap, ret, ...rest }: HeapStep) {
  out.push(step5({ ...rest, fig: { ...S, ids: S.ids.slice(), val: S.val.slice(), at, fill, swap, ret } }));
}
/** Telleren viser det samlede antallet bytter i hele simuleringen. */
const withSwaps = (steps: Step5<HeapView>[], swaps: number) => steps.map(s => ({ ...s, counters: [["Bytt", swaps] as const] }));

// Alle plassene i heapen er grønne i sluttilstanden (resultatet).
function okAll(S: HeapState) {
  const f: Record<number, string> = {};
  for (let p = 1; p <= S.size; p++) f[p] = "ok";
  return f;
}

// Rollen til plassene i et steg. Samme regler som figuren (cellRole og pillRole).
const cc = (S: HeapState, o: Marks = {}): CellState => ({ fill: o.fill || {}, at: o.at || {}, sorted: o.sorted !== undefined ? o.sorted : S.sorted, size: S.size });
// Verdi i plass p: firkant i rollens farge.
const V = (S: HeapState, p: number, o: Marks | undefined, val: string | number) => `{{${cellRole(p, cc(S, o))}:${val}}}`;
// Indeks p: pille i rollens farge.
const P = (S: HeapState, p: number, o: Marks) => `{{p${pillRole(p, cc(S, o))}:${p}}}`;
// Hele arrayet som verdibokser, med samme rolle som figuren.
const AR = (S: HeapState, o: Marks = {}) => {
  const items: string[] = [];
  for (let p = 1; p <= S.size; p++) items.push(V(S, p, o, S.val[S.ids[p - 1]]));
  return `⟨${items.join(", ")}⟩`;
};

// MAX-HEAPIFY(A, i) på tilstand S. Linjer som hører sammen vises i ett steg.
function heapifyRun(S: HeapState, i: number, out: Step5<HeapView>[], ctx: { swaps: number }) {
  const vAt = (p: number) => S.val[S.ids[p - 1]];
  const l = 2 * i, r = 2 * i + 1;
  const hasL = l <= S.size, hasR = r <= S.size;
  const vi = vAt(i);
  const base = { at: { i, ...(hasL ? { l } : {}), ...(hasR ? { r } : {}) } };

  // Linje 1–2: finn barna.
  push(out, S, { line: ["1", "2"], at: base.at,
    eq: `[[l:l]] = 2 · [[i:i]] = ${l},   [[r:r]] = 2 · [[i:i]] + 1 = ${r}`,
    txt: (hasL ? `Venstre barn ligger på plass ${P(S, l, base)}, med verdien ${V(S, l, base, vAt(l))}. ` : `Plass ${P(S, l, base)} er utenfor heapen. `) + (hasR ? `Høyre barn ligger på plass ${P(S, r, base)}, med verdien ${V(S, r, base, vAt(r))}.` : `Plass ${P(S, r, base)} er utenfor heapen (A.size er ${S.size}).`),
    vars: [["i", i], ["l", l], ["r", r]] });

  // Linje 3–5: er venstre barn større enn forelderen? Da er m = l, ellers m = i.
  let m = i;
  if (hasL && vAt(l) > vi) {
    m = l;
    const o = { at: { i, l, m } };
    push(out, S, { line: ["3", "4"], at: o.at,
      eq: `A[${P(S, l, o)}] = ${V(S, l, o, vAt(l))} > A[${P(S, i, o)}] = ${V(S, i, o, vi)}?   Ja`, cond: "Ja",
      txt: `Venstre barn er større, så [[m:m]] = [[l:l]] = ${P(S, m, o)}.`, vars: [["i", i], ["l", l], ["m", m]] });
  } else {
    const o = { at: { i, ...(hasL ? { l } : {}), m: i } };
    push(out, S, { line: ["3", "5"], at: o.at,
      eq: hasL ? `A[${P(S, l, o)}] = ${V(S, l, o, vAt(l))} > A[${P(S, i, o)}] = ${V(S, i, o, vi)}?   Nei` : `${l} ≤ A.size?   Nei`, cond: "Nei",
      txt: `Ingen venstre barn er større enn ${V(S, i, o, vi)}, så [[m:m]] = [[i:i]] = ${P(S, i, o)}.`, vars: [["i", i], ["l", l], ["m", i]] });
  }

  // Linje 6–7: er høyre barn større enn m?
  const prev = m;
  if (hasR && vAt(r) > vAt(prev)) {
    m = r;
    const o = { at: { i, ...(hasL ? { l } : {}), m, r } };
    push(out, S, { line: ["6", "7"], at: o.at,
      eq: `A[${P(S, r, o)}] = ${V(S, r, o, vAt(r))} > A[${P(S, prev, o)}] = ${V(S, prev, o, vAt(prev))}?   Ja`, cond: "Ja",
      txt: `Høyre barn er større, så [[m:m]] = [[r:r]] = ${P(S, m, o)}.`, vars: [["i", i], ["m", m], ["r", r]] });
  } else {
    const o = { at: { i, ...(hasL ? { l } : {}), m, ...(hasR ? { r } : {}) } };
    push(out, S, { line: ["6"], at: o.at,
      eq: hasR ? `A[${P(S, r, o)}] = ${V(S, r, o, vAt(r))} > A[${P(S, m, o)}] = ${V(S, m, o, vAt(m))}?   Nei` : `${r} ≤ A.size?   Nei`, cond: "Nei",
      txt: hasR ? `${V(S, r, o, vAt(r))} er ikke større enn ${V(S, m, o, vAt(m))}, så [[m:m]] står på plass ${P(S, m, o)}.` : `Plass ${P(S, r, o)} er utenfor heapen.`,
      vars: [["i", i], ["m", m], ["r", r]] });
  }

  // Linje 8–10: bytt hvis m ≠ i.
  if (m !== i) {
    const vm = vAt(m);
    const sw = { at: { i, m }, fill: { [i]: "bytt", [m]: "bytt" } };
    push(out, S, { line: ["8", "9"], at: sw.at, fill: sw.fill,
      eq: `m ≠ i?  ${m} ≠ ${i}: Ja.  exchange A[${i}] with A[${m}]`, cond: "Ja",
      txt: `[[m:m]] ≠ [[i:i]], så ${V(S, i, sw, vi)} og ${V(S, m, sw, vm)} bytter plass.`, vars: [["i", i], ["m", m]], swap: [i, m] });
    [S.ids[i - 1], S.ids[m - 1]] = [S.ids[m - 1], S.ids[i - 1]];
    ctx.swaps++;
    const after = { at: { i: m }, fill: { [m]: "bytt" } };
    push(out, S, { line: ["10"], at: after.at, fill: after.fill,
      eq: `MAX-HEAPIFY(A, ${m})`, txt: `${V(S, m, after, vi)} står nå på plass ${P(S, m, after)}. Vi fortsetter nedover fra plass ${P(S, m, after)}.`, vars: [["i", m]] });
    heapifyRun(S, m, out, ctx);
  } else {
    const done = { at: { i }, fill: { [i]: "ok" } };
    push(out, S, { line: ["8"], at: done.at, fill: done.fill,
      eq: `m ≠ i?   ${m} ≠ ${i}: Nei`, cond: "Nei",
      txt: `Forelderen ${V(S, i, done, vi)} er størst, så heapegenskapen holder. MAX-HEAPIFY er ferdig.`, vars: [["i", i], ["m", m]] });
  }
}

// ---- MAX-HEAPIFY: A = ⟨2, 9, 3, 6, 5⟩, kall MAX-HEAPIFY(A, 1). Bare plass 1 bryter heapegenskapen. ----
export const MH_VALUES = [2, 9, 3, 6, 5];
export function heapifyExample(values = MH_VALUES) {
  const S = mkState(values), out: Step5<HeapView>[] = [], ctx = { swaps: 0 };
  const o = { at: { i: 1, l: 2, r: 3 } };
  push(out, S, { line: null, at: o.at, eq: `A = ${AR(S, o)}`,
    txt: values === MH_VALUES ? `[[i:i]] = 1 har ${V(S, 1, o, 2)}, som er mindre enn barna ${V(S, 2, o, 9)} og ${V(S, 3, o, 3)}. Resten er allerede heaper.` : "Sjekk roten og barna.",
    vars: [["i", 1], ["A.size", S.size]] });
  heapifyRun(S, 1, out, ctx);
  const okS = okAll(S);
  push(out, S, { line: null, final: true, fill: okS, eq: `A = ${AR(S, { fill: okS })}`,
    txt: `Heapegenskapen gjelder nå overalt. Det største, ${V(S, 1, { fill: okS }, S.val[S.ids[0]])}, står på toppen.`, vars: [["A.size", S.size]] });
  return withSwaps(out, ctx.swaps);
}
export const MH_STEPS = heapifyExample();

// ---- BUILD-MAX-HEAP: A = ⟨4, 1, 3, 14, 7⟩ ----
export const HB_VALUES = [4, 1, 3, 14, 7];
export const HB_STEPS = (() => {
  const S = mkState(HB_VALUES), out: Step5<HeapView>[] = [], ctx = { swaps: 0 };
  push(out, S, { line: "B1", eq: `A = ${AR(S)}`, txt: `Tabellen er ikke en heap ennå. Vi gjør om delene fra bunnen og opp.`, vars: [["n", S.n], ["A.size", S.size]] });
  for (let i = Math.floor(S.n / 2); i >= 1; i--) {
    const o = { at: { i } };
    push(out, S, { line: "B2", at: o.at, eq: i === Math.floor(S.n / 2) ? `[[i:i]] = ⌊[[n:n]]/2⌋ = ${i}` : `[[i:i]] = ${i}`,
      txt: `Vi går fra den siste forelderen mot roten. Nå er [[i:i]] på plass ${P(S, i, o)}.`, vars: [["i", i], ["n", S.n]] });
    push(out, S, { line: "B3", at: o.at, eq: `MAX-HEAPIFY(A, [[i:${i}]])`, txt: `Vi gjør delen under plass ${P(S, i, o)} til en heap.`, vars: [["i", i]] });
    heapifyRun(S, i, out, ctx);
  }
  const okS = okAll(S);
  push(out, S, { line: null, final: true, fill: okS, eq: `A = ${AR(S, { fill: okS })}`,
    txt: `Tabellen er nå en maks-heap. Hver forelder er minst like stor som barna sine.`, vars: [["A.size", S.size]] });
  return withSwaps(out, ctx.swaps);
})();

// ---- HEAPSORT: starter fra maks-heapen ⟨14, 7, 3, 1, 4⟩ som BUILD-MAX-HEAP ga over ----
export const HS_VALUES = [14, 7, 3, 1, 4];
export function heapsortExample(values = HS_VALUES) {
  const S = mkState(values), out: Step5<HeapView>[] = [], ctx = { swaps: 0 };
  const o0 = { at: { max: 1 } };
  push(out, S, { line: "H1", at: o0.at, eq: `A = ${AR(S, o0)}`, txt: `Tabellen er en maks-heap, slik BUILD-MAX-HEAP lagde den. Det største, ${V(S, 1, o0, values[0])}, står på toppen.`, vars: [["A.size", S.size]] });
  for (let i = S.n; i >= 2; i--) {
    const mx = S.val[S.ids[0]];
    const o = { at: { max: 1, i }, fill: { 1: "bytt", [i]: "bytt" } };
    push(out, S, { line: ["2", "3"], at: o.at, fill: o.fill, swap: [1, i],
      eq: `[[i:i]] = ${i}.   exchange A[1] with A[${i}]`,
      txt: `${V(S, 1, o, mx)} flyttes til plass ${P(S, i, o)}, og ${V(S, i, o, S.val[S.ids[i - 1]])} flyttes til toppen.`, vars: [["i", i], ["max", mx], ["A.size", S.size]] });
    [S.ids[0], S.ids[i - 1]] = [S.ids[i - 1], S.ids[0]];
    ctx.swaps++;
    S.size -= 1;
    S.sorted = i;
    const done = { at: { i }, fill: { [i]: "ok" } };
    push(out, S, { line: "4", at: done.at, fill: done.fill, eq: `A.size = ${i} − 1 = ${S.size}`,
      txt: `Plass ${P(S, i, done)} er ferdig sortert, og er utenfor heapen. Heapen er nå plass 1 til ${S.size}.`, vars: [["i", i], ["A.size", S.size]] });
    heapifyRun(S, 1, out, ctx);
  }
  S.sorted = 1;
  const oF = { sorted: 1 };
  push(out, S, { line: null, final: true, eq: `A = ${AR(S, oF)}`,
    txt: `Hele tabellen er sortert stigende. Det største, ${V(S, S.n, oF, S.val[S.ids[S.n - 1]])}, står bakerst.`, vars: [["A.size", S.size]] });
  return out;
}
export const HS_STEPS = heapsortExample();

// ---- MAX-HEAP-INSERT og HEAP-EXTRACT-MAX: heapen ⟨9, 4, 7, 2, 1⟩, vi setter inn 8 og henter ut det største ----
export const PQ_START = [9, 4, 7, 2, 1];
export const PQ_KEY = 8;
const PQ_PARTS = (() => {
  let S = mkState(PQ_START, PQ_START.length + 1), out: Step5<HeapView>[] = [], ctx = { swaps: 0 };
  const o0 = { at: { max: 1 } };
  push(out, S, { line: null, at: o0.at, eq: `A = ${AR(S, o0)}`, txt: `Prioritetskøen er en maks-heap. Toppen, ${V(S, 1, o0, 9)}, er det største elementet.`, vars: [["A.size", S.size], ["n", S.n]] });
  push(out, S, { line: "I1", eq: `A.size == n?   ${S.size} == ${S.n}`, cond: "Nei", txt: `Det er plass til ett element til.`, vars: [["A.size", S.size], ["n", S.n]] });
  const id = S.val.length;
  S.ids.push(id); S.val.push(-Infinity); S.size += 1;
  const xo = { at: { x: S.size } };
  push(out, S, { line: "I3", at: xo.at, eq: `A.size = ${S.size}`, txt: `Heapen utvides med én plass nederst til høyre, på plass ${P(S, S.size, xo)}.`, vars: [["A.size", S.size], ["n", S.n]] });
  push(out, S, { line: "I4", at: xo.at, eq: `[[k:k]] = ${PQ_KEY}`, txt: `Vi husker den nye verdien, {{key:${PQ_KEY}}}, i [[k:k]].`, vars: [["k", PQ_KEY], ["n", S.n]] });
  push(out, S, { line: "I5", at: xo.at, eq: `x.key = ${V(S, S.size, xo, "−∞")}`, txt: `Den nye plassen settes først til ${V(S, S.size, xo, "−∞")}.`, vars: [["k", PQ_KEY]] });
  push(out, S, { line: "I6", at: xo.at, eq: `A[${S.size}] = x`, txt: `Noden [[x:x]] ligger nederst til høyre.`, vars: [["k", PQ_KEY]] });
  push(out, S, { line: "I7", at: xo.at, eq: `MAX-HEAP-INCREASE-KEY(A, x, ${PQ_KEY})`, txt: `Nå øker vi verdien fra ${V(S, S.size, xo, "−∞")} til {{key:${PQ_KEY}}}, og lar den stige opp.`, vars: [["key", PQ_KEY]] });
  push(out, S, { line: "K1", at: xo.at, eq: `{{key:${PQ_KEY}}} < ${V(S, S.size, xo, "−∞")}?   Nei`, cond: "Nei", txt: `Den nye nøkkelen er ikke mindre enn den gamle.`, vars: [["key", PQ_KEY]] });
  S.val[id] = PQ_KEY;
  push(out, S, { line: "K3", at: xo.at, eq: `x.key = ${PQ_KEY}`, txt: `Vi setter ${V(S, S.size, xo, PQ_KEY)} i [[x:x]], på plass ${P(S, S.size, xo)}.`, vars: [["key", PQ_KEY]] });
  const ko = { at: { i: S.size, x: S.size } };
  push(out, S, { line: "K4", at: ko.at, eq: `[[i:i]] = ${S.size}`, txt: `[[x:x]] står nå på plass ${P(S, S.size, ko)}.`, vars: [["i", S.size], ["key", PQ_KEY]] });
  let i = S.size;
  while (i > 1 && S.val[S.ids[(i >> 1) - 1]] < S.val[S.ids[i - 1]]) {
    const p = i >> 1, vp = S.val[S.ids[p - 1]];
    const co = { at: { i, x: i, y: p } };
    push(out, S, { line: "K5", at: co.at, eq: `A[${P(S, p, co)}].key = ${V(S, p, co, vp)} < A[${P(S, i, co)}].key = ${V(S, i, co, PQ_KEY)}?   Ja`, cond: "Ja",
      txt: `Forelderen ${V(S, p, co, vp)} er mindre enn ${V(S, i, co, PQ_KEY)}, så de bytter plass.`, vars: [["i", i], ["y", p, undefined, true]] });
    const sw = { at: { i, x: i, y: p }, fill: { [i]: "bytt", [p]: "bytt" } };
    push(out, S, { line: "K6", at: sw.at, fill: sw.fill, swap: [i, p],
      eq: `exchange A[${i}] with A[${p}]`, txt: `${V(S, i, sw, PQ_KEY)} stiger opp til plass ${P(S, p, sw)}, og ${V(S, p, sw, vp)} synker ned til plass ${P(S, i, sw)}.`, vars: [["i", i], ["y", p, undefined, true]] });
    [S.ids[i - 1], S.ids[p - 1]] = [S.ids[p - 1], S.ids[i - 1]];
    ctx.swaps++;
    i = p;
    const ck = { at: { i, x: i } };
    push(out, S, { line: "K7", at: ck.at, eq: `[[i:i]] = ${i}`, txt: `Vi fortsetter fra plass ${P(S, i, ck)}.`, vars: [["i", i], ["key", PQ_KEY]] });
  }
  if (i > 1) {
    const pp = i >> 1;
    const cf = { at: { i, x: i, y: pp } };
    push(out, S, { line: "K5", at: cf.at, eq: `A[${P(S, pp, cf)}].key = ${V(S, pp, cf, S.val[S.ids[pp - 1]])} < A[${P(S, i, cf)}].key = ${V(S, i, cf, PQ_KEY)}?   Nei`, cond: "Nei",
      txt: `Forelderen er større, så ${V(S, i, cf, PQ_KEY)} er på riktig plass.`, vars: [["i", i], ["y", pp, undefined, true]] });
  } else {
    const cf = { at: { i, x: i } };
    push(out, S, { line: "K5", at: cf.at, eq: `[[i:i]] > 1?   Nei`, cond: "Nei", txt: `${V(S, 1, cf, PQ_KEY)} er nådd roten, og stopper der.`, vars: [["i", i]] });
  }
  // Sluttsteget for innsettingen: den nye nøkkelen er på riktig plass, og den er grønn.
  const fo = { at: { x: i }, fill: { [i]: "ok" } };
  push(out, S, { line: null, final: true, at: fo.at, fill: fo.fill, eq: `A = ${AR(S, fo)}`,
    txt: `Heapen er ferdig etter innsettingen: ${V(S, i, fo, PQ_KEY)} står på plass ${P(S, i, fo)}, og heapegenskapen gjelder.`, vars: [["A.size", S.size], ["n", S.n]] });
  const ins = withSwaps(out, ctx.swaps);

  // Uttaket starter fra heapen etter innsettingen, i en egen simulering.
  out = []; ctx = { swaps: 0 };
  S = { ids: S.ids.slice(), val: S.val.slice(), size: S.size, n: S.n, sorted: null };
  const eo = { at: { max: 1 } };
  push(out, S, { line: null, at: eo.at, eq: `A = ${AR(S, eo)}`, txt: `Heapen etter innsettingen. Toppen er fortsatt ${V(S, 1, eo, 9)}, og den er det største.`, vars: [["A.size", S.size], ["n", S.n]] });
  const mx = S.val[S.ids[0]];
  const x1 = { at: { max: 1 } };
  push(out, S, { line: "X1", at: x1.at, eq: `[[max:max]] = A[1] = ${V(S, 1, x1, mx)}`, txt: `Det største, ${V(S, 1, x1, mx)}, står på toppen.`, vars: [["max", mx]] });
  { const topId = S.ids[0]; S.ids[0] = S.ids[S.size - 1]; S.ids[S.size - 1] = topId; }
  const x2 = { at: { max: S.size } };
  push(out, S, { line: "X2", at: x2.at, eq: `A[1] = A[${S.size}] = ${S.val[S.ids[0]]}`, txt: `Det siste elementet, ${V(S, 1, x2, S.val[S.ids[0]])}, flyttes til toppen. Det største, ${V(S, S.size, x2, mx)}, står nå bakerst.`, vars: [["max", mx]] });
  S.size -= 1;
  const x3 = { at: { max: S.size + 1 } };
  push(out, S, { line: "X3", at: x3.at, eq: `A.size = ${S.size}`, txt: `Heapen blir ett element mindre. Det hentede ${V(S, S.size + 1, x3, mx)} er ikke lenger i heapen.`, vars: [["max", mx], ["A.size", S.size]] });
  push(out, S, { line: "X4", eq: "MAX-HEAPIFY(A, 1)", txt: `Det nye elementet på toppen kan være for lite. Vi lar det synke ned.`, vars: [["max", mx]] });
  heapifyRun(S, 1, out, ctx);
  push(out, S, { line: "X5", final: true, ret: mx, eq: `return {{ok:${mx}}}`, txt: `{{ok:${mx}}} er hentet ut og returnert. Heapen har nå ${S.size} elementer.`, vars: [["max", mx, "ok"]] });
  return { ins, ext: withSwaps(out, ctx.swaps) };
})();
export const PQ_INS_STEPS = PQ_PARTS.ins;
export const PQ_EXT_STEPS = PQ_PARTS.ext;
export const PQ_INS_CODE = PQ_CODE.slice(0, 16);
export const PQ_EXT_CODE = [...PQ_CODE.slice(16), ...HEAPIFY_CODE];
