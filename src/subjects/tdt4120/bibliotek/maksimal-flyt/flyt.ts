// Flytnett, restnett og snitt: det algoritmene for maksimal flyt deler.
export type FlowEdge = readonly [from: string, to: string, capacity: number];
export type Network = { nodes: readonly string[]; edges: readonly FlowEdge[] };
/** The flow on every edge, with the key from edgeKey(). */
export type Flow = Record<string, number>;
/** An edge in the residual network. `key` is the edge in the flow network it belongs to. A backward edge cancels flow on it. */
export type ResidualEdge = { from: string; to: string; capacity: number; back: boolean; key: string };

export const edgeKey = (u: string, v: string) => `${u}-${v}`;
export const zeroFlow = ({ edges }: Network): Flow => Object.fromEntries(edges.map(([u, v]) => [edgeKey(u, v), 0]));

/** The residual edges in the order of the edges in the network, forward before backward. The searches use this order. */
export function residualEdges({ edges }: Network, flow: Flow): ResidualEdge[] {
  return edges.flatMap(([u, v, c]) => {
    const key = edgeKey(u, v), f = flow[key];
    const both: ResidualEdge[] = [{ from: u, to: v, capacity: c - f, back: false, key }, { from: v, to: u, capacity: f, back: true, key }];
    return both.filter(edge => edge.capacity > 0);
  });
}

/** The path through the given nodes. Throws when it is not in the residual network. */
export function residualPath(network: Network, flow: Flow, nodes: readonly string[]): ResidualEdge[] {
  const edges = residualEdges(network, flow);
  return nodes.slice(1).map((to, index) => {
    const edge = edges.find(candidate => candidate.from === nodes[index] && candidate.to === to);
    if (!edge) throw new Error(`Kanten ${nodes[index]} → ${to} finnes ikke i restnettet`);
    return edge;
  });
}

/** The nodes that can be reached from the source in the residual network. When the flow is maximal, they give a minimum cut. */
export function reachable(network: Network, flow: Flow, source = "s"): Set<string> {
  const edges = residualEdges(network, flow);
  const reached = new Set([source]);
  // The set grows while it is visited, like a queue.
  for (const u of reached) for (const { from, to } of edges) if (from === u) reached.add(to);
  return reached;
}

/** The cut (S, T). Only the edges from S to T count in the capacity. */
export type Cut = { S: string[]; edges: FlowEdge[]; capacity: number };
export function cutOf({ edges }: Network, S: Iterable<string>): Cut {
  const inside = new Set(S);
  const crossing = edges.filter(([u, v]) => inside.has(u) && !inside.has(v));
  return { S: [...inside], edges: crossing, capacity: crossing.reduce((sum, [, , c]) => sum + c, 0) };
}

/** The net flow across a cut (CLRS lemma 24.4): the flow from S to T minus the flow from T to S. */
export function netFlowAcross({ edges }: Network, flow: Flow, S: Iterable<string>): number {
  const inside = new Set(S);
  return edges.reduce((sum, [u, v]) => sum + (Number(inside.has(u)) - Number(inside.has(v))) * flow[edgeKey(u, v)], 0);
}
/** |f|: the flow out of the source minus the flow into it. */
export const flowValue = (network: Network, flow: Flow, source = "s") => netFlowAcross(network, flow, [source]);
