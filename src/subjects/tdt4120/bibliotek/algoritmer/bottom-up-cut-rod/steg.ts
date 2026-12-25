import type { Prices, RodCut } from "../../dynamisk-programmering/stavkapping";
import type { DynamicProgrammingStep } from "../../dynamisk-programmering/steg";

/** `r` is the table so far, and j is the length we work out. `source` is the length of the rest, when r of it is used. */
export type BottomUpStep = DynamicProgrammingStep & {
  r: readonly (number | null)[];
  j: number | null;
  source?: number;
  rod: RodCut;
  /** The calculation that is written out: a candidate, the price that is stored, or the answer. `before` is q before the test. */
  sum?: { kind: "candidate"; i: number; rest: number; t: number; before: number } | { kind: "store"; first: number } | { kind: "answer" };
};

export function bottomUpCutRodSteps(prices: Prices) {
  const n = prices.length - 1, steps: BottomUpStep[] = [];
  const r: (number | null)[] = prices.map(() => null), priceOf = (length: number) => r[length] ?? 0;
  const add = (step: Omit<BottomUpStep, "r">) => steps.push({ ...step, r: [...r] });

  add({ j: null, rod: { n: 0, i: null }, line: "1", vars: [], heading: `r[0 : ${n}]`, text: `Vi lager tabellen r med plass til lengdene 0 til ${n}.` });
  r[0] = 0;
  add({ j: null, rod: { n: 0, i: null }, line: "2", vars: [], heading: "r[0] = 0", text: "En stav på 0 cm er verdt 0 kr." });
  let first = 0;
  for (let j = 1; j <= n; j++) {
    let q = -Infinity;
    add({ j, rod: { n: j, i: null }, line: "4", vars: [["j", j], ["q", "−∞"]],
      heading: `[[j:j]] = {{j:${j}}}: vi regner ut r[{{j:${j}}}]`, text: `Staven er {{j:${j}}} cm. Vi prøver alle kutt {{i:1}} til {{i:${j}}}.` });
    for (let i = 1; i <= j; i++) {
      const rest = priceOf(j - i), t = prices[i] + rest, before = q;
      if (t > q) { q = t; first = i; }
      add({ j, source: j - i, rod: { n: j, i, rest, t }, sum: { kind: "candidate", i, rest, t, before }, line: "6", vars: [["j", j], ["i", i], ["t", t], ["q", q]],
        heading: `{{i:${i}}}: {{t:${t}}} = {{p:${prices[i]}}} + {{r:${rest}}}`,
        text: `Kutt {{i:${i}}} cm gir {{p:${prices[i]}}} kr. Resten er verdt {{r:${rest}}} kr. Beste til nå: {{q:${q}}} kr.` });
    }
    r[j] = q;
    add({ j, rod: { n: j, i: first, rest: priceOf(j - first), t: q }, sum: { kind: "store", first }, line: "7", vars: [["j", j], ["q", q], ["i", first]],
      heading: `[[r:r]][{{j:${j}}}] = {{r:${q}}}`, text: `Vi lagrer den beste prisen for {{j:${j}}} cm: {{r:${q}}} kr.` });
  }
  add({ j: n, rod: { n, i: first, rest: priceOf(n - first), t: priceOf(n) }, sum: { kind: "answer" }, line: "8", vars: [["n", n]],
    heading: `return r[${n}] = ${r[n]}`, text: "Returner den beste prisen for hele staven." });
  return steps;
}
