import { TraversalPlayer } from "../../graftraversering/Avspiller";
import { EXAMPLE_ADJACENCY, EXAMPLE_GRAPH, EXAMPLE_START } from "../../graftraversering/eksempelgraf";
import { ItemRow, NodeValues } from "../../graftraversering/Paneler";
import { TraversalFigure } from "../../graftraversering/TraverseringFigur";
import { BFS_CODE } from "./pseudokode";
import { bfsSteps } from "./steg";

const STEPS = bfsSteps(EXAMPLE_ADJACENCY, EXAMPLE_START, "D");

export function BfsSimulation() {
  return (
    <TraversalPlayer
      title={`BFS fra ${EXAMPLE_START}: kø, d og π`}
      steps={STEPS}
      code={BFS_CODE}
      figure={view => <TraversalFigure view={view} nodeLabel={x => (view.d[x] === undefined ? undefined : [`d=${view.d[x]}`, "d"])} />}
      nodeValues={({ d, pi }) => <NodeValues ids={EXAMPLE_GRAPH.nodes} columns={[
        { label: "d", role: "d", get: x => d[x] ?? "–" },
        { label: "π", role: "pi", get: x => pi[x] ?? "–" },
      ]} />}
      extra={({ queue }) => <ItemRow title="Kø Q" items={queue} role="Q" empty="Q er tom" before="front →" after="← bak" />}
    />
  );
}
