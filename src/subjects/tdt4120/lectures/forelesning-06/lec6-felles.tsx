// @ts-nocheck
// Felles ramme for simuleringene i forelesning 6, etter Insertion-Sort (forelesning 1, tema 4).
// Figuren til venstre. Til høyre: knapper, pseudokode (bare den som kjøres), variabelpanel og gul forklaringsboks.
// Under 820 px skjermbredde legges delene under hverandre. Algoritmeintroduksjonen står på temasiden, rett før simuleringen.
import { useContext } from "react";
import { SimulationPresentation } from "../../../../components/lesson/StepPlayer/simulationPresentation";
import * as React from "react";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { FitFig } from "../forelesning-04/lec4-felles";
import { VarsPanel6, YellowBox6, VCODE6, WIN6 } from "./lec6-farger";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

export function Sim6({ steps, code, title, renderFigure, figW = 700, figH = 420, maxScale = 1.2, minYellow = 80, desc = null, noCode = false, footer = null }) {
  const { showCode, showExplanation } = useContext(SimulationPresentation);
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  const active = Array.isArray(st.line) ? st.line.map(String) : st.line != null && st.line !== "" ? [String(st.line)] : [];
  const btn = { minHeight: 30, padding: "3px 8px", fontSize: 13 };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 8, margin: "10px 0" }}>
      <style>{`.sim6-grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:12px;align-items:start}.sim6-right{min-width:0}.sim6-nav{display:flex;flex-wrap:wrap;gap:4px;align-items:center}@media (max-width:820px){.sim6-grid{grid-template-columns:minmax(0,1fr)}}`}</style>
      <div className="sim6-grid">
        <div style={{ minWidth: 0 }}>
          <FitFig w={figW} h={figH} maxScale={Math.min(maxScale, 1)}>{renderFigure(st, cur)}</FitFig>
          {footer}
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
          {showCode && !noCode && code && <ReservertHoyde steg={steps} st={st} aktiv={active} vis={(s, a) => (
            <PseudocodeWindow lines={code} active={a} next={s.nxt} title={title} colors={VCODE6} colorVars={WIN6} fontSize="13px" lineHeight={1.35} />
          )} />}
          <ReservertHoyde steg={steps} st={st} vis={s => <VarsPanel6 vars={s.vars} desc={desc} />} />
          {showExplanation && <ReservertHoyde steg={steps} st={st} vis={s => <YellowBox6 st={s} minH={minYellow} />} />}
        </div>
      </div>
    </section>
  );
}
