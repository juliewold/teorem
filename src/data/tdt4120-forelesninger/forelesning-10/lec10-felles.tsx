// @ts-nocheck
// Forelesning 10: felles ramme og grafkomponent. Samme oppbygging som Sim9 i forelesning 9:
// figur til venstre, og høyre kolonne med knapper, Mac-kodevindu, variabelpanel og gul forklaringsboks.
import { useContext } from "react";
import { SimulationPresentation } from "../shared/simulationPresentation";
import * as React from "react";
import { Mac5 } from "../forelesning-05/lec5-mac";
import { useSteps } from "../shared/felles-algoritmefigurer";
import { FitFig } from "../forelesning-04/lec4-felles";
import { VarsPanel10, YellowBox10, VCODE10, WIN10, EDGE10, STATE10, lt10, VCOL10 } from "./lec10-farger";
import { ReservertHoyde } from "../shared/felles-stabil-hoyde";

export { G10, R10, dd, wt } from "./lec10-graf";

// Kort algoritmeintroduksjon før simuleringen: problem, input og resultat (én eller to linjer hver).
export function SimIntro10({ problem, input, resultat }) {
  return (
    <div className="rule" style={{ fontSize: 15 }}>
      <div><b>Problem:</b> {lt10(problem)}</div>
      {input && <div><b>Input:</b> {lt10(input)}</div>}
      {resultat && <div><b>Resultat:</b> {lt10(resultat)}</div>}
    </div>
  );
}

// Felles ramme for simuleringene i forelesning 10.
// steps: [{ line, phase, banner, what, vars: [[navn, verdi]] }]. figure(st) returnerer SVG for steget.
export function Sim10({ steps, code, title, macTitle, figure, figW = 380, figH = 310, maxScale = 1.2, minYellow = 90, lineFor = null, extra = null }) {
  const { showCode, showExplanation } = useContext(SimulationPresentation);
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  const lineSet = lineFor ? lineFor(st) : st.line;
  const active = Array.isArray(lineSet) ? lineSet.map(String) : lineSet != null && lineSet !== "" ? [String(lineSet)] : [];
  const btn = { minHeight: 32, padding: "4px 9px", fontSize: 14 };
  // Runder: steg med roundStart markerer starten av en runde (Bellman-Ford). Hopp går direkte dit.
  const roundIdx = steps.map((x, k) => (x.roundStart ? k : -1)).filter(k => k >= 0);
  const nextRound = roundIdx.find(k => k > cur) ?? null;
  const prevRound = [...roundIdx].reverse().find(k => k < cur) ?? 0;
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <style>{`.sim10-grid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(300px,1fr);gap:14px;align-items:start}@media (max-width:820px){.sim10-grid{grid-template-columns:minmax(0,1fr)}}`}</style>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "baseline" }}>
        <b style={{ fontSize: 16 }}>{title}</b>
        <span style={{ fontSize: 14, color: "var(--muted)" }}>Steg {cur + 1}/{steps.length}</span>
      </div>
      {st.phase && <div style={{ margin: "6px 0 0", padding: "3px 10px", borderRadius: 10, background: "var(--line)", fontWeight: 800, fontSize: 14, display: "inline-block" }}>{st.phase}</div>}
      <div className="sim10-grid" style={{ marginTop: 6 }}>
        <div style={{ minWidth: 0 }}>
          <FitFig w={figW} h={figH} maxScale={maxScale}>{figure(st, cur)}</FitFig>
          {extra && <ReservertHoyde steg={steps} st={st} vis={s => <div style={{ marginTop: 6 }}>{extra(s, steps.indexOf(s))}</div>} />}
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
            <button onClick={S.reset} style={btn}>⏮ Start</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}>{S.play ? "⏸ Pause" : "▶ Spill av"}</button>
            <button onClick={S.next} disabled={cur >= steps.length - 1} style={btn}>Neste ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
          </div>
          {roundIdx.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center", marginTop: 5 }}>
              <button onClick={() => S.go(prevRound)} disabled={cur === 0} style={btn}>⤺ Forrige runde</button>
              <button onClick={() => S.go(nextRound)} disabled={nextRound === null} style={btn}>Neste runde ⤻</button>
              <span className="small muted">Runde-hopp går til første steg i neste runde.</span>
            </div>
          )}
          {showCode && code && <div style={{ marginTop: 6 }}>
            <Mac5 lines={code} active={active} next={[]} title={macTitle || "Pseudokode"} varColors={VCODE10} winVars={WIN10} codeFont="clamp(12px, 2.4vw, 15px)" />
          </div>}
          <ReservertHoyde steg={steps} st={st} vis={s => <VarsPanel10 vars={s.vars} />} />
          {showExplanation && <ReservertHoyde steg={steps} st={st} vis={s => <YellowBox10 eq={s.banner} txt={s.what} minH={minYellow} final={steps.indexOf(s) === steps.length - 1} extra={s.why ? <div style={{ fontSize: 14, marginTop: 4, color: "#57534e" }}>{lt10(s.why)}</div> : null} />} />}
        </div>
      </div>
    </section>
  );
}
