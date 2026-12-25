// Felles ramme for simuleringene i forelesning 6, etter Insertion-Sort (forelesning 1, tema 4).
// Figuren til venstre. Til høyre: knapper, pseudokode (bare den som kjøres), variabelpanel og gul forklaringsboks.
// Under 820 px skjermbredde legges delene under hverandre. Algoritmeintroduksjonen står på temasiden, rett før simuleringen.
import { useContext, type ReactNode } from "react";
import { SimulationPresentation } from "../../../../components/lesson/StepPlayer/simulationPresentation";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { FitFig } from "../../../../components/lesson/StepPlayer/FitFig";
import { VarsPanel6, YellowBox6, VCODE6, VCOL6, WIN6, type Var6 } from "./lec6-farger";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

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
  title?: string;
  renderFigure: (st: S) => ReactNode;
  figW: number;
  figH: number;
  minYellow?: number;
  desc?: Record<string, string>;
};
export function Sim6<S extends Step6>({ steps, code, title, renderFigure, figW, figH, minYellow = 80, desc }: SimProps<S>) {
  const { showCode, showExplanation } = useContext(SimulationPresentation);
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  const active = st.line != null ? [String(st.line)] : [];
  const btn = { minHeight: 30, padding: "3px 8px", fontSize: 13 };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 8, margin: "10px 0" }}>
      <style>{`.sim6-grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:12px;align-items:start}.sim6-right{min-width:0}.sim6-nav{display:flex;flex-wrap:wrap;gap:4px;align-items:center}@media (max-width:820px){.sim6-grid{grid-template-columns:minmax(0,1fr)}}`}</style>
      <div className="sim6-grid">
        <div style={{ minWidth: 0 }}>
          <FitFig w={figW} h={figH} maxScale={1}>{renderFigure(st)}</FitFig>
        </div>
        <div className="sim6-right">
          <div className="sim6-nav">
            <button onClick={S.reset} style={btn}>⏮ Start</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}><SimPlayLabel playing={S.play} /></button>
            <button onClick={S.next} disabled={cur >= steps.length - 1} style={btn}>Neste ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
            <span className="counter" style={{ marginLeft: "auto", fontSize: 13 }}>Steg {cur + 1}/{steps.length}</span>
          </div>
          {showCode && code && <ReservertHoyde steg={steps} st={st} aktiv={active} vis={(_, a) => (
            <PseudocodeWindow lines={code} active={a} title={title} colors={VCODE6} colorVars={WIN6} fontSize="13px" lineHeight={1.35} />
          )} />}
          <ReservertHoyde steg={steps} st={st} vis={s => <VarsPanel6 vars={s.vars} desc={desc} />} />
          {showExplanation && <ReservertHoyde steg={steps} st={st} vis={s => <YellowBox6 eq={s.eq} txt={s.txt} minH={minYellow} />} />}
        </div>
      </div>
    </section>
  );
}
