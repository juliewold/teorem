// @ts-nocheck
// Forelesning 8: én fargestandard for variablene, brukt i pseudokode, variabelpanel, figur, tabeller, kø/stakk og gul boks.
// Fargene er de delte tokenene --v-* (forelesninger.css), slik de er i forelesning 1–7. Samme variabel har samme farge overalt.
// Nodenes tilstand (hvit, grå, svart) er fyll på nodene, og er ikke en variabelfarge.
import { GUL_BOKS } from "../shared/felles-gul-boks";
import * as React from "react";

export const VCOL8 = {
  u: "var(--v-i)",      // noden vi behandler (blå)
  v: "var(--v-L)",      // nabo vi sjekker (cyan)
  Q: "var(--v-C)",      // køen Q (oliven)
  S: "var(--v-R)",      // stakken S, kallstakken (rose)
  d: "var(--v-j)",      // d: avstand (BFS) eller starttid (DFS) (oransje)
  f: "var(--v-key)",    // f: sluttid (fiolett)
  pi: "var(--v-p)",     // π: forgjenger (brun)
  time: "var(--v-k)",   // time: klokken (fuchsia)
  s: "var(--v-A)",      // s: startnoden (grønnturkis)
  p: "var(--v-z)",      // p: prioritet (skiferblå)
  list: "var(--v-r)"    // resultatlisten i topologisk sortering (grønn)
};

// Pseudokode: samme farge som variabelpanelet.
export const VCODE8 = { ...VCOL8, "π": VCOL8.pi };

// Mørkt kodevindu: lysere varianter av de samme tokenene, lesbare i begge moduser.
export const WIN8 = {
  "--v-i": "#7fb0ff", "--v-L": "#67d4f7", "--v-C": "#a3e635", "--v-R": "#ff9fb8", "--v-j": "#ffb07a",
  "--v-key": "#c4a7ff", "--v-k": "#e879f9", "--v-A": "#5ee0d2", "--v-p": "#e0b07a", "--v-z": "#cbd5e1", "--v-r": "#7ee69b"
};

// Gjenkjenner variabler i ren tekst, slik at de får riktig farge uten markering.
// Regler: d[X], f[X], π[X], time, u, v, Q, S, s, og u.d / v.d / u.f / v.f / u.π / v.π.
const LB = "(?<![A-Za-zÆØÅæøåπ])", RB = "(?![A-Za-zÆØÅæøåπ])";
const AUTO8 = new RegExp(LB + "(u\\.d|v\\.d|d\\[[^\\]]+\\]|u\\.f|v\\.f|f\\[[^\\]]+\\]|u\\.π|v\\.π|π\\[[^\\]]+\\]|time|u|v|Q|S|s)" + RB, "g");
function autoKey(t) {
  if (/^(u\.d|v\.d|d\[)/.test(t)) return "d";
  if (/^(u\.f|v\.f|f\[)/.test(t)) return "f";
  if (/^(u\.π|v\.π|π\[)/.test(t)) return "pi";
  return t;
}
// Tekst med [[nøkkel:tekst]] (eksplisitt) og automatisk fargelegging av variabler i ren tekst.
const MARK8 = /\[\[([A-Za-zπ]+):([^\]]*)\]\]/g;
function auto(s, prefix) {
  const out = [];
  let last = 0, m, k = 0;
  AUTO8.lastIndex = 0;
  while ((m = AUTO8.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const key = autoKey(m[0]);
    out.push(<span key={prefix + "a" + k++} style={{ color: VCOL8[key] || "var(--fg)", fontWeight: 800 }}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
export function lt8(s) {
  if (typeof s !== "string") return s;
  const out = [];
  let last = 0, m, idx = 0;
  MARK8.lastIndex = 0;
  while ((m = MARK8.exec(s))) {
    if (m.index > last) out.push(...auto(s.slice(last, m.index), "p" + idx));
    const key = m[1] === "π" ? "pi" : m[1];
    out.push(<span key={"c" + idx++} style={{ color: VCOL8[key] || "var(--fg)", fontWeight: 800 }}>{m[2]}</span>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(...auto(s.slice(last), "t" + idx));
  return out;
}

// Variabelpanelet: navn og verdi i variabelfarge. Ingen forklaringstekst her; den står i gul boks.
export function VarsPanel8({ vars }) {
  if (!vars || !vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, val], k) => {
        const col = VCOL8[name] || "var(--fg)";
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontWeight: 900, fontSize: 15, color: col }}>{name}</span>
            <span style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
              minWidth: 34, minHeight: 30, maxWidth: "100%", padding: "3px 8px", lineHeight: 1.35, textAlign: "center",
              borderRadius: 8, border: "2px solid " + col, color: col,
              background: "var(--surface)", fontWeight: 800, fontSize: 15, fontVariantNumeric: "tabular-nums", whiteSpace: "normal"
            }}>{val === null || val === undefined ? "–" : String(val)}</span>
          </span>
        );
      })}
    </div>
  );
}

