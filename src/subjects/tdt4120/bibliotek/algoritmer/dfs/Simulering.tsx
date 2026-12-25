import { TraversalPlayer } from "../../graftraversering/Avspiller";
import { DfsFigure } from "../../graftraversering/DfsFigur";
import { EXAMPLE_GRAPH } from "../../graftraversering/eksempelgraf";
import { ItemRow, NodeValues } from "../../graftraversering/Paneler";
import { DFS_CODE } from "./pseudokode";
import { dfsSteps } from "./steg";

const STEPS = dfsSteps();

export function DfsSimulation() {
  return (
    <TraversalPlayer
      title="DFS fra A: d, f og kantklassifisering"
      steps={STEPS}
      code={DFS_CODE}
      figure={view => <DfsFigure view={view} graph={EXAMPLE_GRAPH} />}
      nodeValues={({ d, f, pi }) => <NodeValues ids={EXAMPLE_GRAPH.nodes} columns={[
        { label: "d", role: "d", get: x => d[x] ?? "–" },
        { label: "f", role: "f", get: x => f[x] ?? "–" },
        { label: "π", role: "pi", get: x => pi[x] ?? "–" },
      ]} />}
      extra={({ stack }) => <ItemRow title="Kallstakk S" items={stack} role="S" empty="ingen kall i gang" before="bunn →" after="← topp" />}
    />
  );
}
