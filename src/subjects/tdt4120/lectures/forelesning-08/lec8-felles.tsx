// Felles ramme for simuleringene i forelesning 8, etter forelesning 7 (Sim7). Høyre kolonne leser samme brikker som figuren.
// Venstre: figuren, skalert så den får plass, og under den køen, stakken eller tabellen.
// Høyre: knapper, Mac-kodevindu med original pseudokode (eller en datastruktur der det ikke finnes pseudokode),
// variabelpanel, og under den den gule forklaringsboksen.
import { useContext, type ReactNode } from "react";
import { SimulationPresentation } from "../../../../components/lesson/StepPlayer/simulationPresentation";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { FitFig } from "../forelesning-04/lec4-felles";
import { VarsPanel8, YellowBox8, VCODE8, WIN8, type Var8 } from "./lec8-farger";
import "./lec8.css";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

/** Ett steg: aktive linjer i pseudokoden, variabler, og teksten i den gule boksen. */
export type Step8 = {
  line: readonly string[]; banner: string; what: string; final?: boolean; vars: readonly Var8[]; phase?: { n: number; total: number; name: string };
};
type Sim8Props<S extends Step8> = {
  steps: readonly S[]; code: readonly CodeLine[]; title: string; figure: (step: S) => ReactNode;
  extra: (step: S) => ReactNode; nodeValues: (step: S) => ReactNode; maxScale?: number;
};
const FIG_W = 520, FIG_H = 300;
export function Sim8<S extends Step8>({ steps, code, title, figure, extra, nodeValues, maxScale = 1.2 }: Sim8Props<S>) {
  const { showCode, showExplanation } = useContext(SimulationPresentation);
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  const btn = { minHeight: 32, padding: "4px 9px", fontSize: 14 };
  return (
    <section className="lec8-sim" data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "baseline" }}>
        <b style={{ fontSize: 16 }}>{title}</b>
        <span style={{ fontSize: 14, color: "var(--muted)" }}>Steg {cur + 1}/{steps.length}</span>
      </div>
      {st.phase && <div style={{ margin: "6px 0 0", padding: "3px 10px", borderRadius: 10, background: "var(--line)", fontWeight: 600, fontSize: 14, display: "inline-block" }}>Fase {st.phase.n} av {st.phase.total}: {st.phase.name}</div>}
      <div className="sim8-grid" style={{ marginTop: 6 }}>
        <div style={{ minWidth: 0 }}>
          <div className="lec8-figure-values">
            <FitFig w={FIG_W} h={FIG_H} maxScale={maxScale}>{figure(st)}</FitFig>
            <div className="lec8-values">{nodeValues(st)}</div>
          </div>
          <ReservertHoyde steg={steps} st={st} vis={s => <div style={{ marginTop: 6 }}>{extra(s)}</div>} />
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
            <button onClick={S.reset} style={btn}>⏮ Start</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}><SimPlayLabel playing={S.play} /></button>
            <button onClick={S.next} disabled={cur >= steps.length - 1} style={btn}>Neste ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
          </div>
          {showCode && (
            <ReservertHoyde steg={steps} st={st} aktiv={[...st.line]} vis={(_, a) => (
              <div style={{ marginTop: 6 }}>
                <PseudocodeWindow lines={code} active={a} title={code[0].t} colors={VCODE8} colorVars={WIN8} fontSize="clamp(12px, 2.4vw, 15px)" />
              </div>
            )} />
          )}
          <ReservertHoyde steg={steps} st={st} vis={s => <VarsPanel8 vars={s.vars} />} />
          {showExplanation && <ReservertHoyde steg={steps} st={st} vis={s => <YellowBox8 st={s} />} />}
        </div>
      </div>
    </section>
  );
}
