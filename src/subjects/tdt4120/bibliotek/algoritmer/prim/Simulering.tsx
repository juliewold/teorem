import { SpanningTreePlayer } from "../../spenntraer/Avspiller";
import { EXAMPLE_GRAPH, EXAMPLE_NODES } from "../../spenntraer/eksempelgraf";
import { MARK_COLOURS, ROLE_COLOURS } from "../../spenntraer/farger";
import { WeightedGraphFigure } from "../../spenntraer/GrafFigur";
import { ItemRow, NodeTable } from "../../spenntraer/Paneler";
import { PRIM_CODE } from "./pseudokode";
import { keyText, primSteps, type PrimStep } from "./steg";

const ROOT = "A";
const STEPS = primSteps(EXAMPLE_GRAPH, ROOT);

/** The dashed edges are the lightest ones known to each node in Q. */
function PrimFigure({ step: { key, pi, queue, inTree, tree, u, edge, changed } }: { step: PrimStep }) {
  return <WeightedGraphFigure W={340} H={280}
    nodes={EXAMPLE_NODES.map(node => {
      const { id } = node, done = inTree.includes(id), green = ROLE_COLOURS.ok;
      return {
        ...node, fill: done ? green : undefined, stroke: u === id ? MARK_COLOURS.u : done ? green : "var(--fg)", ring: u === id ? MARK_COLOURS.u : undefined,
        sub: done ? "i treet" : `key ${keyText(key[id])}`, subCol: done || changed === id ? green : ROLE_COLOURS.key,
      };
    })}
    edges={EXAMPLE_GRAPH.edges.map(([a, b, w]) => {
      const known = (pi[a] === b && queue.includes(a)) || (pi[b] === a && queue.includes(b));
      const kind = edge?.includes(a) && edge.includes(b) ? "cur" : tree.includes(a + b) || tree.includes(b + a) ? "tree" : known ? "cand" : "plain";
      return { u: a, v: b, w, kind };
    })} />;
}

export function PrimSimulation() {
  return (
    <SpanningTreePlayer
      title={`MST-Prim fra startnoden ${ROOT}: key, π og køen Q`}
      codeTitle="MST-Prim(G, w, r)"
      steps={STEPS}
      code={PRIM_CODE}
      figure={step => <PrimFigure step={step} />}
      nodeValues={({ key, pi, changed }) => <NodeTable ids={EXAMPLE_GRAPH.nodes} rows={[
        { label: "key", key: "key", get: x => keyText(key[x]), hot: x => changed === x },
        { label: "π", key: "pi", get: x => pi[x], hot: x => changed === x },
      ]} />}
      extra={({ queue, key }) => <ItemRow title="Q i uttaksrekkefølge" items={queue.map(x => `${x}${keyText(key[x])}`)} color={ROLE_COLOURS.Q} empty="tom" />}
    />
  );
}
