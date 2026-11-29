// @ts-nocheck
// RELAX (forelesning 10). Grafen er hovedillustrasjonen. Simuleringen følger de tre linjene i RELAX-pseudokoden
// for ett eksempel, og viser ett eksempel der betingelsen ikke er oppfylt. Ingen rader og elementbokser.
// Farger: u er sky, v er indigo, d er oransje (som i pseudokoden), π er lilla, og kantvekten er mørk.
import * as React from "react";
import { CodePanel } from "../shared/felles-simuleringer-clrs";
import { rt } from "../shared/felles-komponenter";
import { useSteps } from "../shared/felles-algoritmeboard";
import { SpGraph, SPC } from "./lec10-sim";

// Eksemplet: avstanden til a er 5, avstanden til b er 10, og kanten a → b har vekt 2.
export const RLX_POS = { s: { x: 60, y: 150 }, a: { x: 210, y: 64 }, b: { x: 360, y: 150 } };
export const RLX_NAMES = ["s", "a", "b"];
export const RLX_EDGES = [["s", "a", 5], ["a", "b", 2], ["s", "b", 10]];

export const RELAX_CODE = [
  { hdr: true, t: "RELAX(u, v, w)" },
  { n: "1", ln: 1, t: "if v.d > u.d + w(u, v)" },
  { n: "2", ln: 2, t: "  v.d = u.d + w(u, v)" },
  { n: "3", ln: 3, t: "  v.π = u" }
];
const PAL = { u: "c-u8", v: "c-v8", d: "c-d8", "π": "c-pi8" };

// Fargene i forklaringene. Variabelnavn og verdier har samme farge. d-verdier er oransje, som i pseudokoden.
const UC = SPC.u, VC = SPC.v, DC = SPC.d, PC = SPC.pi, WC = "#334155";
const MU = "sky", MV = "indigo", MD = "d", MP = "purple";
const c = (col, s) => `[[${col}:${s}]]`;

// Forklaring av variablene i variabelpanelet (kort, med lysarkenes notasjon).
const DESC = {
  u: "noden vi kommer fra",
  v: "noden vi undersøker",
  w: "kantvekten",
  ud: "avstanden til u",
  vd: "gjeldende avstand til v",
  vp: "forgjengeren til v"
};

// ---------- Stegene ----------
export function relaxSteps() {
  const d = { s: 0, a: 5, b: 10 };
  const pi = { s: null, a: "s", b: "s" };
  const steps = [];
  const val = x => (x === Infinity ? "∞" : String(x));
  // Panelet viser verdiene for det aktuelle paret u, v i steget.
  const panel = (u, v, w) => ({
    u, v, w: String(w), ud: val(d[u]), vd: val(d[v]), vp: pi[v] || "–"
  });
  const push = o => steps.push(Object.assign({
    d: { ...d }, pi: { ...pi }, U: null, V: null, E: null, line: null,
    u: "–", v: "–", w: "–", ud: "–", vd: "–", vp: "–", eq: "", txt: "", cond: null
  }, o));

  push({
    eq: `${c(MV, "v")}.${c(MD, "d")} > ${c(MU, "u")}.${c(MD, "d")} + w(u,v)`,
    txt: "Den generelle testen for en kant u → v. Er det kortere å komme til v via u?"
  });

  // 1. Undersøk om veien via a er kortere enn den vi har til b.
  push(Object.assign({ U: "a", V: "b", E: "a-b", line: "1" }, panel("a", "b", 2), {
    eq: `${c(MD, "10")} > ${c(MD, "5")} + 2\n${c(MD, "10")} > ${c(MD, "7")}`,
    txt: "Veien via a er kortere enn 10.",
    cond: "Ja"
  }));

  // 2. Oppdater avstanden til b fra 10 til 7.
  d.b = 7;
  push(Object.assign({ U: "a", V: "b", E: "a-b", line: "2" }, panel("a", "b", 2), {
    eq: `${c(MV, "v")}.${c(MD, "d")} = ${c(MU, "u")}.${c(MD, "d")} + w(u,v) = 5 + 2 = ${c(MD, "7")}`,
    txt: `Avstanden til ${c(MV, "b")} oppdateres fra 10 til 7.`
  }));

  // 3. Oppdater forgjengeren til b.
  pi.b = "a";
  push(Object.assign({ U: "a", V: "b", E: "a-b", line: "3" }, panel("a", "b", 2), {
    eq: `${c(MV, "v")}.${c(MP, "π")} = ${c(MU, "u")}\nb.π = a`,
    txt: "Forgjengeren til b blir a. Den nye veien er s → a → b, med vekt 7."
  }));

  // Eksempel der betingelsen ikke er oppfylt: kanten s → b med vekt 10.
  push(Object.assign({ U: "s", V: "b", E: "s-b", line: "1" }, panel("s", "b", 10), {
    eq: `${c(MD, "7")} > ${c(MD, "0")} + 10\n${c(MD, "7")} > ${c(MD, "10")}`,
    txt: "Veien via s er ikke kortere. Ingen oppdatering.",
    cond: "Nei"
  }));

  push({
    eq: "b.d = 7 og b.π = a",
    txt: "Etter RELAX står b med avstand 7 og forgjenger a."
  });
  return steps;
}

export const RLX_STEPS = relaxSteps();

// Grafen: samme noder og kanter gjennom hele simuleringen. Tilstanden endres med hvert steg.
function RelGraph({ st }) {
  const nodes = RLX_NAMES.map(n => ({
    id: n, x: RLX_POS[n].x, y: RLX_POS[n].y, state: st.d[n] !== Infinity ? "g" : "w",
    ringU: st.U === n, ringV: st.V === n,
    tag: st.U === n ? "u" : st.V === n ? "v" : null,
    tagCol: st.U === n ? UC : VC, tagTop: true,
    sub: "d=" + (st.d[n] === Infinity ? "∞" : st.d[n]),
    pi: st.pi[n] || null
  }));
  const edges = RLX_EDGES.map(([a, b, w]) => ({ u: a, v: b, w, kind: st.E === a + "-" + b ? "cur" : st.pi[b] === a ? "tree" : "plain" }));
  return <SpGraph nodes={nodes} edges={edges} W={420} H={250} />;
}

// Forklaringen: én linje per uttrykk. Vanlig tekst og formler går gjennom rt.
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
      {line("u", st.u, UC, DESC.u)}
      {line("v", st.v, VC, DESC.v)}
      {line("w(u,v)", st.w, WC, DESC.w)}
      {line("u.d", st.ud, DC, DESC.ud)}
      {line("v.d", st.vd, DC, DESC.vd)}
      {line("v.π", st.vp, PC, DESC.vp)}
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
          <RelGraph st={st} />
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
            <CodePanel lines={RELAX_CODE} active={active} next={[]} pal={PAL} />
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
