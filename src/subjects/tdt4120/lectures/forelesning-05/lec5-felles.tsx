// Forelesning 5: koblingen fra stegene til den felles avspilleren. Algoritmeintroduksjonen står på temasiden, ikke i simuleringen.
import type { ReactNode } from "react";
import { activeLines, type CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { FitFig } from "../../../../components/lesson/StepPlayer/FitFig";
import { StepCounters } from "../../../../components/lesson/StepPlayer/StepCounters";
import { StepPlayer } from "../../../../components/lesson/StepPlayer/StepPlayer";
import { VarsPanel5, VCODE, WIN5, lt5 } from "./lec5-farger";
import type { Step5 } from "./lec5-steg";

type SimProps<F> = {
  steps: readonly Step5<F>[];
  /** Uten pseudokode vises bare variablene og forklaringen. */
  code?: readonly CodeLine[];
  title: string;
  /** Kallet, som står over pseudokoden. */
  codeTitle?: string;
  renderFigure: (fig: F) => ReactNode;
  figH: number;
  maxScale?: number;
  desc: Record<string, string>;
};
export function Sim5<F>({ steps, code, title, codeTitle, renderFigure, figH, maxScale = 1.25, desc }: SimProps<F>) {
  return (
    <StepPlayer
      title={title}
      steps={steps}
      figure={step => <FitFig w={700} h={figH} maxScale={maxScale}>{renderFigure(step.fig)}</FitFig>}
      code={code && (step => <PseudocodeWindow lines={code} active={activeLines(steps, step)} next={step.nxt} title={codeTitle} colors={VCODE} colorVars={WIN5} fontSize={13} lineHeight={1.35} />)}
      variables={step => <VarsPanel5 vars={step.vars} desc={desc} />}
      explanation={step => ({ heading: lt5(step.eq), text: step.txt && lt5(step.txt), answer: step.cond, finished: step.final })}
      footer={steps.some(step => step.counters.length) ? step => <StepCounters counters={step.counters} /> : undefined}
    />
  );
}
