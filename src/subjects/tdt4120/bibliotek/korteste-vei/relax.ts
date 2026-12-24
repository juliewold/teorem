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

/** Changes v.d and v.π in `estimates` when the way through u is shorter. */
export function relax({ d, pi }: Estimates, u: string, v: string, w: number): Relaxation {
  const du = d[u], dv = d[v], sum = du + w;
  const updated = dv > sum;
  if (updated) { d[v] = sum; pi[v] = u; }
  return { u, v, w, du, dv, sum, updated };
}
