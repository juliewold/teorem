// @ts-nocheck
// Felles ramme for simuleringene i forelesning 7, lik kompakt layout som forelesning 6 (Sim6, standard avsnitt 29).
// Venstre: figuren, knappene og den gule boksen. Høyre: Mac-kodevindu (bare relevant pseudokode) og variabelpanel.
// Under 820 px legges delene under hverandre.
// Algoritmeintroduksjonen står på temasiden, rett før simuleringen.
import * as React from "react";
import { Mac5 } from "../forelesning-05/lec5-mac";
import { useSteps } from "../shared/felles-algoritmefigurer";
import { FitFig } from "../forelesning-04/lec4-felles";
import { VarsPanel7, YellowBox7, VCODE7, WIN7, lt7 } from "./lec7-farger";
import { rt } from "../shared/felles-komponenter";
import "./lec7.css";
import { ReservertHoyde } from "../shared/felles-stabil-hoyde";

export function Sim7({ steps, code, title, renderFigure, figW = 520, figH = 300, maxScale = 1.2, minYellow = 80, desc = null, noCode = false, extra = null, extraH = 0, footer = null, intro = null }) {
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  const active = Array.isArray(st.line) ? st.line.map(String) : st.line != null && st.line !== "" ? [String(st.line)] : [];
  const btn = { minHeight: 30, padding: "3px 8px", fontSize: 13 };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 8, margin: "10px 0" }}>
      <style>{`.sim7-grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:12px;align-items:start}.sim7-right{min-width:0}@media (max-width:820px){.sim7-grid{grid-template-columns:minmax(0,1fr)}}`}</style>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "baseline" }}>
        <b style={{ fontSize: 15 }}>{title}</b>
        <span className="counter" style={{ fontSize: 13 }}>Steg {cur + 1}/{steps.length}</span>
      </div>
      {intro && <div style={{ fontSize: 15, margin: "4px 0 2px", lineHeight: 1.45 }}>{rt(intro)}</div>}
      <div className="sim7-grid" style={{ marginTop: 4, gridTemplateColumns: noCode ? "minmax(0,1fr)" : undefined }}>
        <div style={{ minWidth: 0 }}>
          <FitFig w={figW} h={figH} maxScale={Math.min(maxScale, 1)}>{renderFigure(st, cur)}</FitFig>
          {extraH > 0 && <ReservertHoyde steg={steps} st={st} vis={s => <div style={{ minHeight: extraH, marginTop: 8 }}>{extra ? extra(s) : null}</div>} />}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, alignItems: "center", marginTop: 4 }}>
            <button onClick={S.reset} style={btn}>⏮ Start</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}>{S.play ? "⏸ Pause" : "▶ Spill av"}</button>
            <button onClick={S.next} disabled={cur >= steps.length - 1} style={btn}>Neste ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
          </div>
          <ReservertHoyde steg={steps} st={st} vis={s => <YellowBox7 eq={s.eq || s.banner} txt={s.txt || s.what} minH={minYellow}
            extra={<>
              {s.cond && <div style={{ fontSize: 14, marginTop: 4, fontWeight: 800 }}>{lt7OrText(s.cond)}</div>}
              {s.why && <div style={{ fontSize: 14, marginTop: 3, color: "#57534e" }}>{lt7OrText(s.why)}</div>}
            </>} />} />
          {noCode && <ReservertHoyde steg={steps} st={st} vis={s => <VarsPanel7 vars={s.vars} desc={desc} />} />}
          {footer}
        </div>
        {!noCode && (
          <div className="sim7-right">
            {code && <ReservertHoyde steg={steps} st={st} aktiv={active} vis={(s, a) => (
              <Mac5 lines={code} active={a} next={s.nxt} title={title} varColors={VCODE7} winVars={WIN7} codeFont="13px" lineHeight={1.35} />
            )} />}
            <ReservertHoyde steg={steps} st={st} vis={s => <VarsPanel7 vars={s.vars} desc={desc} />} />
            {st.counters && <div className="counters" style={{ marginTop: 6, fontSize: 13 }}>
              {st.counters.map((c, k) => <span key={k} style={{ marginRight: 10 }}>{c[0]} <b>{c[1]}</b></span>)}
            </div>}
          </div>
        )}
      </div>
    </section>
  );
}

// Forklaringslinjer under den gule boksen kan ha variabelmarkering (samme farger som i figuren).
function lt7OrText(s) { return lt7(s); }
