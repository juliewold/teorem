// @ts-nocheck
// Forelesning 9: én fargestandard for variablene, brukt i pseudokode, variabelpanel, figur, tabell, kø og gul boks.
// Fargene er de delte tokenene --v-* (forelesninger.css). Samme variabel har samme farge overalt.
// Komponentfarger (hvilken mengde en node tilhører) er ikke variabelfarger. De er egne farger i grafen, og forklares i stegene.
import { GUL_BOKS } from "../shared/felles-gul-boks";
import * as React from "react";

export const VCOL9 = {
  u: "var(--v-i)",      // noden vi behandler (blå)
  v: "var(--v-L)",      // nabo eller den andre enden av kanten (cyan)
  key: "var(--v-key)",  // key: lettest kjente kant til treet (fiolett)
  pi: "var(--v-p)",     // π: forelder i treet (brun)
  Q: "var(--v-C)",      // prioritetskøen Q (oliven)
  A: "var(--v-A)",      // kantene i A (grønnturkis)
  w: "var(--v-m)",      // w: vekt på en kant (gull)
  r: "var(--v-r)",      // r: startnoden i Prim (grønn)
  x: "var(--v-R)",      // x: første argument i Union og Find-Set (rose)
  y: "var(--v-y)",      // y: andre argument i Union (lime)
  rank: "var(--v-n)",   // rank: en øvre grense for høyden (rosa)
  p: "var(--v-ptr)",    // x.p: peker til forelder (himmelblå)
  wA: "var(--v-m)",     // w(A): total vekt (gull)
  "x.p": "var(--v-ptr)",
  S: "var(--v-B)",      // S: snittet, mengden av noder på én side (indigo)
  fs: "var(--v-d)"      // Find-Set-resultat (amber)
};

// Pseudokode: samme farge som variabelpanelet.
export const VCODE9 = { ...VCOL9, "π": VCOL9.pi, "≠": "var(--fg)" };

// Mørkt kodevindu: lysere varianter av de samme tokenene, lesbare i begge moduser.
export const WIN9 = {
  "--v-i": "#7fb0ff", "--v-L": "#67d4f7", "--v-key": "#c4a7ff", "--v-p": "#e0b07a", "--v-C": "#a3e635",
  "--v-A": "#5ee0d2", "--v-m": "#facc15", "--v-r": "#7ee69b", "--v-R": "#ff9fb8", "--v-y": "#bef264",
  "--v-n": "#ff8dc2", "--v-ptr": "#7dd3fc", "--v-d": "#fbbf24", "--v-B": "#a5b4fc"
};

// Kjente komponentfarger i grafen (én per mengde). De er lette, så de er lesbare i begge moduser.
export const COMP9 = ["#2563eb", "#16a34a", "#ca8a04", "#db2777", "#0891b2"];

// Kantfarger: valgt (grønn), vurderes (gull), forkastet (rød stiplet), mulig neste (cyan stiplet), ikke sett (grå).
export const EDGE9 = { tree: "#16a34a", cur: "#facc15", rej: "#dc2626", cand: "#0891b2", plain: "#94a3b8" };

