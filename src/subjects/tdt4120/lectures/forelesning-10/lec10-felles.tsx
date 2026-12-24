// @ts-nocheck
// Forelesning 10: felles ramme og grafkomponent. Samme oppbygging som Sim9 i forelesning 9:
// figur til venstre, og høyre kolonne med knapper, Mac-kodevindu, variabelpanel og gul forklaringsboks.
import { useContext } from "react";
import { SimulationPresentation } from "../../../../components/lesson/StepPlayer/simulationPresentation";
import * as React from "react";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { EXPLANATION_COLORS, PATH_CODE_VARS, PATH_COLORS } from "../../bibliotek/korteste-vei/farger";
import { EstimateTable, VariablePanel } from "../../bibliotek/korteste-vei/Paneler";
import { markedText } from "../../bibliotek/korteste-vei/tekst";
import { GUL_BOKS } from "../shared/felles-gul-boks";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";

import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";


// Kort algoritmeintroduksjon før simuleringen: problem, input og resultat (én eller to linjer hver).
export function SimIntro10({ problem, input, resultat }) {
  return (
    <div className="rule" style={{ fontSize: 15 }}>
      <div><b>Problem:</b> {markedText(problem)}</div>
      {input && <div><b>Input:</b> {markedText(input)}</div>}
      {resultat && <div><b>Resultat:</b> {markedText(resultat)}</div>}
    </div>
  );
}

// Den gule forklaringsboksen: overskrift (eq) og én kort forklaring (txt). Farger fra EXPLANATION_COLORS for kontrast.
// final: siste steg. Overskriften starter med «Ferdig!» i grønt (avsnitt 31).
function YellowBox10({ eq, txt, minH = 96, extra = null, final = false }) {
  return (
    <div aria-live="polite" style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: minH, boxSizing: "border-box", color: "#1c1917" }}>
      {eq && <div style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.4 }}>{final && <span style={{ color: EXPLANATION_COLORS.ok, fontWeight: 600, marginRight: 8 }}>Ferdig!</span>}{markedText(eq, EXPLANATION_COLORS)}</div>}
      {txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{markedText(txt, EXPLANATION_COLORS)}</div>}
      {extra}
    </div>
  );
}

// Felles ramme for RELAX, Bellman-Ford, DAG-Shortest-Paths og PRINT-PATH. Dijkstra bruker StepPlayer.
// steps: [{ line, phase, banner, what, vars: [[navn, verdi]] }]. figure(st) returnerer SVG for steget.
export function Sim10({ steps, code, title, macTitle, figure, minYellow = 90, lineFor = null, extra = null, nodeIds = null }) {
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
    <section data-sim="1" style={{ containerType: "inline-size", border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <style>{`.sim10-grid,.sim10-figure-values{display:grid;gap:12px;align-items:start;grid-template-columns:minmax(0,1fr)}@container (min-width:720px){.sim10-grid{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr)}}@container (min-width:940px){.sim10-figure-values{grid-template-columns:minmax(0,1fr) auto}}`}</style>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "baseline" }}>
        <b style={{ fontSize: 16 }}>{title}</b>
        <span style={{ fontSize: 14, color: "var(--muted)" }}>Steg {cur + 1}/{steps.length}</span>
      </div>
      {st.phase && <div style={{ margin: "6px 0 0", padding: "3px 10px", borderRadius: 10, background: "var(--line)", fontWeight: 600, fontSize: 14, display: "inline-block" }}>{st.phase}</div>}
      <div className="sim10-grid" style={{ marginTop: 6 }}>
        <div style={{ minWidth: 0 }}>
          <div className="sim10-figure-values">
            <div style={{ minWidth: 0 }}>{figure(st, cur)}</div>
            {nodeIds && <EstimateTable nodes={nodeIds} d={st.f.d} pi={st.f.pi} marked={[st.f.u, st.f.v]} />}
          </div>
          {extra && <ReservertHoyde steg={steps} st={st} vis={s => <div style={{ marginTop: 6 }}>{extra(s, steps.indexOf(s))}</div>} />}
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
            <button onClick={S.reset} style={btn}>⏮ Start</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}><SimPlayLabel playing={S.play} /></button>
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
            <PseudocodeWindow lines={code} active={active} title={macTitle || "Pseudokode"} colors={PATH_COLORS} colorVars={PATH_CODE_VARS} fontSize="clamp(12px, 2.4vw, 15px)" />
          </div>}
          <ReservertHoyde steg={steps} st={st} vis={s => <VariablePanel vars={s.vars} />} />
          {showExplanation && <ReservertHoyde steg={steps} st={st} vis={s => <YellowBox10 eq={s.banner} txt={s.what} minH={minYellow} final={steps.indexOf(s) === steps.length - 1} extra={s.why ? <div style={{ fontSize: 14, marginTop: 4, color: "#57534e" }}>{markedText(s.why)}</div> : null} />} />}
        </div>
      </div>
    </section>
  );
}
