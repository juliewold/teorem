import { SpanningTreePlayer } from "../../spenntraer/Avspiller";
import { MARK_COLOURS } from "../../spenntraer/farger";
import { WeightedGraphFigure } from "../../spenntraer/GrafFigur";
import { ForestFigure, ForestValues } from "../../spenntraer/SkogFigur";
import { CONNECTED_COMPONENTS_CODE } from "./pseudokode";
import { COMPONENT_GRAPH, connectedComponentSteps } from "./steg";

const { nodes, edges } = COMPONENT_GRAPH;
const PLACES: Record<string, readonly [x: number, y: number]> = { A: [45, 44], B: [140, 44], C: [92, 122], D: [225, 80], E: [310, 80] };
const STEPS = connectedComponentSteps();

function ComponentGraph({ edge }: { edge?: number }) {
  const active: readonly string[] = edge === undefined ? [] : edges[edge];
  return <WeightedGraphFigure W={360} H={165}
    nodes={nodes.map(id => ({ id, x: PLACES[id][0], y: PLACES[id][1], ring: active.includes(id) ? MARK_COLOURS.u : undefined }))}
    edges={edges.map(([u, v], i) => ({ u, v, kind: i === edge ? "cur" : "plain" }))} />;
}

export function ConnectedComponentsSimulation() {
  return (
    <SpanningTreePlayer
      title="Connected-Components: én mengde per node, og union mellom ulike mengder"
      codeTitle="Connected-Components(G)"
      steps={STEPS}
      code={CONNECTED_COMPONENTS_CODE}
      nodeValues={step => <ForestValues {...step} />}
      figureWidth={360}
      figureHeight={165}
      figure={step => <ComponentGraph edge={step.edge} />}
      extra={step => <ForestFigure {...step} activeColour={step.phase === "Make-Set" ? MARK_COLOURS.v : MARK_COLOURS.u} />}
    />
  );
}
