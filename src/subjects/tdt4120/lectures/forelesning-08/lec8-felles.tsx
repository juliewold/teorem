// Forelesning 8: stegene i simuleringene. Alle bruker den felles avspilleren.
import type { ReactNode } from "react";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { FitFig } from "../../../../components/lesson/StepPlayer/FitFig";
import { StepPlayer } from "../../../../components/lesson/StepPlayer/StepPlayer";
import { VarsPanel8, VCODE8, WIN8, lt8, type Var8 } from "./lec8-farger";

/** Ett steg: aktive linjer i pseudokoden, variabler, og teksten i den gule boksen. */
export type Step8 = {
  line: readonly string[]; banner: string; what: string; final?: boolean; vars: readonly Var8[]; phase?: { n: number; total: number; name: string };
};
type Sim8Props<S extends Step8> = {
  steps: readonly S[]; code: readonly CodeLine[]; title: string; figure: (step: S) => ReactNode;
  extra: (step: S) => ReactNode; nodeValues: (step: S) => ReactNode; maxScale?: number;
};
export function Sim8<S extends Step8>({ steps, code, title, figure, extra, nodeValues, maxScale = 1.2 }: Sim8Props<S>) {
  return (
    <StepPlayer
      title={title}
      steps={steps}
      phase={steps[0].phase && (({ phase }) => phase && `Fase ${phase.n} av ${phase.total}: ${phase.name}`)}
      figure={step => <FitFig w={520} h={300} maxScale={maxScale}>{figure(step)}</FitFig>}
      besideFigure={nodeValues}
      belowFigure={extra}
      code={step => <PseudocodeWindow lines={code} active={step.line} title={code[0].t} colors={VCODE8} colorVars={WIN8} />}
      variables={step => <VarsPanel8 vars={step.vars} />}
      explanation={step => ({ heading: lt8(step.banner), text: lt8(step.what), finished: step.final })}
    />
  );
}