// Den gule forklaringsboksen: overskrift (eq) og én kort forklaring (txt). Fargene følger variablene.
export function YellowBox8({ eq, txt, minH = 96, extra = null }) {
  return (
    <div aria-live="polite" style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: minH, boxSizing: "border-box", color: "#1c1917" }}>
      {eq && <div style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.4 }}>{lt8(eq)}</div>}
      {txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{lt8(txt)}</div>}
      {extra}
    </div>
  );
}

// Tabell med verdier som firkanter og indekser som piller. Radene har variabelens farge.
export function TabellBoks({ ids, rows }) {
  const cols = `auto repeat(${ids.length}, minmax(36px, 1fr))`;
  return (
    <div style={{ display: "grid", gridTemplateColumns: cols, gap: 5, alignItems: "center", margin: "6px 0", maxWidth: "100%", overflowX: "auto" }}>
      <span />
      {ids.map(v => <span key={"h" + v} style={{ textAlign: "center", fontWeight: 800, fontSize: 14, borderRadius: 999, background: "var(--line)", padding: "2px 6px" }}>{v}</span>)}
      {rows.map((r, k) => (
        <React.Fragment key={"r" + k}>
          <span style={{ fontWeight: 900, fontSize: 15, color: VCOL8[r.key] || "var(--fg)", paddingRight: 4 }}>{r.label}</span>
          {ids.map(v => (
            <span key={r.label + v} style={{ border: "2px solid " + (VCOL8[r.key] || "var(--fg)"), borderRadius: 8, minHeight: 30, display: "flex", alignItems: "center", justifyContent: "center", color: VCOL8[r.key] || "var(--fg)", fontWeight: 800, fontSize: 15, background: "var(--surface)", fontVariantNumeric: "tabular-nums" }}>{r.get(v)}</span>
          ))}
        </React.Fragment>
      ))}
    </div>
  );
}

// Kø eller stakk som rekke av firkanter. Front og bakende (eller topp) er merket med tekst.
export function Rekke8({ tittel, items, color, tom, venstre, hoyre }) {
  return (
    <div style={{ margin: "6px 0" }}>
      <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 4 }}>{tittel}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", minHeight: 42 }}>
        {venstre && <span style={{ fontSize: 13, color: "var(--muted)", fontWeight: 800 }}>{venstre}</span>}
        {items && items.length ? items.map((x, i) => (
          <span key={i} style={{ border: "2px solid " + color, borderRadius: 8, padding: "4px 10px", fontWeight: 900, fontSize: 16, color, background: "var(--surface)", minWidth: 36, textAlign: "center" }}>{x}</span>
        )) : <span style={{ color: "var(--muted)", fontSize: 14 }}>{tom || "tom"}</span>}
        {hoyre && <span style={{ fontSize: 13, color: "var(--muted)", fontWeight: 800 }}>{hoyre}</span>}
      </div>
    </div>
  );
}
