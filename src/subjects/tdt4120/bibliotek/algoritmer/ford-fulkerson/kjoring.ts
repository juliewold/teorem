import { zeroFlow, type Flow, type Network, type ResidualEdge } from "../../maksimal-flyt/flyt";

/** One round: the flow is changed along an augmenting path by its smallest residual capacity. */
export type Augmentation = { path: ResidualEdge[]; bottleneck: number; before: Flow; after: Flow };
export type FlowRun = { rounds: Augmentation[]; flow: Flow };

/** Runs Ford-Fulkerson. The method does not say which augmenting path to use, so `choosePath` does. It gives null when it has no more paths. */
export function runFordFulkerson(network: Network, choosePath: (flow: Flow, round: number) => ResidualEdge[] | null): FlowRun {
  const rounds: Augmentation[] = [];
  let flow = zeroFlow(network);
  for (let path = choosePath(flow, 0); path; path = choosePath(flow, rounds.length)) {
    const bottleneck = Math.min(...path.map(edge => edge.capacity));
    const after = { ...flow };
    for (const { key, back } of path) after[key] += back ? -bottleneck : bottleneck;
    rounds.push({ path, bottleneck, before: flow, after });
    flow = after;
  }
  return { rounds, flow };
}
