// Avspilleren til de grådige algoritmene.
import type { ReactNode } from "react";
import { activeLines, type CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { FitFig } from "../../../../components/lesson/StepPlayer/FitFig";
import { StepCounters } from "../../../../components/lesson/StepPlayer/StepCounters";
import { StepPlayer } from "../../../../components/lesson/StepPlayer/StepPlayer";
import { CODE_COLOURS, CODE_WINDOW } from "./farger";
import type { GreedyStep } from "./steg";
import { stepText } from "./tekst";
import { VariablePanel } from "./Variabelpanel";

type GreedyPlayerProps<S extends GreedyStep> = {
  title: string; steps: readonly S[];
  /** Without code, only the variables and the explanation are shown. */
  code?: readonly CodeLine[]; codeTitle?: string;
  intro?: string;
  figure: (step: S) => ReactNode; figureWidth?: number; figureHeight: number;
  /** The queue or the codes, below the figure. */
  extra?: (step: S) => ReactNode;
  /** A small table above the variables. */
  table?: (step: S) => ReactNode;
  /** What the variables mean, in the panel. */
  meaning: Readonly<Record<string, string>>;
};
export function GreedyPlayer<S extends GreedyStep>({ title, steps, code, codeTitle, intro, figure, figureWidth = 520, figureHeight, extra, table, meaning }: GreedyPlayerProps<S>) {
  return (
    <StepPlayer
      title={title}
      steps={steps}
      columns="even"
      intro={intro && <p className="step-player-intro">{intro}</p>}
      figure={step => <FitFig w={figureWidth} h={figureHeight} maxScale={1.3}>{figure(step)}</FitFig>}
      belowFigure={extra}
      code={code && (step => <PseudocodeWindow lines={code} active={activeLines(steps, step)} next={step.next} title={codeTitle} colors={CODE_COLOURS} colorVars={CODE_WINDOW} fontSize={13} lineHeight={1.35} />)}
      variables={step => <>{table?.(step)}<VariablePanel vars={step.vars} meaning={meaning} /></>}
      explanation={step => ({
        heading: stepText(step.heading), text: step.text && stepText(step.text), finished: step.final,
        extra: step.answer && <div className="step-player-answer">{stepText(step.answer)}</div>,
      })}
      footer={steps.some(step => step.counters) ? step => <StepCounters counters={step.counters} /> : undefined}
    />
  );
}
