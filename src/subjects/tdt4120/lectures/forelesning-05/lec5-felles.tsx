// @ts-nocheck
// Felles ramme for simuleringene i forelesning 5. Figuren er til venstre, og pseudokoden, variabelpanelet
// og den gule forklaringsboksen er til høyre. Algoritmeintroduksjonen står på temasiden, ikke i simuleringen.
// Pseudokodevinduet viser hele koden uten intern scrolling. Ett steg kan markere flere linjer samtidig.
import { useContext } from "react";
import { SimulationPresentation } from "../../../../components/lesson/StepPlayer/simulationPresentation";
import * as React from "react";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { FitFig } from "../forelesning-04/lec4-felles";
import { VarsPanel5, YellowBox5, VCODE, WIN5 } from "./lec5-farger";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

export function Sim5({ steps, code, title, renderFigure, figW = 700, figH = 400, maxScale = 1.25, minYellow = 96, desc = null, varColors = VCODE, winVars = WIN5, noCode = false }) {
  const { showCode, showExplanation } = useContext(SimulationPresentation);
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  // Siste steg («Ferdig!») har ingen egen kodelinje. Da står den siste aktive linjen fortsatt markert.
  let lin = st.line;
  if (st.final) for (let j = cur; (lin === null || lin === undefined || lin === "") && j > 0; j--) lin = steps[j - 1].line;
  let active = Array.isArray(lin) ? lin.map(String) : lin != null && lin !== "" ? [String(lin)] : [];
  // Sluttsteget markerer bare én linje: den siste som ble utført.
  if (st.final && active.length > 1) active = [active[active.length - 1]];
  const btn = { minHeight: 32, padding: "4px 9px", fontSize: 14 };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 340px", minWidth: 0 }}>
          <FitFig w={figW} h={figH} maxScale={maxScale}>{renderFigure(st, cur)}</FitFig>
        </div>
        <div style={{ flex: "0 1 440px", minWidth: 300 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
            <button onClick={S.reset} style={btn}>⏮ Start</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}><SimPlayLabel playing={S.play} /></button>
            <button onClick={S.next} disabled={cur >= steps.length - 1} style={btn}>Neste ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
            <span className="counter" style={{ marginLeft: "auto", fontSize: 14 }}>Steg {cur + 1}/{steps.length}</span>
          </div>
          {showCode && !noCode && <ReservertHoyde steg={steps} st={st} aktiv={active} vis={(s, a) => (
            <div style={{ marginTop: 6 }}>
              <PseudocodeWindow lines={code} active={a} next={s.nxt} title={title} colors={varColors} colorVars={winVars} fontSize={13} lineHeight={1.35} />
            </div>
          )} />}
          {/* Variabelpanelet og den gule boksen står i samme reserverte felt, så det ikke blir tomrom mellom dem. */}
          <ReservertHoyde steg={steps} st={st} vis={s => (
            <div>
              <VarsPanel5 vars={s.vars} desc={desc} />
              {showExplanation && <YellowBox5 st={s} minH={minYellow} />}
            </div>
          )} />
          {st.counters && st.counters.length > 0 && (
            <div className="counters" style={{ marginTop: 6, fontSize: 13 }}>
              {st.counters.map(([name, val], k) => <span key={k} style={{ marginRight: 12 }}>{name} <b>{val}</b></span>)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
