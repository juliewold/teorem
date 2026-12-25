import { useMemo } from "react";
import { StepPlayer } from "../../../../../components/lesson/StepPlayer/StepPlayer";
import { EXPLANATION_COLORS } from "../../korteste-vei/farger";
import { EstimateTable, VariablePanel } from "../../korteste-vei/Paneler";
import { markedText, relaxVariables } from "../../korteste-vei/tekst";
import { DIJKSTRA_EXAMPLE, type DijkstraExample } from "./eksempler";
import { DijkstraFigure, DijkstraSets } from "./Figur";
import { explainStep, hasNegativeEdge, phaseOf } from "./forklaring";
import { runDijkstra, type DijkstraStep } from "./kjoring";
import { DijkstraCode } from "./Kodevindu";

function explanation(step: DijkstraStep, example: DijkstraExample) {
  const { heading, text } = explainStep(step, example);
  return {
    heading: markedText(heading, EXPLANATION_COLORS),
    text: markedText(text, EXPLANATION_COLORS),
    finished: step.action === "done",
  };
}

/** The simulation from lecture 10. Pass another example to show another graph. */
export function DijkstraSimulation({ example = DIJKSTRA_EXAMPLE }: { example?: DijkstraExample }) {
  const { graph, source, title } = example;
  const steps = useMemo(() => runDijkstra(graph, source), [graph, source]);
  return (
    <StepPlayer
      title={title}
      steps={steps}
      columns="even"
      phase={phaseOf}
      figure={step => <DijkstraFigure step={step} graph={graph} />}
      besideFigure={({ d, pi, u, relaxed }) => <EstimateTable nodes={graph.V} d={d} pi={pi} marked={[u, relaxed?.v]} />}
      belowFigure={step => <DijkstraSets step={step} finished={!hasNegativeEdge(example)} />}
      code={step => <DijkstraCode active={step.lines} />}
      variables={step => step.relaxed && <VariablePanel vars={relaxVariables(step.relaxed)} />}
      explanation={step => explanation(step, example)}
    />
  );
}
