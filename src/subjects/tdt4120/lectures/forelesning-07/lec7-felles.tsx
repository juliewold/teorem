// Felles ramme for simuleringene i forelesning 7, etter Insertion-Sort-oppsettet (visuell standard, avsnitt 29 og 32).
// Venstre: figuren, knappene og eventuell reservert tekst under figuren. Høyre: pseudokode, variabelpanel og gul boks.
// Simuleringer uten pseudokode har samme høyre kolonne, med variabelpanel og gul boks, og eventuelt en liten tabell.
// Under 820 px skjermbredde legges delene under hverandre.
import { useContext, type ReactNode } from "react";
import { SimulationPresentation } from "../../../../components/lesson/StepPlayer/simulationPresentation";
import type { CodeLine, NextLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { FitFig } from "../../../../components/lesson/StepPlayer/FitFig";
import { VarsPanel7, YellowBox7, VCODE7, WIN7, type Tekst7, type Var7 } from "./lec7-farger";
import "./lec7.css";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import { rt } from "../shared/felles-komponenter";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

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
  intro?: string;
  renderFigure: (st: S) => ReactNode;
  figW?: number;
  figH: number;
  minYellow?: number;
  desc: Record<string, string>;
  /** Innhold under figuren. Høyden er reservert, så siden ikke hopper mellom stegene. */
  extra?: (st: S) => ReactNode;
  extraH?: number;
  side?: (st: S) => ReactNode;
  sideH?: number;
  /** Den gule boksen er mørk i mørkt tema. */
  morkGul?: boolean;
};
const linjer = (line: Step7["line"]) => (line === null ? [] : typeof line === "string" ? [line] : [...line]);

export function Sim7<S extends Step7>({ steps, code, title, intro, renderFigure, figW = 520, figH, minYellow = 96, desc, extra, extraH = 0, side, sideH = 0, morkGul = false }: SimProps<S>) {
  const { showCode, showExplanation } = useContext(SimulationPresentation);
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  // Sluttsteget har ingen egen kodelinje. Da står den siste utførte linjen fortsatt markert, og bare den.
  let active = linjer(st.line);
  if (st.final) {
    for (let j = cur; !active.length && j > 0; j--) active = linjer(steps[j - 1].line);
    active = active.slice(-1);
  }
  const btn = { minHeight: 30, padding: "3px 8px", fontSize: 13 };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 8, margin: "10px 0" }}>
      <style>{`.sim7-grid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:12px;align-items:start}.sim7-right{min-width:0}@media (max-width:820px){.sim7-grid{grid-template-columns:minmax(0,1fr)}}`}</style>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "baseline" }}>
        <b style={{ fontSize: 15 }}>{title}</b>
        <span className="counter" style={{ fontSize: 13 }}>Steg {cur + 1}/{steps.length}</span>
      </div>
      {intro && <div style={{ fontSize: 15, margin: "4px 0 2px", lineHeight: 1.45 }}>{rt(intro)}</div>}
      <div className="sim7-grid" style={{ marginTop: 4 }}>
        <div style={{ minWidth: 0 }}>
          <FitFig w={figW} h={figH} maxScale={1.3}>{renderFigure(st)}</FitFig>
          {extra && <ReservertHoyde steg={steps} st={st} vis={s => <div style={{ minHeight: extraH, marginTop: 8 }}>{extra(s)}</div>} />}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, alignItems: "center", marginTop: 4 }}>
            <button onClick={S.reset} style={btn}>⏮ Start</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}><SimPlayLabel playing={S.play} /></button>
            <button onClick={S.next} disabled={cur >= steps.length - 1} style={btn}>Neste ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
          </div>
        </div>
        <div className="sim7-right">
          {showCode && code && <ReservertHoyde steg={steps} st={st} aktiv={active} vis={(s, a) => (
            <PseudocodeWindow lines={code} active={a} next={s.nxt} title={title} colors={VCODE7} colorVars={WIN7} fontSize="13px" lineHeight={1.35} />
          )} />}
          {side && <ReservertHoyde steg={steps} st={st} vis={s => <div style={{ minHeight: sideH }}>{side(s)}</div>} />}
          <ReservertHoyde steg={steps} st={st} vis={s => <VarsPanel7 vars={s.vars} desc={desc} />} />
          {showExplanation && <ReservertHoyde steg={steps} st={st} vis={s => <YellowBox7 st={s} minH={minYellow} mork={morkGul} />} />}
          {st.counters && <div className="counters" style={{ marginTop: 6, fontSize: 13 }}>
            {st.counters.map((c, k) => <span key={k} style={{ marginRight: 10 }}>{c[0]} <b>{c[1]}</b></span>)}
          </div>}
        </div>
      </div>
    </section>
  );
}
