import { residualEdges, type Flow, type Network, type ResidualEdge } from "../../maksimal-flyt/flyt";
import { runFordFulkerson, type FlowRun } from "../ford-fulkerson/kjoring";

/** A node taken out of the queue: the new nodes it added, the queue after that, and all distances so far. */
type SearchStep = { u: string; added: string[]; queue: string[]; d: Record<string, number> };

/** Breadth-first search from s in the residual network, until t is found. The path has the fewest edges, and is null when t cannot be reached. */
export function searchPath(network: Network, flow: Flow): { path: ResidualEdge[] | null; search: SearchStep[] } {
  const edges = residualEdges(network, flow);
  const d: Record<string, number> = { s: 0 }, into: Record<string, ResidualEdge> = {}, queue = ["s"];
  const search: SearchStep[] = [];
  while (queue.length && d.t === undefined) {
    const u = queue.shift()!, added: string[] = [];
    for (const edge of edges) {
      if (edge.from !== u || d[edge.to] !== undefined) continue;
      d[edge.to] = d[u] + 1;
      into[edge.to] = edge;
      added.push(edge.to);
    }
    queue.push(...added);
    search.push({ u, added, queue: [...queue], d: { ...d } });
  }
  if (d.t === undefined) return { path: null, search };
  const path: ResidualEdge[] = [];
  for (let v = "t"; v !== "s"; v = path[0].from) path.unshift(into[v]);
  return { path, search };
}

/** Edmonds-Karp is Ford-Fulkerson where breadth-first search chooses the path. */
export const runEdmondsKarp = (network: Network): FlowRun => runFordFulkerson(network, flow => searchPath(network, flow).path);
