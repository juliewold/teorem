// @ts-nocheck
// Forelesning 12: én fargestandard for variablene (docs/visuell-standard-simulering.md, avsnitt 17–18).
// Samme variabel har samme farge i flytnett, restnett, pseudokode, variabelpanel, kø og gul boks.
// Blå brukes ikke i denne forelesningen. Turkis er bare kilden s. Oransje er bare forøkende sti (o).
// Fargene er CSS-variabler (--c12-*) med lys og mørk variant, og følger appens temaknapp. Kodevinduet er mørkt i begge.
//
// Variabler:
//   s  turkis (kilden)          t  rosa (sluket)           c  skifer (kapasitet)
//   f  fiolett (flyt)           cf grønn (restkapasitet)   D  fuchsia (flaskehals c_f(p), c(S, T), mengden S)
//   d  lime (avstand i BFS)     Q  brun (kø)               back rød, stiplet (bakoverkant ↩)
//   o  oransje (forøkende sti, aktiv kant med vanlig strek)
import { GUL_BOKS } from "../shared/felles-gul-boks";
import * as React from "react";
import { rt } from "../shared/felles-komponenter";

const C12 = {
  s: { light: "#0f766e", dark: "#5eead4" },
  t: { light: "#db2777", dark: "#f9a8d4" },
  c: { light: "#475569", dark: "#cbd5e1" },
  f: { light: "#6d28d9", dark: "#c4b5fd" },
  cf: { light: "#15803d", dark: "#86efac" },
  D: { light: "#a21caf", dark: "#e879f9" },
  d: { light: "#4d7c0f", dark: "#bef264" },
  Q: { light: "#92400e", dark: "#d6a06a" },
  back: { light: "#dc2626", dark: "#f87171" },
  o: { light: "#c2410c", dark: "#fb923c" },
  edge: { light: "#64748b", dark: "#94a3b8" }
};

// Variablene skrives på nytt hver gang modulen kjøres (også ved hot reload). Hvis de bare ble skrevet første gang,
// ble en gammel palett uten nye nøkler stående, og da fikk pilene ugyldig farge (svart i mørk modus).
function writeC12Vars() {
  if (typeof document === "undefined") return;
  let st = document.getElementById("c12-farger");
  if (!st) { st = document.createElement("style"); st.id = "c12-farger"; document.head.appendChild(st); }
  const light = Object.entries(C12).map(([k, c]) => `--c12-${k}: ${c.light};`).join(" ");
  const dark = Object.entries(C12).map(([k, c]) => `--c12-${k}: ${c.dark};`).join(" ");
  st.textContent = `:root, :root:not([data-theme="dark"]) { ${light} }\n[data-theme="dark"] { ${dark} }`;
}
writeC12Vars();

// Farger som CSS-variabler (følger lys og mørk modus).
export const VCOL12 = Object.fromEntries(Object.keys(C12).map(k => [k, `var(--c12-${k}, ${C12[k].light})`]));

// Mørkt kodevindu: de lyse variantene av samme tokens.
export const WIN12 = Object.fromEntries(Object.keys(C12).map(k => ["--c12-" + k, C12[k].dark]));

// Den gule forklaringsboksen har lys bakgrunn i begge moduser. Her brukes mørke varianter, med kontrast mot #fef3c7.
export const YBOX12 = { s: "#0f766e", t: "#be185d", c: "#334155", f: "#6d28d9", cf: "#166534", D: "#a21caf", d: "#3f6212", Q: "#92400e", back: "#b91c1c", o: "#9a3412" };

// Mellomtoner i KaTeX (KaTeX kan ikke bruke CSS-variabler). Kontrast mot hvit er minst 4,5:1 der det er mulig.
export const MATH12 = { s: "#0f766e", t: "#be185d", c: "#334155", f: "#6d28d9", cf: "#15803d", D: "#a21caf", d: "#4d7c0f", Q: "#92400e", back: "#b91c1c", o: "#c2410c" };

// Kantfarger og grafelementer. Vanlige kanter er nøytrale. Bakoverkanter er røde og stiplede. Aktiv sti er oransje med vanlig strek. Noder er hvite med svart kant, og nodestatus (for eksempel S-siden i snittet) er en ramme.
export const EDGE12 = { plain: "#94a3b8", path: "var(--fg)", fill: "var(--surface)" };

