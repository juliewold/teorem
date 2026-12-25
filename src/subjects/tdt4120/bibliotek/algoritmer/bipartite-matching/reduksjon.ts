import { edgeKey, type Flow, type Network } from "../../maksimal-flyt/flyt";

/** The edges go from L to R. */
export type BipartiteGraph = { L: readonly string[]; R: readonly string[]; edges: readonly (readonly [l: string, r: string])[] };

/** The reduction to maximum flow: s to every node in L, every node in R to t, and capacity 1 on all edges. */
export const toFlowNetwork = ({ L, R, edges }: BipartiteGraph): Network => ({
  nodes: ["s", ...L, ...R, "t"],
  edges: [...L.map(l => ["s", l, 1] as const), ...edges.map(([l, r]) => [l, r, 1] as const), ...R.map(r => [r, "t", 1] as const)],
});

/** The matching is the edges from L to R with flow 1. */
export const matchingFrom = ({ edges }: BipartiteGraph, flow: Flow) => edges.filter(([l, r]) => flow[edgeKey(l, r)] === 1);
