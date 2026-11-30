// @ts-nocheck
// Forelesning 5: én fargestandard for variablene, brukt i pseudokode, variabelpanel, figur, gul boks og tekst.
// Fargene er de delte variabelfargene fra shared/felles-farger.ts (--v-*), slik at de også fungerer i mørk modus.
// Variabelnavnet bestemmer fargen, uansett hvor det vises. Samme variabel har alltid samme farge i forelesningen.
import { GUL_BOKS } from "../shared/felles-gul-boks";
import * as React from "react";

// Variabel -> farge. Samme som i forelesning 1 (i blå, key lilla, j oransje) der de samme navnene brukes.
export const VCOL = {
  i: "var(--v-i)",        // plassen vi jobber med (blå)
  l: "var(--v-L)",        // venstre barn (cyan)
  r: "var(--v-r)",        // høyre barn (grønn)
  m: "var(--v-m)",        // det største av i, l og r (gul-amber)
  k: "var(--v-k)",        // nøkkel vi leter etter, eller lagret verdi (fuchsia)
  key: "var(--v-key)",    // ny verdi som settes inn (lilla)
  z: "var(--v-key)",      // ny node i binært søketre (lilla, samme som key)
  x: "var(--v-n)",        // noden vi står på nå (rosa)
  y: "var(--v-p)",        // forelderen til x (brun)
  n: "var(--v-z)",        // kapasitet / antall elementer (skiferblå)
  max: "var(--v-q)",      // det største elementet som hentes ut (turkis)
  A: "var(--v-A)",        // tabellen A (grønnturkis)
  ptr: "var(--v-ptr)",    // sti fra roten, og pekere (himmelblå)
  ok: "var(--green)",     // ferdig sortert (grønn)
  bytt: "var(--v-j)"      // bytte og flytt (oransje)
};
// Variabler som er indekser vises som piller, og verdier som firkanter.
export const INDEKS = { i: true, l: true, r: true, m: true };

// Pseudokoden: samme farge som variabelpanelet.
export const VCODE = { i: VCOL.i, l: VCOL.l, r: VCOL.r, m: VCOL.m, k: VCOL.k, key: VCOL.key, z: VCOL.z, x: VCOL.x, y: VCOL.y, n: VCOL.n, max: VCOL.max, A: VCOL.A };

// Mørk kodevindu: lysere varianter er allerede i --v-* for mørk modus. WIN5 setter de samme variablene inne i vinduet.
export const WIN5 = {
  "--v-i": "#7fb0ff", "--v-L": "#67d4f7", "--v-r": "#7ee69b", "--v-m": "#facc15", "--v-k": "#e879f9", "--v-key": "#c4a7ff",
  "--v-n": "#ff8dc2", "--v-p": "#e0b07a", "--v-z": "#cbd5e1", "--v-q": "#67e8f9", "--v-A": "#5ee0d2", "--v-j": "#ffb07a"
};

// Fyll for en rolle i figuren: lys farge som gjør tallet og rammen lesbare.
export function fyll(name, alpha = 16) {
  const c = VCOL[name];
  if (!c) return "var(--surface)";
  return `color-mix(in srgb, ${c} ${alpha}%, transparent)`;
}

// Tallboks med variabelfarge, som i forelesning 4: {{navn:verdi}} er en verdi, {{pnavn:verdi}} er en indeks-pille.
function box(pill, name, val, idx) {
  const col = VCOL[name] || "var(--fg)";
  return (
    <span key={"b" + idx} style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
      minWidth: pill ? 26 : 30, height: pill ? 24 : 28, padding: "0 6px", margin: "0 3px", verticalAlign: "middle",
      borderRadius: pill ? 999 : 6, border: "2px solid " + col, background: "var(--surface)", color: col,
      fontWeight: 800, fontSize: pill ? 14 : 16, lineHeight: 1, fontVariantNumeric: "tabular-nums"
    }}>{val}</span>
  );
}

// Tekst med markup. [[navn:tekst]] er fargede ord (for eksempel variabelnavn i kallstripen), {{navn:verdi}} er tallbokser.
const MARK = /\{\{(p?)([A-Za-z]+):([^}]*)\}\}|\[\[([A-Za-z]+):([^\]]*)\]\]/g;
export function lt(s) {
  if (typeof s !== "string") return s;
  const out = [];
  let last = 0, m, idx = 0;
  MARK.lastIndex = 0;
  while ((m = MARK.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[2] !== undefined) {
      out.push(box(m[1] === "p" && m[2] !== "p", m[2], m[3], idx++));
    } else {
      out.push(<span key={"c" + idx++} style={{ color: VCOL[m[4]] || "var(--fg)", fontWeight: 800 }}>{m[5]}</span>);
    }
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

// Variabelpanelet: navn og verdi i variabelfarge. Indekser er piller, verdier er firkanter.
export function VarsPanel5({ vars, desc }) {
  if (!vars || !vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, val], k) => {
        const col = VCOL[name] || "var(--fg)";
        const idx = INDEKS[name];
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontWeight: 900, fontSize: 15, color: col }}>{name}</span>
            <span style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
              minWidth: idx ? 30 : 38, height: idx ? 26 : 34, padding: "0 8px",
              borderRadius: idx ? 999 : 8, border: "2px solid " + col, color: col,
              background: "var(--surface)", fontWeight: 800, fontSize: 15, fontVariantNumeric: "tabular-nums"
            }}>{val === null || val === undefined ? "–" : String(val)}</span>
            {desc && desc[name] && <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 700 }}>{desc[name]}</span>}
          </span>
        );
      })}
    </div>
  );
}

// Den gule forklaringsboksen: overskrift (eq) med formel og tallbokser, og en kort forklaring (txt).
export function YellowBox5({ st, minH = 96 }) {
  return (
    <div aria-live="polite" style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: minH, boxSizing: "border-box", color: "#1c1917" }}>
      {st.eq && <div style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.4 }}>{lt(st.eq)}</div>}
      {st.txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{lt(st.txt)}</div>}
      {st.cond && <div style={{ fontSize: 14, marginTop: 4, fontWeight: 800 }}>Svar: {st.cond}</div>}
    </div>
  );
}
