import { initializeSingleSource, relax, type Estimates, type Relaxation, type WeightedGraph } from "../../korteste-vei/relax";

/** The state after the lines have run. No node has an estimate before the initialization. */
export type DagStep = Estimates & {
  action: "sort" | "initialize" | "visit" | "relax" | "done";
  lines: string[];
  /** The nodes in topological order. */
  order: readonly string[];
  finished: string[];
  u: string | null;
  relaxed: Relaxation | null;
};

/** Depth-first search (lecture 8): the nodes in reverse order of when they were finished. */
function topologicalOrder({ V, E }: WeightedGraph): string[] {
  const seen = new Set<string>();
  const order: string[] = [];
  const visit = (u: string) => {
    seen.add(u);
    for (const [from, v] of E) if (from === u && !seen.has(v)) visit(v);
    order.unshift(u);
  };
  for (const u of V) if (!seen.has(u)) visit(u);
  return order;
}

/** Runs Dag-Shortest-Paths and records every step. The graph must be acyclic. */
export function runDagShortestPaths(graph: WeightedGraph, source: string): DagStep[] {
  const order = topologicalOrder(graph);
  let estimates: Estimates = { d: {}, pi: {} };
  const finished: string[] = [];
  const steps: DagStep[] = [];
  const record = (action: DagStep["action"], lines: string[], u: string | null = null, relaxed: Relaxation | null = null) =>
    steps.push({ action, lines, order, finished: [...finished], u, relaxed, d: { ...estimates.d }, pi: { ...estimates.pi } });

  record("sort", ["1"]);
  estimates = initializeSingleSource(graph.V, source);
  record("initialize", ["2"]);
  for (const u of order) {
    record("visit", ["3"], u);
    for (const [from, v, w] of graph.E) if (from === u) record("relax", ["4", "5"], u, relax(estimates, u, v, w));
    finished.push(u);
  }
  record("done", []);
  return steps;
}
