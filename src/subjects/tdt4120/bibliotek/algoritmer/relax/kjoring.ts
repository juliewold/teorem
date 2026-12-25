import { edgesInOrder, initializeSingleSource, relax, type EdgeOrder, type Estimates, type Relaxation, type WeightedGraph } from "../../korteste-vei/relax";

/** The state after one call to Relax. The first step is the start, before any call. */
export type RelaxStep = Estimates & { lines: string[]; relaxed: Relaxation | null };

/** Relaxes the edges in the given order, one per step. The same edge can come more than once. */
export function runRelaxations(graph: WeightedGraph, source: string, order: EdgeOrder): RelaxStep[] {
  const { d, pi } = initializeSingleSource(graph.V, source);
  return [
    { lines: [], relaxed: null, d: { ...d }, pi: { ...pi } },
    ...edgesInOrder(graph, order).map(([u, v, w]) => {
      const relaxed = relax({ d, pi }, u, v, w);
      return { lines: relaxed.updated ? ["1", "2", "3"] : ["1"], relaxed, d: { ...d }, pi: { ...pi } };
    }),
  ];
}
