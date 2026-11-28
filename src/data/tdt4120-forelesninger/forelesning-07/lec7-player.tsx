// @ts-nocheck
import * as React from "react";
import { CodePanel } from "../shared/felles-simuleringer-clrs";
import { useSteps } from "../shared/felles-algoritmefigurer";
import { rt } from "../shared/felles-komponenter";
import "./lec7.css";

// Felles layout for forelesning 7, etter referansen Insertion-Sort (forelesning 1):
// Venstre kolonne: illustrasjonen helt øverst, deretter tabell/tekst under den, og den gule forklaringsboksen.
// Høyre kolonne, ovenfra og ned: navigasjonsknapper, hele pseudokoden, variabelpanelet (åpent) og tellere.
// Høyde på illustrasjon, tabellområde og gul boks er fast, så ingenting hopper mellom stegene.
// Ingen legende: farger forklares av pseudokoden, variabelpanelet og den gule boksen.
export function F7Player({ title, steps, render, extra, codeLines, pseudoPal, varDefs, intro, figH = 300, extraH = 0, explH = 96, codeTitle }) {
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  const active = st.line == null ? [] : Array.isArray(st.line) ? st.line : [st.line];
  const btn = { minHeight: 30, padding: "4px 9px", fontSize: 14 };
  const valOf = name => {
    const it = (st.vars || []).find(v => v[0] === name);
    return it ? it[1] : null;
  };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 8, margin: "12px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
        <b style={{ fontSize: 16 }}>{title}</b>
        <span className="counter">Steg {cur + 1}/{steps.length}</span>
      </div>
      {intro && <div style={{ fontSize: 15, margin: "4px 0 2px", lineHeight: 1.45 }}>{rt(intro)}</div>}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-start", marginTop: 6 }}>
        <div style={{ flex: "1 1 280px", minWidth: 0 }}>
          <div style={{ height: figH, minHeight: figH, position: "relative" }}>{render(st)}</div>
          {extraH > 0 && <div style={{ minHeight: extraH, marginTop: 14 }}>{extra ? extra(st) : null}</div>}
          <div style={{ marginTop: 8, padding: "6px 10px", borderRadius: 10, background: "#fef3c7", border: "1px solid #f59e0b", minHeight: explH, boxSizing: "border-box" }} aria-live="polite">
            <div style={{ fontSize: 17, fontWeight: 800 }}>{rt(st.banner)}</div>
            {st.what && <div style={{ fontSize: 15, marginTop: 2, lineHeight: 1.4 }}>{rt(st.what)}</div>}
            {st.cond && <div className="small" style={{ marginTop: 2, fontWeight: 800 }}>{rt(st.cond)}</div>}
            {st.why && <div className="muted" style={{ fontSize: 14, marginTop: 2 }}>{rt(st.why)}</div>}
          </div>
        </div>
        <div style={{ flex: "0 1 390px", minWidth: 290 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            <button onClick={S.reset} style={btn}>⏮ Start på nytt</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}>{S.play ? "⏸ Pause" : "▶ Spill av"}</button>
            <button onClick={S.next} disabled={cur >= steps.length - 1} style={btn}>Neste steg ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
          </div>
          {codeLines && (
            <div style={{ marginTop: 8 }}>
              <CodePanel lines={codeLines} active={active} next={st.nxt} maxH="none" pal={pseudoPal} />
            </div>
          )}
          <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: "var(--muted)", marginBottom: 2 }}>Variabler</div>
            {varDefs.map(d => {
              const v = valOf(d.name);
              return (
                <div key={d.name} style={{ display: "grid", gridTemplateColumns: "56px 66px 1fr", gap: 6, alignItems: "baseline", fontSize: 14, minHeight: 22 }}>
                  <span className={"var-name " + d.cls} style={{ fontWeight: 800 }}>{d.name}</span>
                  <span className={d.cls} style={{ fontWeight: 800 }}>{v === null || v === undefined ? "–" : String(v)}</span>
                  <span className="muted">{d.note}</span>
                </div>
              );
            })}
          </div>
          {st.counters && (
            <div className="counters" style={{ marginTop: 6, fontSize: 13 }}>
              {st.counters.map((c, k) => <span key={k} style={{ marginRight: 10 }}>{c[0]} <b>{c[1]}</b></span>)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
