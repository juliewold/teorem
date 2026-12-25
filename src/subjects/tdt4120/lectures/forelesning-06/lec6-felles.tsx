// Forelesning 6: stegene og tabellene i simuleringene, og koblingen fra stegene til den felles avspilleren.
// Algoritmeintroduksjonen står på temasiden, rett før simuleringen.
import type { ReactNode } from "react";
import { activeLines, type CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { FitFig } from "../../../../components/lesson/StepPlayer/FitFig";
import { StepPlayer } from "../../../../components/lesson/StepPlayer/StepPlayer";
import { VarsPanel6, VCODE6, VCOL6, WIN6, lt6, type Var6 } from "./lec6-farger";

/** Et steg i en simulering. line er linjen i pseudokoden, eq er overskriften i den gule boksen og txt er forklaringen. */
export type Step6 = { line?: string | number | null; vars: readonly Var6[]; eq: string; txt: string };

/** En celle i tabellene for LCS og ryggsekk. src er en celle verdien hentes fra. */
type Celle6 = { val: string | number; state: "todo" | "done" | "cur" | "src"; color: string };
export type Tabell6 = Celle6[][];
export type Pos6 = { i: number; j: number };
/** Pilen går fra cellen som trenger verdien, til cellen den hentes fra. mk er pilspissen. */
export type Pil6 = { r1: number; c1: number; r2: number; c2: number; color: string; mk: string };
export const tomTabell6 = (rader: number, kolonner: number, color: string): Tabell6 =>
  Array.from({ length: rader }, () => Array.from({ length: kolonner }, () => ({ val: "", state: "todo", color })));
export const kopi6 = (t: Tabell6): Tabell6 => t.map(rad => rad.map(c => ({ ...c })));
/** Markerer cellen som regnes ut. Tabellen må være en kopi. */
export function merk6(t: Tabell6, cur?: Pos6 | null) {
  if (cur) t[cur.i][cur.j] = { ...t[cur.i][cur.j], state: "cur", color: VCOL6.j };
  return t;
}

type SimProps<S extends Step6> = {
  steps: readonly S[];
  /** Uten pseudokode vises bare variablene og forklaringen. */
  code?: readonly CodeLine[];
  title: string;
  /** Kallet, som står over pseudokoden. */
  codeTitle?: string;
  renderFigure: (st: S) => ReactNode;
  figW: number;
  figH: number;
  desc?: Record<string, string>;
};
export function Sim6<S extends Step6>({ steps, code, title, codeTitle, renderFigure, figW, figH, desc }: SimProps<S>) {
  return (
    <StepPlayer
      title={title}
      steps={steps}
      columns="even"
      figure={step => <FitFig w={figW} h={figH} maxScale={1}>{renderFigure(step)}</FitFig>}
      code={code && (step => <PseudocodeWindow lines={code} active={activeLines(steps, step)} title={codeTitle} colors={VCODE6} colorVars={WIN6} fontSize={13} lineHeight={1.35} />)}
      variables={step => <VarsPanel6 vars={step.vars} desc={desc} />}
      explanation={step => ({ heading: lt6(step.eq), text: step.txt && lt6(step.txt) })}
    />
  );
}
