// Avspilleren til spenntrærne og de disjunkte mengdene.
import type { ReactNode } from "react";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { FitFig } from "../../../../components/lesson/StepPlayer/FitFig";
import { StepPlayer } from "../../../../components/lesson/StepPlayer/StepPlayer";
import { CODE_COLOURS, CODE_WINDOW } from "./farger";
import { VariablePanel } from "./Paneler";
import type { SpanningTreeStep } from "./steg";
import { stepText } from "./tekst";

type SpanningTreePlayerProps<S extends SpanningTreeStep> = {
  title: string; steps: readonly S[]; code: readonly CodeLine[]; codeTitle: string;
  figure: (step: S) => ReactNode; figureWidth?: number; figureHeight?: number;
  /** The values of the nodes, beside the figure. */
  nodeValues?: (step: S) => ReactNode;
  /** The queue, the edges or the forest, below the figure. */
  extra?: (step: S) => ReactNode;
};
export function SpanningTreePlayer<S extends SpanningTreeStep>({ title, steps, code, codeTitle, figure, figureWidth = 380, figureHeight = 280, nodeValues, extra }: SpanningTreePlayerProps<S>) {
  return (
    <StepPlayer
      title={title}
      steps={steps}
      phase={steps[0].phase ? step => step.phase : undefined}
      figure={step => <FitFig w={figureWidth} h={figureHeight} maxScale={1.2}>{figure(step)}</FitFig>}
      besideFigure={nodeValues}
      belowFigure={extra}
      code={step => <PseudocodeWindow lines={code} active={step.line} next={step.next} title={codeTitle} colors={CODE_COLOURS} colorVars={CODE_WINDOW} />}
      variables={step => <VariablePanel vars={step.vars} />}
      explanation={step => ({
        heading: stepText(step.heading),
        text: stepText(step.text),
        extra: step.why && <div className="step-player-note">{stepText(step.why)}</div>,
        finished: step.final,
      })}
    />
  );
}
