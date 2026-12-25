import { solveRod, type Prices } from "../../dynamisk-programmering/stavkapping";
import type { DynamicProgrammingStep } from "../../dynamisk-programmering/steg";

/** `pieces` are printed so far, and n is what is left of the rod. `reading` is set in the step that reads s[n]. */
export type PrintCutRodStep = DynamicProgrammingStep & { pieces: readonly number[]; n: number; reading?: boolean };

export function printCutRodSteps(prices: Prices) {
  const { r, s } = solveRod(prices), steps: PrintCutRodStep[] = [], pieces: number[] = [];
  const add = (step: Omit<PrintCutRodStep, "pieces">) => steps.push({ ...step, pieces: [...pieces] });
  let n = prices.length - 1;
  const best = r[n];
  add({ n, line: "p0", vars: [["n", n]], heading: `Utskrift: {{n:${n}}}`, text: "Tabellene r og s er beregnet. Vi bruker s til å hente ut bitene fra hele staven." });
  while (n > 0) {
    const piece = s[n], left = n - piece;
    pieces.push(piece);
    add({ n, reading: true, line: "p2", vars: [["n", n], ["s", piece]], heading: `[[s:s]][{{n:${n}}}] = {{s:${piece}}}`, text: `Første bit er {{s:${piece}}} cm. Den skrives ut.` });
    add({ n: left, line: "p3", vars: [["n", left]], heading: `{{n:${n}}} − {{s:${piece}}} = {{n:${left}}}`, text: left > 0 ? `Igjen er ${left} cm.` : "Ingen rest. Ferdig." });
    n = left;
  }
  add({ n, vars: [], heading: `${pieces.join(" + ")} cm: {{r:${best}}} kr`, text: `Prisene er ${pieces.map(piece => prices[piece]).join(" + ")} = ${best} kr.` });
  return steps;
}
