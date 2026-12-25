export type Pair = readonly [u: string, v: string];
export type WeightedEdge = readonly [u: string, v: string, w: number];
/** An undirected graph with weights. */
export type WeightedGraph = { nodes: readonly string[]; edges: readonly WeightedEdge[] };

/** The small graph in all of the spanning tree algorithms, with different weights. The minimum spanning tree is AB, BC, CD and DE: 2 + 3 + 4 + 7 = 16. */
export const EXAMPLE_GRAPH: WeightedGraph = {
  nodes: ["A", "B", "C", "D", "E"],
  edges: [["A", "B", 2], ["B", "C", 3], ["C", "D", 4], ["B", "D", 5], ["A", "C", 6], ["D", "E", 7], ["C", "E", 8]],
};
const PLACES: Record<string, readonly [x: number, y: number]> = { A: [45, 132], B: [150, 52], C: [270, 102], D: [290, 217], E: [130, 237] };
export const EXAMPLE_NODES = EXAMPLE_GRAPH.nodes.map(id => ({ id, x: PLACES[id][0], y: PLACES[id][1] }));

/** The direction does not matter. */
export const isEdge = ([a, b]: readonly [string, string, ...unknown[]], u: string, v: string) => (a === u && b === v) || (a === v && b === u);

/** The example graph with the edges in a tree marked. */
export const withTree = (tree: readonly Pair[]) => EXAMPLE_GRAPH.edges.map(([u, v, w]) => ({ u, v, w, kind: tree.some(edge => isEdge(edge, u, v)) ? "tree" as const : "plain" as const }));
