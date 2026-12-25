import { useState } from "react";
import { TraversalPlayer } from "../../graftraversering/Avspiller";
import { EXAMPLE_ADJACENCY, EXAMPLE_GRAPH, EXAMPLE_START } from "../../graftraversering/eksempelgraf";
import { ItemRow, NodeValues } from "../../graftraversering/Paneler";
import { TraversalFigure } from "../../graftraversering/TraverseringFigur";
import { bfsSteps } from "../bfs/steg";
import { BFS_PRINT_PATH_CODE } from "./pseudokode";
import { bfsPrintPathSteps } from "./steg";

const { pi } = bfsSteps(EXAMPLE_ADJACENCY, EXAMPLE_START, "D").at(-1)!.view;
const STEPS = { D: bfsPrintPathSteps(pi, EXAMPLE_START, "D"), F: bfsPrintPathSteps(pi, EXAMPLE_START, "F") };

export function BfsPrintPathSimulation() {
  const [target, setTarget] = useState<keyof typeof STEPS>("D");
  return <>
    <label>Målnode <select value={target} onChange={event => setTarget(event.target.value as keyof typeof STEPS)}>
      <option value="D">D (nåbar)</option>
      <option value="F">F (unåbar)</option>
    </select></label>
    <TraversalPlayer
      key={target}
      title={`Print-Path fra ${EXAMPLE_START} til ${target}`}
      steps={STEPS[target]}
      code={BFS_PRINT_PATH_CODE}
      figure={view => <TraversalFigure view={view} />}
      nodeValues={() => <NodeValues ids={EXAMPLE_GRAPH.nodes} columns={[{ label: "π", role: "pi", get: x => pi[x] }]} />}
      extra={({ output }) => <ItemRow title="Utskrift" items={output} role="list" empty="Ingen noder skrevet ut ennå" />}
    />
  </>;
}
