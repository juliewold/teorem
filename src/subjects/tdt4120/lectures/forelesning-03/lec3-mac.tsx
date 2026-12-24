// @ts-nocheck
// Felles simuleringsramme for forelesning 3, etter Insertion-Sort (forelesning 1).
// Venstre: illustrasjonen (tre, tabell eller rekursjonstre), så stor som kolonnen tillater.
// Høyre: knapper, mørkt Mac-kodevindu med aktiv linje, kompakt variabelpanel med farget tekst, gul forklaringsboks, tellere.
import { GUL_BOKS } from "../shared/felles-gul-boks";
import * as React from "react";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { rich3, VAR3 } from "./lec3-layout";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

// Indekser (p, q, r, i, j, k) vises som avrundede piller. Verdier vises som firkanter.
const INDEX_NAMES = { p: 1, q: 1, r: 1, i: 1, j: 1, k: 1 };

export function CompactVars({ vars }) {
  if (!vars || !vars.length) return null;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, val, col], k) => {
        const isIdx = INDEX_NAMES[name] === 1;
        const shown = val === null || val === undefined ? "–" : String(val);
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontWeight: 600, fontSize: 15, color: col }}>{name}</span>
            <span style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
              minWidth: isIdx ? 30 : 36, height: isIdx ? 26 : 34, padding: "0 8px",
              borderRadius: isIdx ? 999 : 8, border: "2px solid " + col, color: col,
              background: "var(--surface)", fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums"
            }}>{shown}</span>
          </span>
        );
      })}
    </div>
  );
}

// Den gule forklaringsboksen, med fargede tallbokser (rich3).
export function ExplYellow({ st, minH = 110 }) {
  return (
    <div style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: minH, boxSizing: "border-box" }} aria-live="polite">
      {st.eq && <div style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.35 }}>{rich3(st.eq)}</div>}
      {st.txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{rich3(st.txt)}</div>}
      {st.cond && <div style={{ fontSize: 14, marginTop: 4, fontWeight: 600 }}>Svar: {rich3(st.cond)}</div>}
    </div>
  );
}

export function MacFrame({ steps, codeLines, renderFigure, title = "Pseudokode", codeMaxH = 300, minExpl = 110 }) {
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  const active = st.line != null && st.line !== "" ? [String(st.line)] : [];
  const btn = { minHeight: 30, padding: "4px 9px", fontSize: 14 };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 8, margin: "12px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 380px", minWidth: 0 }}>
          <ReservertHoyde steg={steps} st={st} vis={s => renderFigure(s, steps.indexOf(s))} />
        </div>
        <div style={{ flex: "0 1 370px", minWidth: 290 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
            <button onClick={S.reset} style={btn}>⏮ Start på nytt</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}><SimPlayLabel playing={S.play} /></button>
            <button onClick={S.next} disabled={cur >= steps.length - 1} style={btn}>Neste steg ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
          </div>
          <span className="counter" style={{ display: "block", textAlign: "right", fontSize: 14, marginTop: 4 }}>Steg {cur + 1}/{steps.length}</span>
          <ReservertHoyde steg={steps} st={st} aktiv={active} vis={(s, a) => (
            <div style={{ marginTop: 6 }}>
              <PseudocodeWindow lines={codeLines} active={a} next={s.nxt} title={title} maxHeight={codeMaxH} />
            </div>
          )} />
          <ReservertHoyde steg={steps} st={st} vis={s => <CompactVars vars={s.vars} />} />
          <ReservertHoyde steg={steps} st={st} vis={s => <ExplYellow st={s} minH={minExpl} />} />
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
