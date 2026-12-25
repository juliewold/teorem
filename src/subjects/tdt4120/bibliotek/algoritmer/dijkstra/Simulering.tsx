import { useMemo } from "react";
import { ShortestPathPlayer } from "../../korteste-vei/Avspiller";
import { ShortestPathFigure } from "../../korteste-vei/GrafFigur";
import { relaxVariables } from "../../korteste-vei/tekst";
import { DIJKSTRA_EXAMPLE, type DijkstraExample } from "./eksempler";
import { DijkstraSets } from "./Figur";
import { explainStep, hasNegativeEdge, phaseOf } from "./forklaring";
import { runDijkstra } from "./kjoring";
import { DIJKSTRA_CODE } from "./pseudokode";

/** The simulation from lecture 10. Pass another example to show another graph. */
export function DijkstraSimulation({ example = DIJKSTRA_EXAMPLE }: { example?: DijkstraExample }) {
  const { graph, source, title } = example;
  const steps = useMemo(() => runDijkstra(graph, source), [graph, source]);
  return (
    <ShortestPathPlayer
      title={title}
      code={DIJKSTRA_CODE}
      codeTitle="Dijkstra"
      nodes={graph.V}
      steps={steps}
      phase={phaseOf}
      figure={({ d, pi, S, u, relaxed }) => <ShortestPathFigure graph={graph} d={d} pi={pi} finished={S} u={u} v={relaxed?.v} />}
      belowFigure={step => <DijkstraSets step={step} finished={!hasNegativeEdge(example)} />}
      variables={({ relaxed }) => relaxed && relaxVariables(relaxed)}
      explain={step => explainStep(step, example)}
    />
  );
}
