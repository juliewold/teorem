// CUT-ROD og CUT-ROD′ er den samme rekursjonen. CUT-ROD′ slår opp i cachen først, og da får kallet ingen egne kall.
import { callTree, piecesOf, solveRod, type Call, type Prices, type RodCut } from "./stavkapping";
import type { DynamicProgrammingStep } from "./steg";

/** `state` and `value` belong to the calls made so far. `looked` and `skipped` are set when it is finished: the calls that found a stored answer, and those never made. */
export type RecursionStep = DynamicProgrammingStep & {
  state: Readonly<Record<number, "base" | "active" | "stored" | "done" | undefined>>;
  value: Readonly<Record<number, number | undefined>>;
  looked: readonly number[];
  skipped: readonly number[];
  /** The stored answers, or null when nothing is stored. */
  cache: Readonly<Record<number, number>> | null;
  call: number;
  rod: RodCut;
};

// Linjenumrene i CUT-ROD og CUT-ROD′.
const LINES = {
  plain: { base: "1", baseReturn: "2", start: "3", cut: "5", end: "7" },
  stored: { base: "3", baseReturn: "4", start: "5", cut: "7", end: "10" },
};

export function cutRodSteps(prices: Prices, store: boolean) {
  const calls = callTree(prices.length - 1), line = LINES[store ? "stored" : "plain"];
  const steps: RecursionStep[] = [];
  const state: Record<number, RecursionStep["state"][number]> = {}, value: Record<number, number> = {};
  const stored: Record<number, number> = {}, looked: number[] = [], skipped: number[] = [];
  // Alle stegene viser den ferdige cachen. Se docs/fag/tdt4120-kjente-feil.md.
  const cache = store ? stored : null;
  const add = (call: Call, step: DynamicProgrammingStep & Pick<RecursionStep, "rod"> & Partial<RecursionStep>) =>
    steps.push({ looked: [], skipped: [], ...step, state: { ...state }, value: { ...value }, cache, call: call.id });

  const run = (call: Call): number => {
    const { id, n, kids } = call;
    if (store && stored[n] !== undefined) {
      state[id] = "stored";
      value[id] = stored[n];
      looked.push(id);
      skipped.push(...kids);
      add(call, { looked: [...looked], rod: { n, i: null }, line: "1", vars: [["n", n], ["q", stored[n]]],
        heading: `{{n:${n}}} er i cachen`, text: `Det lagrede svaret er {{q:${stored[n]}}} kr. Ingen nye kall.` });
      return stored[n];
    }
    if (n === 0) {
      state[id] = "base";
      value[id] = 0;
      add(call, { rod: { n, i: null }, line: line.base, vars: [["n", n]], heading: "n = 0: ingen stav igjen", text: "Grunntilfelle: returnerer 0." });
      state[id] = "done";
      add(call, { rod: { n, i: null }, line: line.baseReturn, vars: [], heading: "returnerer 0", text: "Ingen stav, ingen pris." });
      return 0;
    }
    state[id] = "active";
    add(call, { rod: { n, i: null }, line: line.start, vars: [["n", n]],
      heading: `CUT-ROD(p, {{n:${n}}}) kalles`, text: `Staven er {{n:${n}}} cm. Vi prøver kutt {{i:1}} til {{i:${n}}}.` });
    let q = -Infinity, best = 0;
    kids.forEach((kid, k) => {
      const i = k + 1, rest = run(calls[kid]), t = prices[i] + rest;
      if (t > q) { q = t; best = i; }
      add(call, { rod: { n, i, t, rest }, line: line.cut, vars: [["n", n], ["i", i], ["t", t], ["q", q]],
        heading: `{{i:${i}}}: {{t:${t}}} = {{p:${prices[i]}}} + {{r:${rest}}}`,
        text: `Kutt {{i:${i}}} cm gir {{p:${prices[i]}}} kr. Resten er verdt {{r:${rest}}} kr. Beste til nå: {{q:${q}}} kr.` });
    });
    if (store) stored[n] = q;
    state[id] = "done";
    value[id] = q;
    add(call, { rod: { n, i: best, t: q }, line: line.end, vars: [["n", n], ["q", q]],
      heading: `{{q:${q}}}: beste kutt er {{i:${best}}} cm`, text: `Returnerer {{q:${q}}} kr. Kutt {{i:${best}}} cm gir den beste prisen.` });
    return q;
  };

  const root = calls[0], q = run(root);
  const { r, s } = solveRod(prices), first = s[root.n], pieces = piecesOf(s, root.n);
  add(root, { looked, skipped, rod: { n: root.n, i: first, t: q, rest: r[root.n - first] }, line: line.end, vars: [["n", root.n], ["q", q]],
    heading: store ? `${Object.keys(stored).length} utregninger, ${looked.length} oppslag` : `${calls.length} kall`,
    text: store ? "Hvert delproblem regnes ut én gang. De stiplede nodene ble aldri besøkt."
      : `Svaret er {{q:${q}}} kr: kutt ${pieces.map(i => `{{i:${i}}} cm`).join(" og ")}, med ${pieces.map(i => `{{p:${prices[i]}}}`).join(" + ")} = {{q:${q}}}.` });
  return steps;
}