// Auto-farging av variabler i ren tekst. Bare variabler med store eller unike bokstavnavn, så vanlige ord ikke får farge.
const LB = "(?<![A-Za-zÆØÅæøåπ])", RB = "(?![A-Za-zÆØÅæøåπ])";
const AUTO9 = new RegExp(LB + "(key|A|Q|u|v|w\\(A\\)|π|rank)" + RB, "g");
const MARK9 = /\[\[([A-Za-zπ()]+):([^\]]*)\]\]/g;
const keyOf = t => (t === "π" ? "pi" : t === "w(A)" ? "wA" : t === "Find-Set(u)" ? "u" : t === "Find-Set(v)" ? "v" : t.startsWith("w(") ? "w" : t.startsWith("key(") ? "key" : t);
function auto(s, prefix) {
  const out = [];
  let last = 0, m, k = 0;
  AUTO9.lastIndex = 0;
  while ((m = AUTO9.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const key = keyOf(m[0]);
    out.push(<span key={prefix + "a" + k++} style={{ color: VCOL9[key] || "var(--fg)", fontWeight: 800 }}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
// Tekst med [[nøkkel:tekst]] (eksplisitt) og automatisk farging av variabler.
export function lt9(s) {
  if (typeof s !== "string") return s;
  const out = [];
  let last = 0, m, idx = 0;
  MARK9.lastIndex = 0;
  while ((m = MARK9.exec(s))) {
    if (m.index > last) out.push(...auto(s.slice(last, m.index), "p" + idx));
    const key = keyOf(m[1]);
    out.push(<span key={"c" + idx++} style={{ color: VCOL9[key] || "var(--fg)", fontWeight: 800 }}>{m[2]}</span>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(...auto(s.slice(last), "t" + idx));
  return out;
}

// Variabelpanelet: navn og verdi i variabelfarge. Forklaringen står i den gule boksen.
export function VarsPanel9({ vars }) {
  if (!vars || !vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, val], k) => {
        const col = VCOL9[keyOf(name)] || "var(--fg)";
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
export function YellowBox9({ eq, txt, minH = 96, extra = null }) {
  return (
    <div aria-live="polite" style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: minH, boxSizing: "border-box", color: "#1c1917" }}>
      {eq && <div style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.4 }}>{lt9(eq)}</div>}
      {txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{lt9(txt)}</div>}
      {extra}
    </div>
  );
}

// Tabell med rader per variabel (key og π, eller x.p og rank). Kolonner er nodene.
export function TabellBox9({ ids, rows }) {
  const cols = `auto repeat(${ids.length}, minmax(34px, 1fr))`;
  return (
    <div style={{ display: "grid", gridTemplateColumns: cols, gap: 5, alignItems: "center", margin: "6px 0", maxWidth: "100%", overflowX: "auto" }}>
      <span />
      {ids.map(v => <span key={"h" + v} style={{ textAlign: "center", fontWeight: 800, fontSize: 14, borderRadius: 999, background: "var(--line)", padding: "2px 6px" }}>{v}</span>)}
      {rows.map((r, k) => (
        <React.Fragment key={"r" + k}>
          <span style={{ fontWeight: 900, fontSize: 15, color: VCOL9[r.key] || "var(--fg)", paddingRight: 4 }}>{r.label}</span>
          {ids.map(v => {
            const val = r.get(v);
            const hot = r.hot ? r.hot(v) : false;
            return (
              <span key={r.label + v} style={{ border: "2px solid " + (VCOL9[r.key] || "var(--fg)"), borderRadius: 8, minHeight: 30, display: "flex", alignItems: "center", justifyContent: "center", color: VCOL9[r.key] || "var(--fg)", fontWeight: 800, fontSize: 15, background: hot ? "#fef3c7" : "var(--surface)", fontVariantNumeric: "tabular-nums", outline: hot ? "2px solid #f59e0b" : "none" }}>{val}</span>
            );
          })}
        </React.Fragment>
      ))}
    </div>
  );
}

// Rekke av brikker, for prioritetskøen Q og for listen over sorterte kanter.
export function Rekke9({ tittel, items, color, tom, hot = [] }) {
  return (
    <div style={{ margin: "6px 0" }}>
      <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 4, color: color }}>{tittel}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", minHeight: 38 }}>
        {items && items.length ? items.map((x, i) => (
          <span key={i} style={{ border: "2px solid " + color, borderRadius: 999, padding: "3px 10px", fontWeight: 900, fontSize: 15, color, background: hot.includes(i) ? "#fef3c7" : "var(--surface)", whiteSpace: "nowrap" }}>{x}</span>
        )) : <span style={{ color: "var(--muted)", fontSize: 14 }}>{tom || "tom"}</span>}
      </div>
    </div>
  );
}
