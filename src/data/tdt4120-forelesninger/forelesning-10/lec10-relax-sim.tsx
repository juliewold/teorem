// @ts-nocheck
// RELAX (forelesning 10), etter CLRS figur 22.3 (4. utgave, side 632): to noder u og v, kanten u → v med vekt 2,
// avstandsestimatene står inne i nodene, og kanten som undersøkes er uthevet.
// Eksempel A: v.d blir mindre. Eksempel B: v.d er uendret.
// Farger: u sky, v indigo, d oransje (som i pseudokoden), π lilla. Kanten som undersøkes er gul.
import * as React from "react";
import { CodePanel } from "../shared/felles-simuleringer-clrs";
import { rt } from "../shared/felles-komponenter";
import { useSteps } from "../shared/felles-algoritmeboard";

export const RELAX_CODE = [
  { hdr: true, t: "RELAX(u, v, w)" },
  { n: "1", ln: 1, t: "if v.d > u.d + w(u, v)" },
  { n: "2", ln: 2, t: "  v.d = u.d + w(u, v)" },
  { n: "3", ln: 3, t: "  v.π = u" }
];
const PAL = { u: "c-u8", v: "c-v8", d: "c-d8", "π": "c-pi8" };
const U_C = "#0284c7", V_C = "#4f46e5", D_C = "#d97706", P_C = "#7c3aed", GUL = "#f59e0b";

// Markering i forklaringene: samme farger som i figuren og pseudokoden.
const c = (col, s) => `[[${col}:${s}]]`;
const DESC = {
  ud: "avstanden til u",
  vd: "gjeldende avstand til v",
  w: "kantvekten",
  vp: "forgjengeren til v"
};

// Ett steg per linje i pseudokoden, og ett steg for den generelle testen først.
export function relaxSteps() {
  const steps = [];
  const val = x => (x === Infinity ? "∞" : String(x));
  // Eksempel A: u.d = 5, v.d = 9, w = 2 (som CLRS figur 22.3a). Eksempel B: u.d = 5, v.d = 6, w = 2.
  const A = { ud: 5, vd: 9, vp: "–", w: 2 };
  const B = { ud: 5, vd: 6, vp: "–", w: 2 };
  let S = A;
  const push = o => steps.push(Object.assign({
    ud: val(S.ud), vd: val(S.vd), w: String(S.w), vp: S.vp, cur: null, line: null, eq: "", txt: "", cond: null
  }, o));

  push({
    cur: true,
    eq: `${c("indigo", "v")}.${c("d", "d")} > ${c("sky", "u")}.${c("d", "d")} + w(u,v)`,
    txt: "Den generelle testen for kanten u → v. Er det kortere å komme til v via u?"
  });

  // Eksempel A: betingelsen er oppfylt, og v oppdateres.
  push({
    cur: true, line: "1",
    eq: `${c("d", "9")} > ${c("d", "5")} + 2\n${c("d", "9")} > ${c("d", "7")}`,
    txt: "Veien via u gir 7, og 7 er mindre enn 9.",
    cond: "Ja"
  });
  S = { ...S, vd: 7 };
  push({
    cur: true, line: "2",
    eq: `${c("indigo", "v")}.${c("d", "d")} = ${c("sky", "u")}.${c("d", "d")} + w(u,v) = 5 + 2 = ${c("d", "7")}`,
    txt: "Avstanden til v oppdateres fra 9 til 7."
  });
  S = { ...S, vp: "u" };
  push({
    cur: true, line: "3",
    eq: `${c("indigo", "v")}.${c("purple", "π")} = ${c("sky", "u")}`,
    txt: "Forgjengeren til v blir u."
  });

  // Eksempel B: nye verdier, og betingelsen er ikke oppfylt. Ingen oppdatering.
  S = B;
  push({
    cur: true, line: "1",
    eq: `${c("d", "6")} > ${c("d", "5")} + 2\n${c("d", "6")} > ${c("d", "7")}`,
    txt: "Veien via u gir 7, og 7 er ikke mindre enn 6. Ingen oppdatering.",
    cond: "Nei"
  });
  return steps;
}

export const RLX_STEPS = relaxSteps();

