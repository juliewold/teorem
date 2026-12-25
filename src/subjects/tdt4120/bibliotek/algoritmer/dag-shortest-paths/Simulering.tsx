import { useMemo } from "react";
import { ShortestPathPlayer } from "../../korteste-vei/Avspiller";
import { ShortestPathFigure } from "../../korteste-vei/GrafFigur";
import { relaxVariables } from "../../korteste-vei/tekst";
import { DAG_EXAMPLE } from "./eksempler";
import { ProcessingOrder } from "./Figur";
import { explainStep, phaseOf } from "./forklaring";
import { runDagShortestPaths } from "./kjoring";
import { DAG_CODE } from "./pseudokode";

const { graph, source } = DAG_EXAMPLE;

export function DagSimulation() {
  const steps = useMemo(() => runDagShortestPaths(graph, source), []);
  return (
    <ShortestPathPlayer
      title="DAG-Shortest-Paths: nodene er i topologisk rekkefølge"
      code={DAG_CODE}
      codeTitle="Dag-Shortest-Paths"
      nodes={graph.V}
      steps={steps}
      phase={phaseOf}
      figure={({ d, pi, finished, u, relaxed }) => <ShortestPathFigure graph={graph} d={d} pi={pi} finished={finished} u={u} v={relaxed?.v} />}
      belowFigure={step => <ProcessingOrder step={step} />}
      variables={({ relaxed }) => relaxed && relaxVariables(relaxed)}
      explain={step => explainStep(step, source)}
    />
  );
}
