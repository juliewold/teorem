import { EXAMPLE_GRAPH, EXAMPLE_START } from "./eksempelgraf";
import type { GraphRole } from "./farger";
import { edgeKey } from "./graf";
import { Graph } from "./GrafFigur";
import type { TraversalView } from "./traversering";

const { nodes, edges, places, beside, width, height } = EXAMPLE_GRAPH;

/** The example graph during a traversal. `nodeLabel` is the value that stands beside a node. */
export function TraversalFigure({ view: { state, u, v, tree }, nodeLabel }: { view: TraversalView; nodeLabel?: (node: string) => readonly [text: string, role: GraphRole] | undefined }) {
  return (
    <Graph W={width} H={height} directed
      nodes={nodes.map(id => {
        const value = nodeLabel?.(id);
        return { id, x: places[id][0], y: places[id][1], state: state[id], ringU: u === id, ringV: v === id, tag: id === EXAMPLE_START ? "start" : undefined, subAt: beside?.[id], sub: value && [value] };
      })}
      edges={edges.map(([from, to]) => ({ u: from, v: to, kind: u === from && v === to ? "cur" : tree.has(edgeKey(from, to)) ? "tree" : undefined }))} />
  );
}
