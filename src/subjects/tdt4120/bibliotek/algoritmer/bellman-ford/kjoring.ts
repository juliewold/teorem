import { compare, edgesInOrder, initializeSingleSource, relax, type EdgeOrder, type Estimates, type Relaxation, type WeightedGraph } from "../../korteste-vei/relax";

/** The state after the lines have run. */
export type BellmanFordStep = Estimates & {
  action: "initialize" | "relax" | "check" | "return-false" | "return-true";
  lines: string[];
  /** The round, from 1 to |V| − 1. The last check of the edges is not a round. */
  round: number | null;
  /** The edge that was compared. A check changes nothing. */
  relaxed: Relaxation | null;
};

/** Runs Bellman-Ford and records every step. `order` is the order the edges are relaxed in, when it is not the order in the graph. */
export function runBellmanFord(graph: WeightedGraph, source: string, order?: EdgeOrder): BellmanFordStep[] {
  const { d, pi } = initializeSingleSource(graph.V, source);
  const edges = order ? edgesInOrder(graph, order) : graph.E;
  const steps: BellmanFordStep[] = [];
  const record = (action: BellmanFordStep["action"], lines: string[], relaxed: Relaxation | null = null, round: number | null = null) =>
    steps.push({ action, lines, round, relaxed, d: { ...d }, pi: { ...pi } });

  record("initialize", ["1"]);
  for (let round = 1; round < graph.V.length; round++) {
    for (const [u, v, w] of edges) record("relax", ["2", "3", "4"], relax({ d, pi }, u, v, w), round);
  }
  for (const [u, v, w] of graph.E) {
    const relaxed = compare({ d, pi }, u, v, w);
    record("check", ["5", "6"], relaxed);
    if (relaxed.updated) {
      record("return-false", ["7"], relaxed);
      return steps;
    }
  }
  record("return-true", ["8"]);
  return steps;
}
