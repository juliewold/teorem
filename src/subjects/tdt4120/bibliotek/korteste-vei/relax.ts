/** From, to and weight. */
export type Edge = [from: string, to: string, weight: number];
/** A directed graph with weights. The edges out of a node are visited in the order they are listed. */
export type WeightedGraph = { V: readonly string[]; E: readonly Edge[] };
/** v.d is the estimate of the distance from the source, and v.π the node before v on the way there. */
export type Estimates = { d: Record<string, number>; pi: Record<string, string | null> };
/** One call to Relax(u, v, w): the values it compared, and whether v.d went down. */
export type Relaxation = { u: string; v: string; w: number; du: number; dv: number; sum: number; updated: boolean };

export function initializeSingleSource(nodes: readonly string[], source: string): Estimates {
  return {
    d: Object.fromEntries(nodes.map(v => [v, v === source ? 0 : Infinity])),
    pi: Object.fromEntries(nodes.map(v => [v, null])),
  };
}

/** Line 1 of Relax. Changes nothing. */
export function compare({ d }: Estimates, u: string, v: string, w: number): Relaxation {
  const du = d[u], dv = d[v], sum = du + w;
  return { u, v, w, du, dv, sum, updated: dv > sum };
}

/** Changes v.d and v.π in `estimates` when the way through u is shorter. */
export function relax(estimates: Estimates, u: string, v: string, w: number): Relaxation {
  const relaxed = compare(estimates, u, v, w);
  if (relaxed.updated) { estimates.d[v] = relaxed.sum; estimates.pi[v] = u; }
  return relaxed;
}

/** The order edges are relaxed in, when it is not the order the graph lists them in. */
export type EdgeOrder = readonly (readonly [from: string, to: string])[];
export function edgesInOrder({ E }: WeightedGraph, order: EdgeOrder): Edge[] {
  return order.map(([u, v]) => {
    const edge = E.find(([from, to]) => from === u && to === v);
    if (!edge) throw new Error(`Mangler kanten ${u} → ${v}`);
    return edge;
  });
}
