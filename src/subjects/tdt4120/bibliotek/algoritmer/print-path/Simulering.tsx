import { useMemo } from "react";
import { ShortestPathPlayer } from "../../korteste-vei/Avspiller";
import { PATH_COLORS } from "../../korteste-vei/farger";
import { ShortestPathFigure } from "../../korteste-vei/GrafFigur";
import { Chips } from "../../korteste-vei/Paneler";
import { DIJKSTRA_EXAMPLE } from "../dijkstra/eksempler";
import { runDijkstra } from "../dijkstra/kjoring";
import { explainStep } from "./forklaring";
import { runPrintPath } from "./kjoring";
import { PRINT_PATH_CODE } from "./pseudokode";

const { graph, source } = DIJKSTRA_EXAMPLE;
const TARGET = "x";

/** Follows π in the tree that Dijkstra found. */
export function PrintPathSimulation() {
  const steps = useMemo(() => {
    const { d, pi } = runDijkstra(graph, source).at(-1)!;
    return runPrintPath(pi, source, TARGET).map(step => ({ ...step, d, pi }));
  }, []);
  return (
    <ShortestPathPlayer
      title={`PRINT-PATH: stien fra ${source} til ${TARGET}`}
      code={PRINT_PATH_CODE}
      codeTitle="PRINT-PATH (CLRS)"
      nodes={graph.V}
      steps={steps}
      phase={() => `PRINT-PATH(${source}, ${TARGET})`}
      figure={({ d, pi, v }) => <ShortestPathFigure graph={graph} d={d} pi={pi} finished={graph.V} u={v} showPi={false} />}
      belowFigure={({ output }) => <Chips label="Utskrift" items={output} color={PATH_COLORS.u} empty="ingen ennå" />}
      variables={({ v, pi }) => [["v", v], ["v.π", pi[v]]]}
      explain={step => explainStep(step, step, graph, source)}
    />
  );
}