// Variabelpanel og gul forklaringsboks. Samme oppbygging som i forelesning 11.
// vars: [[navn (tekst), verdi (tekst), farge-nøkkel]]
export function VarsPanel12({ vars }) {
  if (!vars || !vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, val, key], k) => {
        const col = VCOL12[key] || "var(--fg)";
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontWeight: 900, fontSize: 15, color: col }}>{name}</span>
            <span style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
              minWidth: 34, minHeight: 30, maxWidth: "100%", padding: "3px 8px", lineHeight: 1.35, textAlign: "center",
              borderRadius: 8, border: "2px solid " + col, color: col,
              background: "var(--surface)", fontWeight: 800, fontSize: 15, fontVariantNumeric: "tabular-nums", whiteSpace: "normal"
            }}>{val}</span>
          </span>
        );
      })}
    </div>
  );
}

// Den gule forklaringsboksen: overskrift (eq) og én kort forklaring (txt). Begge kan være JSX.
export function YellowBox12({ eq, txt, minH = 96 }) {
  return (
    <div aria-live="polite" style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: minH, boxSizing: "border-box", color: "#1c1917" }}>
      {eq && <div style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.4 }}>{eq}</div>}
      {txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{txt}</div>}
    </div>
  );
}

// Matematikk i fagteksten: transparent bakgrunn, og fargen følger tema. Hver formel som bruker en variabelfarge,
// skriver \color{#hex}{x}. Klassen c12-math setter regler for hver farge i begge moduser (se injeksjonen under).
// Matematikk i fagteksten får variabelfargene (MATH12). Kun $...$ farges. Fargen settes med \color, og KaTeX
// gir transparent bakgrunn. Tegn som ikke er variabler, rører vi ikke. c_f er restkapasitet (grønn).
export function colourMath12(t) {
  if (typeof t !== "string") return t;
  return t.replace(/\$([^$]+)\$/g, (m, inner) => {
    let x = inner.split("c_f").join("@@CF@@");
    x = x.replace(/(?<![\\A-Za-z0-9_{])([fcst])(?![A-Za-z])/g, (c) => "\\color{" + MATH12[c] + "}{" + c + "}");
    x = x.split("@@CF@@").join("\\color{" + MATH12.cf + "}{c_f}");
    return "$" + x + "$";
  });
}
// Tekst med fargede variabler i gul boks, overskrift og forklaring. Markup: {k:tekst}, der k er en nøkkel i YBOX12.
// Fargen følger variabelpanelet: samme nøkkel gir samme farge.
export function vt(s) {
  if (typeof s !== "string") return s;
  const parts = s.split(/\{(\w+):([^}]*)\}/);
  const out = [];
  for (let i = 0; i < parts.length; i++) {
    if (i % 3 === 0) { if (parts[i]) out.push(<React.Fragment key={"p" + i}>{parts[i]}</React.Fragment>); }
    else if (i % 3 === 1) { const k = parts[i], txt = parts[i + 1]; out.push(<span key={"v" + i} style={{ color: YBOX12[k] || "#1c1917", fontWeight: 800 }}>{txt}</span>); }
  }
  return out;
}
export function rtc12(t) {
  return <span className="c12-math">{rt(colourMath12(t))}</span>;
}

// Regler som gjør KaTeX-fargene lesbare i mørk modus. KaTeX skriver \color{#hex} som rgb(r, g, b), og hver regel
// bytter til variabelen med samme navn (lys og mørk).
function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(", ");
}
function writeC12Math() {
  if (typeof document === "undefined") return;
  let st = document.getElementById("c12-math");
  if (!st) { st = document.createElement("style"); st.id = "c12-math"; document.head.appendChild(st); }
  const rules = Object.keys(MATH12).map(k => `.c12-math .katex [style*="rgb(${hexToRgb(MATH12[k])})"] { color: var(--c12-${k}, ${MATH12[k]}) !important; }`).join("\n");
  st.textContent = `.c12-math .katex { background: none; }\n${rules}`;
}
writeC12Math();
