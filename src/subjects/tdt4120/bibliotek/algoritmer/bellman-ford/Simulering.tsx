import { useMemo } from "react";
import { ShortestPathPlayer } from "../../korteste-vei/Avspiller";
import { ShortestPathFigure } from "../../korteste-vei/GrafFigur";
import { BELLMAN_FORD_EXAMPLE, type BellmanFordExample } from "./eksempler";
import { explainStep, phaseOf, variablesOf } from "./forklaring";
import { runBellmanFord } from "./kjoring";
import { BELLMAN_FORD_CODE } from "./pseudokode";

export function BellmanFordSimulation({ example = BELLMAN_FORD_EXAMPLE }: { example?: BellmanFordExample }) {
  const { title, graph, source, order } = example;
  const steps = useMemo(() => runBellmanFord(graph, source, order), [graph, source, order]);
  return (
    <ShortestPathPlayer
      title={title}
      code={BELLMAN_FORD_CODE}
      codeTitle="Bellman-Ford"
      nodes={graph.V}
      steps={steps}
      phase={step => phaseOf(step, example)}
      jumpBetweenPhases
      figure={({ d, pi, relaxed }) => <ShortestPathFigure graph={graph} d={d} pi={pi} u={relaxed?.u} v={relaxed?.v} />}
      variables={step => variablesOf(step, example)}
      explain={step => explainStep(step, example)}
    />
  );
}
