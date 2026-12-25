import { TraversalPlayer } from "../../graftraversering/Avspiller";
import { DfsFigure } from "../../graftraversering/DfsFigur";
import { ItemRow, NodeValues } from "../../graftraversering/Paneler";
import { CLOTHES } from "./eksempler";
import { TOPOLOGICAL_SORT_CODE } from "./pseudokode";
import { topologicalSortSteps } from "./steg";

const STEPS = topologicalSortSteps(CLOTHES);

export function TopologicalSortSimulation() {
  return (
    <TraversalPlayer
      title="Topologisk sortering: listen bygges fra venstre"
      steps={STEPS}
      code={TOPOLOGICAL_SORT_CODE}
      figure={view => <DfsFigure view={view} graph={CLOTHES} />}
      nodeValues={({ d, f }) => <NodeValues ids={CLOTHES.nodes} columns={[
        { label: "d", role: "d", get: x => d[x] ?? "–" },
        { label: "f", role: "f", get: x => f[x] ?? "–" },
      ]} />}
      extra={({ finished }) => <ItemRow title="Resultatlisten: den sist ferdige først" items={[...finished].reverse()} role="list" empty="tom ennå" before="først →" />}
      maxScale={1.5}
    />
  );
}
