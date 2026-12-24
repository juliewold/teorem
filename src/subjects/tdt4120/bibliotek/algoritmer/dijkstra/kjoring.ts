import { initializeSingleSource, relax, type Estimates, type Relaxation, type WeightedGraph } from "../../korteste-vei/relax";

/** The state after the lines have run. */
export type DijkstraStep = Estimates & {
  action: "initialize" | "empty-sets" | "insert-all" | "extract-min" | "relax" | "done";
  /** Lines in the pseudocode. */
  lines: string[];
  /** The nodes in Q in the order they were inserted, and the nodes in S in the order they were extracted. */
  Q: string[];
  S: string[];
  /** The node that was extracted last. */
  u: string | null;
  relaxed: Relaxation | null;
};

/** Runs Dijkstra and records every step. Only facts: the texts are in forklaring.ts. Negative edges are allowed, to show what they break. */
export function runDijkstra({ V, E }: WeightedGraph, source: string): DijkstraStep[] {
  const { d, pi } = initializeSingleSource(V, source);
  const Q: string[] = [];
  const S: string[] = [];
  const steps: DijkstraStep[] = [];
  const record = (action: DijkstraStep["action"], lines: string[], extra?: Partial<DijkstraStep>) =>
    steps.push({ action, lines, d: { ...d }, pi: { ...pi }, Q: [...Q], S: [...S], u: null, relaxed: null, ...extra });

  record("initialize", ["1"]);
  record("empty-sets", ["2", "3"]);
  Q.push(...V);
  record("insert-all", ["4", "5"]);
  while (Q.length > 0) {
    // When several nodes share the lowest d, the one that was inserted first is taken.
    const u = Q.reduce((best, v) => (d[v] < d[best] ? v : best));
    Q.splice(Q.indexOf(u), 1);
    S.push(u);
    record("extract-min", ["6", "7", "8"], { u });
    for (const [from, v, w] of E) {
      if (from !== u) continue;
      const relaxed = relax({ d, pi }, u, v, w);
      record("relax", relaxed.updated && Q.includes(v) ? ["9", "10", "11", "12"] : ["9", "10", "11"], { u, relaxed });
    }
  }
  record("done", []);
  return steps;
}