// Figuren: to noder og én kant. Estimatene står inne i nodene, og navnene over. Kanten som undersøkes er gul.
function RelFig({ st }) {
  const uX = 80, vX = 280, Y = 100, R = 36;
  const cur = st.cur ? GUL : "#64748b";
  return (
    <svg viewBox="0 0 360 190" width="100%" style={{ display: "block", maxWidth: 420, margin: "0 auto", overflow: "visible" }} role="img" aria-label="RELAX">
      <defs>
        <marker id="rlx-arrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0,0 L10,5 L0,10 z" fill={cur} />
        </marker>
      </defs>
      <line x1={uX + R} y1={Y} x2={vX - R - 2} y2={Y} stroke={cur} strokeWidth="4.5" markerEnd="url(#rlx-arrow)" />
      <text x={(uX + vX) / 2} y={Y - 14} textAnchor="middle" fontSize="20" fontWeight="800" style={{ fill: "#0f172a" }}>{"w = " + st.w}</text>
      <text x={uX} y={Y - R - 14} textAnchor="middle" fontSize="22" fontWeight="900" style={{ fill: U_C }}>u</text>
      <circle cx={uX} cy={Y} r={R} fill="#ffffff" stroke="#334155" strokeWidth="2.5" />
      <text x={uX} y={Y + 8} textAnchor="middle" fontSize="26" fontWeight="900" style={{ fill: D_C }}>{st.ud}</text>
      <text x={vX} y={Y - R - 14} textAnchor="middle" fontSize="22" fontWeight="900" style={{ fill: V_C }}>v</text>
      <circle cx={vX} cy={Y} r={R} fill="#ffffff" stroke="#334155" strokeWidth="2.5" />
      <text x={vX} y={Y + 8} textAnchor="middle" fontSize="26" fontWeight="900" style={{ fill: D_C }}>{st.vd}</text>
      <text x={vX} y={Y + R + 26} textAnchor="middle" fontSize="18" fontWeight="800" style={{ fill: P_C }}>{"π = " + st.vp}</text>
    </svg>
  );
}

function relRich(str) {
  if (!str) return null;
  return str.split("\n").map((line, i) => <div key={i}>{rt(line)}</div>);
}

// Variabelpanelet: én linje per variabel, navn og verdi i samme farge, og en kort forklaring.
function RelVars({ st }) {
  const line = (name, val, col, desc) => (
    <div style={{ fontSize: 15, fontWeight: 800, color: col, lineHeight: 1.5 }}>
      {name} = {val}
      <span style={{ fontWeight: 500, color: "var(--muted)", fontSize: 13 }}>{"  "}— {desc}</span>
    </div>
  );
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 10 }}>
      {line("u.d", st.ud, D_C, DESC.ud)}
      {line("v.d", st.vd, D_C, DESC.vd)}
      {line("w(u,v)", st.w, "#334155", DESC.w)}
      {line("v.π", st.vp, P_C, DESC.vp)}
    </div>
  );
}

const CODE_H = 140;
const MIN_EXPL = 130;

export function SimRelax() {
  const S = useSteps(RLX_STEPS.length);
  const cur = Math.min(S.i, RLX_STEPS.length - 1);
  const st = RLX_STEPS[cur];
  const active = st.line ? [st.line] : [];
  const btn = { minHeight: 30, padding: "4px 9px", fontSize: 14 };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 8, margin: "12px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
        <b style={{ fontSize: 16 }}>RELAX: er det kortere å komme til v via u?</b>
        <span className="counter">Steg {cur + 1}/{RLX_STEPS.length}</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-start", marginTop: 6 }}>
        <div style={{ flex: "1 1 360px", minWidth: 0 }}>
          <RelFig st={st} />
        </div>
        <div style={{ flex: "0 1 340px", minWidth: 280 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            <button onClick={S.reset} style={btn}>⏮ Start på nytt</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}>{S.play ? "⏸ Pause" : "▶ Spill av"}</button>
            <button onClick={S.next} disabled={cur >= RLX_STEPS.length - 1} style={btn}>Neste steg ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
          </div>
          <div style={{ marginTop: 8, height: CODE_H }}>
            <CodePanel lines={RELAX_CODE} active={active} next={[]} maxH={CODE_H} pal={PAL} />
          </div>
          <RelVars st={st} />
          <div style={{ marginTop: 8, padding: "6px 10px", borderRadius: 10, background: "#fef3c7", border: "1px solid #f59e0b", minHeight: MIN_EXPL, boxSizing: "border-box" }} aria-live="polite">
            <div style={{ fontSize: 17, fontWeight: 800 }}>{relRich(st.eq)}</div>
            {st.txt && <div style={{ fontSize: 15, marginTop: 2, lineHeight: 1.4 }}>{rt(st.txt)}</div>}
            {st.cond && <div className="small" style={{ marginTop: 2, fontWeight: 800 }}>Svar: {st.cond}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
