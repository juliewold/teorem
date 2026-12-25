// Rettede grafer: kantene, nabolistene og hvordan grafen tegnes.
export type DirectedEdge = readonly [from: string, to: string];
export type Adjacency = Readonly<Record<string, readonly string[]>>;
/** White is not discovered, gray is discovered, and black is done. */
export type NodeState = "w" | "g" | "b";
export type SubAt = "left" | "right" | "above" | "below";
export type Places = Readonly<Record<string, readonly [x: number, y: number]>>;
/** A graph and its drawing. `beside` is where the values of a node stand, so that they are not on top of an edge. */
export type DrawnGraph = {
  nodes: readonly string[]; edges: readonly DirectedEdge[]; places: Places; beside?: Readonly<Record<string, SubAt>>; width: number; height: number; radius?: number;
};

export const edgeKey = (u: string, v: string) => `${u}>${v}`;

/** The neighbours of each node, in the order of the edges. */
export function adjacencyOf({ nodes, edges }: Pick<DrawnGraph, "nodes" | "edges">): Adjacency {
  return Object.fromEntries(nodes.map(u => [u, edges.filter(([from]) => from === u).map(([, to]) => to)]));
}

/** Gᵀ: every edge is turned around. */
export const transpose = (edges: readonly DirectedEdge[]): DirectedEdge[] => edges.map(([u, v]) => [v, u]);
