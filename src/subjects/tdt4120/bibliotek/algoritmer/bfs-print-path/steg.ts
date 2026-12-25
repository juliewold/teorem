import { edgeKey } from "../../graftraversering/graf";
import type { TraversalStep } from "../../graftraversering/steg";
import type { TraversalView } from "../../graftraversering/traversering";
import { runPrintPath } from "../print-path/kjoring";

export type BfsPrintPathView = TraversalView & { output: string[] };

/** The same run as PRINT-PATH in lecture 10, on π from BFS. The words and the lines are those of lecture 8. */
export function bfsPrintPathSteps(pi: Readonly<Record<string, string>>, start: string, target: string): TraversalStep<BfsPrintPathView>[] {
  const parents = Object.fromEntries(Object.entries(pi).map(([v, parent]) => [v, parent === "nil" ? null : parent]));
  const tree = new Set<string>();
  const steps = runPrintPath(parents, start, target).flatMap(({ action, v, output }): TraversalStep<BfsPrintPathView>[] => {
    const step = (line: string[], heading: string, text: string, shown = output): TraversalStep<BfsPrintPathView>[] =>
      [{ line, heading, text, vars: [["s", start], ["v", v]], view: { state: {}, u: null, v, tree: new Set(tree), output: shown } }];
    switch (action) {
      case "print-source": return step(["1", "2"], `Skriv ut ${v}`, "Nå er v lik s. Startnoden skrives ut først.");
      case "missing": return step(["1", "3", "4"], `Ingen sti fra ${start}`, `${v} er ikke startnoden og har ingen forgjenger.`, [`no path from ${start} to ${v}`]);
      case "call": return step(["1", "3", "5"], `Følg π fra ${v} til ${pi[v]}`, `Vent med å skrive ut ${v} til kallet for ${pi[v]} er ferdig.`);
      case "print":
        tree.add(edgeKey(pi[v], v));
        return step(["6"], `Skriv ut ${v}`, `Kallet for ${pi[v]} er ferdig, så ${v} skrives ut på vei tilbake.`);
      case "done": return [];
    }
  });
  steps[steps.length - 1].final = true;
  return steps;
}
