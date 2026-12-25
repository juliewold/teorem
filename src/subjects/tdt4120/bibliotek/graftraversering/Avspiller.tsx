// Avspilleren til algoritmene som traverserer en graf.
import type { ReactNode } from "react";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { FitFig } from "../../../../components/lesson/StepPlayer/FitFig";
import { StepPlayer } from "../../../../components/lesson/StepPlayer/StepPlayer";
import { CODE_COLOURS, CODE_WINDOW } from "./farger";
import { VariablePanel } from "./Paneler";
import type { TraversalStep } from "./steg";
import { stepText } from "./tekst";

type TraversalPlayerProps<View> = {
  title: string; steps: readonly TraversalStep<View>[]; code: readonly CodeLine[];
  figure: (view: View, step: TraversalStep<View>) => ReactNode;
  /** The values of the nodes, beside the figure. */
  nodeValues: (view: View) => ReactNode;
  /** The queue, the stack or the result, below the figure. */
  extra: (view: View) => ReactNode;
  maxScale?: number;
};
export function TraversalPlayer<View>({ title, steps, code, figure, nodeValues, extra, maxScale = 1.2 }: TraversalPlayerProps<View>) {
  return (
    <StepPlayer
      title={title}
      steps={steps}
      phase={steps[0].phase && (({ phase }) => phase && `Fase ${phase.n} av ${phase.total}: ${phase.name}`)}
      figure={step => <FitFig w={520} h={300} maxScale={maxScale}>{figure(step.view, step)}</FitFig>}
      besideFigure={({ view }) => nodeValues(view)}
      belowFigure={({ view }) => extra(view)}
      code={step => <PseudocodeWindow lines={code} active={step.line} title={code[0].t} colors={CODE_COLOURS} colorVars={CODE_WINDOW} />}
      variables={step => <VariablePanel vars={step.vars} />}
      explanation={step => ({ heading: stepText(step.heading), text: stepText(step.text), finished: step.final })}
    />
  );
}
