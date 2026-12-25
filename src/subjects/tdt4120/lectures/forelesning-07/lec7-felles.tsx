// Forelesning 7: stegene i simuleringene, og koblingen fra stegene til den felles avspilleren.
import type { ReactNode } from "react";
import { activeLines, type CodeLine, type NextLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { FitFig } from "../../../../components/lesson/StepPlayer/FitFig";
import { StepCounters } from "../../../../components/lesson/StepPlayer/StepCounters";
import { StepPlayer } from "../../../../components/lesson/StepPlayer/StepPlayer";
import { rt } from "../shared/felles-komponenter";
import { VarsPanel7, VCODE7, WIN7, lt, type Tekst7, type Var7 } from "./lec7-farger";
import "./lec7.css";

/** Ett steg: aktive linjer i pseudokoden, variablene og teksten i den gule boksen. nxt er linjen som følger av en test. */
export type Step7 = Tekst7 & {
  line: string | readonly string[] | null;
  vars: readonly Var7[];
  nxt?: readonly NextLine[];
  counters?: readonly (readonly [name: string, value: number])[];
};
type SimProps<S extends Step7> = {
  steps: readonly S[];
  /** Uten pseudokode vises bare variablene og forklaringen, og eventuelt en liten tabell (side). */
  code?: readonly CodeLine[];
  title: string;
  /** Navnet på algoritmen, som står over pseudokoden. */
  codeTitle?: string;
  intro?: string;
  renderFigure: (st: S) => ReactNode;
  figW?: number;
  figH: number;
  desc: Record<string, string>;
  /** Innhold under figuren. */
  extra?: (st: S) => ReactNode;
  /** En liten tabell over variablene. */
  side?: (st: S) => ReactNode;
};
export function Sim7<S extends Step7>({ steps, code, title, codeTitle, intro, renderFigure, figW = 520, figH, desc, extra, side }: SimProps<S>) {
  return (
    <StepPlayer
      title={title}
      steps={steps}
      columns="even"
      intro={intro && <p className="step-player-intro">{rt(intro)}</p>}
      figure={step => <FitFig w={figW} h={figH} maxScale={1.3}>{renderFigure(step)}</FitFig>}
      belowFigure={extra}
      code={code && (step => <PseudocodeWindow lines={code} active={activeLines(steps, step)} next={step.nxt} title={codeTitle} colors={VCODE7} colorVars={WIN7} fontSize={13} lineHeight={1.35} />)}
      variables={step => <>{side?.(step)}<VarsPanel7 vars={step.vars} desc={desc} /></>}
      explanation={step => ({
        heading: lt(step.banner), text: step.what && lt(step.what), finished: step.final,
        extra: step.cond && <div className="step-player-answer">{lt(step.cond)}</div>,
      })}
      footer={steps.some(step => step.counters) ? step => <StepCounters counters={step.counters} /> : undefined}
    />
  );
}
