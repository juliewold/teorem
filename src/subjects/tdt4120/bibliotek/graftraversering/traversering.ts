import { edgeKey, type Adjacency, type NodeState } from "./graf";

/** The state of a traversal from one node. `queue` are the nodes that are discovered, but not taken out. */
export type Traversal = { state: Record<string, NodeState>; pi: Record<string, string>; queue: string[]; tree: Set<string> };
export type TraversalEvent = { kind: "take"; u: string } | { kind: "done"; u: string } | { kind: "look"; u: string; v: string; isNew: boolean };

/**
 * Visits every node that can be reached from the nodes in the queue. `takeNext` removes the next node from the queue, and it is
 * the only difference between BFS and the other traversals. Every event comes after the state has changed.
 */
export function* traverse(adjacency: Adjacency, run: Traversal, takeNext: (queue: string[]) => string | undefined): Generator<TraversalEvent> {
  const { state, pi, queue, tree } = run;
  for (let u = takeNext(queue); u !== undefined; u = takeNext(queue)) {
    yield { kind: "take", u };
    for (const v of adjacency[u]) {
      const isNew = state[v] === "w";
      if (isNew) {
        state[v] = "g";
        pi[v] = u;
        queue.push(v);
        tree.add(edgeKey(u, v));
      }
      yield { kind: "look", u, v, isNew };
    }
    state[u] = "b";
    yield { kind: "done", u };
  }
}

/** What the figure shows: the node we are at, the neighbour we look at, and the edges in the tree. */
export type TraversalView = { state: Readonly<Record<string, NodeState>>; u: string | null; v: string | null; tree: ReadonlySet<string> };
