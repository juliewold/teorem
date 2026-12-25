import { edgeKey, type Adjacency, type NodeState } from "./graf";

/** Tree: v was white. Back: v is on the stack. Forward: v is a finished descendant. Cross: v was finished in another branch. */
export type DfsEdge = "tree" | "back" | "fwd" | "cross";
export type DfsRun = {
  state: Record<string, NodeState>; d: Record<string, number>; f: Record<string, number>; pi: Record<string, string>;
  edges: Record<string, DfsEdge>; time: number; stack: string[];
  /** The nodes in the order they finished. */
  finished: string[];
  /** The nodes in each tree of the forest. */
  trees: string[][];
};
/** `at` is the place of the node in the order. */
export type DfsEvent =
  | { kind: "root" | "skip"; u: string; at: number }
  | { kind: "discover" | "finish" | "tree"; u: string }
  | { kind: "edge"; u: string; v: string; edge: DfsEdge };

export const newDfs = (): DfsRun => ({ state: {}, d: {}, f: {}, pi: {}, edges: {}, time: 0, stack: [], finished: [], trees: [] });

/** Lines 1 to 4 of DFS(G). */
export function initializeDfs(run: DfsRun, nodes: readonly string[]) {
  for (const u of nodes) {
    run.state[u] = "w";
    run.pi[u] = "nil";
  }
}

function classify({ state, d }: DfsRun, u: string, v: string): DfsEdge {
  if (state[v] === "w") return "tree";
  if (state[v] === "g") return "back";
  return d[v] > d[u] ? "fwd" : "cross";
}

function* visit(adjacency: Adjacency, run: DfsRun, u: string): Generator<DfsEvent> {
  run.d[u] = ++run.time;
  run.state[u] = "g";
  run.stack.push(u);
  run.trees[run.trees.length - 1].push(u);
  yield { kind: "discover", u };
  for (const v of adjacency[u]) {
    const edge = classify(run, u, v);
    run.edges[edgeKey(u, v)] = edge;
    if (edge === "tree") run.pi[v] = u;
    yield { kind: "edge", u, v, edge };
    if (edge === "tree") yield* visit(adjacency, run, v);
  }
  run.f[u] = ++run.time;
  run.state[u] = "b";
  run.stack.pop();
  run.finished.push(u);
  yield { kind: "finish", u };
}

/** The outer loop of DFS(G). The order decides where the trees start. Every event comes after the state has changed. */
export function* depthFirstSearch(adjacency: Adjacency, run: DfsRun, order: readonly string[]): Generator<DfsEvent> {
  for (const [at, u] of order.entries()) {
    if (run.state[u] !== "w") {
      yield { kind: "skip", u, at };
      continue;
    }
    run.trees.push([]);
    yield { kind: "root", u, at };
    yield* visit(adjacency, run, u);
    yield { kind: "tree", u };
  }
}
