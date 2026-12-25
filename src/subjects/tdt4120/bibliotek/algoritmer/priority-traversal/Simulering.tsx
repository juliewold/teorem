import { TraversalPlayer } from "../../graftraversering/Avspiller";
import { EXAMPLE_ADJACENCY, EXAMPLE_GRAPH, EXAMPLE_START } from "../../graftraversering/eksempelgraf";
import { NodeValues } from "../../graftraversering/Paneler";
import { TraversalFigure } from "../../graftraversering/TraverseringFigur";
import { PriorityQueue } from "./Figur";
import { PRIORITY_TRAVERSAL_CODE } from "./pseudokode";
import { EXAMPLE_PRIORITIES as PRIORITIES, priorityTraversalSteps } from "./steg";

const STEPS = priorityTraversalSteps(EXAMPLE_ADJACENCY, EXAMPLE_START, PRIORITIES);

export function PriorityTraversalSimulation() {
  return (
    <TraversalPlayer
      title="H9: prioritetskø i stedet for kø"
      steps={STEPS}
      code={PRIORITY_TRAVERSAL_CODE}
      figure={view => <TraversalFigure view={view} nodeLabel={x =>
        view.state[x] === "g" ? [`p=${PRIORITIES[x]}`, "p"] : view.state[x] === "b" ? [`#${view.visits[x]}`, "list"] : undefined} />}
      nodeValues={({ visits }) => <NodeValues ids={EXAMPLE_GRAPH.nodes} columns={[
        { label: "p", role: "p", get: x => PRIORITIES[x] ?? "–" },
        { label: "Besøk", role: "list", get: x => visits[x] ?? "–" },
      ]} />}
      extra={({ queue }) => <PriorityQueue queue={queue} priorities={PRIORITIES} />}
    />
  );
}
