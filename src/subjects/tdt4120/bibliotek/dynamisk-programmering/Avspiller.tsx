// Avspilleren til dynamisk programmering.
import type { ReactNode } from "react";
import { activeLines, type CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { FitFig } from "../../../../components/lesson/StepPlayer/FitFig";
import { StepPlayer } from "../../../../components/lesson/StepPlayer/StepPlayer";
import { CODE_WINDOW, VARIABLE_COLOURS } from "./farger";
import type { DynamicProgrammingStep } from "./steg";
import { stepText } from "./tekst";
import { VariablePanel } from "./Variabelpanel";

type DynamicProgrammingPlayerProps<S extends DynamicProgrammingStep> = {
  title: string; steps: readonly S[];
  /** Without code, only the variables and the explanation are shown. */
  code?: readonly CodeLine[]; codeTitle?: string;
  figure: (step: S) => ReactNode; figureWidth: number; figureHeight: number;
  /** What the variables mean, in the panel. */
  meaning?: Readonly<Record<string, string>>;
};
export function DynamicProgrammingPlayer<S extends DynamicProgrammingStep>({ title, steps, code, codeTitle, figure, figureWidth, figureHeight, meaning = {} }: DynamicProgrammingPlayerProps<S>) {
  return (
    <StepPlayer
      title={title}
      steps={steps}
      columns="even"
      figure={step => <FitFig w={figureWidth} h={figureHeight} maxScale={1}>{figure(step)}</FitFig>}
      code={code && (step => <PseudocodeWindow lines={code} active={activeLines(steps, step)} title={codeTitle} colors={VARIABLE_COLOURS} colorVars={CODE_WINDOW} fontSize={13} lineHeight={1.35} />)}
      variables={step => <VariablePanel vars={step.vars} meaning={meaning} />}
      explanation={step => ({ heading: stepText(step.heading), text: step.text && stepText(step.text) })}
    />
  );
}
