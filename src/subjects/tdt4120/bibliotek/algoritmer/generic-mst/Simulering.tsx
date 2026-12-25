import { SpanningTreePlayer } from "../../spenntraer/Avspiller";
import { EXAMPLE_GRAPH, EXAMPLE_NODES } from "../../spenntraer/eksempelgraf";
import { COMPONENT_COLOURS } from "../../spenntraer/farger";
import { WeightedGraphFigure } from "../../spenntraer/GrafFigur";
import { GENERIC_MST_LINES } from "./pseudokode";
import { genericMstSteps, type GenericMstStep } from "./steg";

const STEPS = genericMstSteps(EXAMPLE_GRAPH);

function CutFigure({ S, A, crossing, chosen }: GenericMstStep) {
  return <WeightedGraphFigure W={340} H={280}
    nodes={EXAMPLE_NODES.map(node => {
      const colour = S.includes(node.id) ? COMPONENT_COLOURS[0] : undefined;
      return { ...node, fill: colour, stroke: colour };
    })}
    edges={EXAMPLE_GRAPH.edges.map(edge => {
      const [u, v, w] = edge;
      return { u, v, w, kind: edge === chosen ? "cur" : A.includes(u + v) ? "tree" : crossing?.includes(edge) ? "cand" : "plain" };
    })} />;
}

export function GenericMstSimulation() {
  return (
    <SpanningTreePlayer
      title="Generic-MST: velg en trygg kant over et snitt, én om gangen"
      codeTitle="Generic-MST(G, w)"
      steps={STEPS}
      code={GENERIC_MST_LINES}
      figure={step => <CutFigure {...step} />}
    />
  );
}
