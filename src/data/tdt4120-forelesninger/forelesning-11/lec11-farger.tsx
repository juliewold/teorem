// @ts-nocheck
// Forelesning 11: én fargestandard for variablene (docs/visuell-standard-simulering.md, avsnitt 17).
// Samme variabel har samme farge i matrise, graf, pseudokode, variabelpanel og gul boks. Blå og turkis brukes ikke
// samtidig. Oransje og brun, og gull og gul, er holdt fra hverandre. Fargene er CSS-variabler (--c11-*), med lys og
// mørk variant, og følger appens temaknapp. Kodevinduet er mørkt i begge moduser.
//
// Variabler i simuleringene:
//   i  blå          j  oransje        k  fuchsia
//   d  grønn        (D-matrisen, d_ij, d_ik + d_kj)
//   w  skifer       (W-matrisen og kantvektene)
//   π  rosa         (forgjengermatrisen Π)
//   t  lime         (transitiv lukning, 0 og 1)
// Negative vekter og negative avstander er røde. Det er ikke en variabel.
import { GUL_BOKS } from "../shared/felles-gul-boks";
import * as React from "react";
import { rt } from "../shared/felles-komponenter";

const C11 = {
  i: { light: "#2563eb", dark: "#7fb0ff" },   // blå: rad i
  j: { light: "#c2410c", dark: "#fb923c" },   // oransje: kolonne j
  k: { light: "#a21caf", dark: "#e879f9" },   // fuchsia: mellomnoden k
  d: { light: "#15803d", dark: "#86efac" },   // grønn: avstandsestimatet d
  w: { light: "#475569", dark: "#cbd5e1" },   // skifer: vekter i W
  pi: { light: "#be185d", dark: "#f9a8d4" },  // rosa: forgjengeren π
  t: { light: "#4d7c0f", dark: "#bef264" },   // lime: 0 og 1 i transitiv lukning
  neg: { light: "#dc2626", dark: "#f87171" }  // rød: negative tall
};

if (typeof document !== "undefined" && !document.getElementById("c11-farger")) {
  const light = Object.entries(C11).map(([k, c]) => `--c11-${k}: ${c.light};`).join(" ");
  const dark = Object.entries(C11).map(([k, c]) => `--c11-${k}: ${c.dark};`).join(" ");
  const st = document.createElement("style");
  st.id = "c11-farger";
  st.textContent = `:root, :root:not([data-theme="dark"]) { ${light} }\n[data-theme="dark"] { ${dark} }`;
  document.head.appendChild(st);
}

// Farger som CSS-variabler (følger lys og mørk modus).
export const VCOL11 = {
  i: "var(--c11-i)",
  j: "var(--c11-j)",
  k: "var(--c11-k)",
  d: "var(--c11-d)",
  w: "var(--c11-w)",
  pi: "var(--c11-pi)",
  t: "var(--c11-t)",
  neg: "var(--c11-neg)"
};

// Mørkt kodevindu: de lyse variantene av samme tokens.
export const WIN11 = {
  "--c11-i": C11.i.dark, "--c11-j": C11.j.dark, "--c11-k": C11.k.dark, "--c11-d": C11.d.dark,
  "--c11-w": C11.w.dark, "--c11-pi": C11.pi.dark, "--c11-t": C11.t.dark, "--c11-neg": C11.neg.dark
};
export const VCODE11 = { ...VCOL11 };

// Den gule forklaringsboksen har lys bakgrunn i begge moduser. Her brukes mørke varianter, med kontrast mot #fef3c7.
export const YBOX11 = { i: "#1d4ed8", j: "#c2410c", k: "#a21caf", d: "#15803d", w: "#334155", pi: "#be185d", t: "#4d7c0f", neg: "#b91c1c" };

// Mellomtoner i KaTeX (KaTeX kan ikke bruke CSS-variabler). Kontrast mot hvit er minst 4,5:1.
export const MATH11 = { i: "#1d4ed8", j: "#c2410c", k: "#a21caf", d: "#15803d", w: "#334155", pi: "#be185d", t: "#4d7c0f" };

// Kantfarger i grafen. Vanlige kanter er nøytrale. Relevante veier er stiplede og får farge etter variabelen som
// de representerer. Aktiv kant er tekstfarge og tykk strek.
export const EDGE11 = { plain: "#94a3b8", rel: "var(--fg)", neg: "#dc2626", off: "#64748b" };

// Matrisecellene: aktiv celle, brukte celler og oppdatert celle. Oppdatert celle er grønn, slik som d.
export const CELL11 = {
  bg: "var(--surface)",
  line: "var(--line)",
  fg: "var(--fg)",
  muted: "var(--muted)",
  active: "var(--line)",
  upd: "color-mix(in srgb, var(--c11-d) 22%, var(--surface))"
};

// Variabel som vises i tekst og overskrifter. Brukes i variabelpanelet, gul boks og forklaringer.
export function Sub({ c, base, sub }) {
  return (
    <span style={{ color: VCOL11[c] || "var(--fg)", fontWeight: 800 }}>
      {base}<sub style={{ fontSize: "0.72em", lineHeight: 0 }}>{sub}</sub>
    </span>
  );
}

// Farge for et tall som er negativt (rød) eller variabel (fargen fra variabelen).
export function Num({ v, c = "d" }) {
  const neg = typeof v === "number" && v < 0;
  return <span style={{ color: neg ? VCOL11.neg : VCOL11[c], fontWeight: 800 }}>{fmt(v)}</span>;
}

// ∞, NIL og tall i ren tekst. Brukes i matriser og i variabelpanelet.
export function fmt(v) {
  if (v === null || v === undefined) return "NIL";
  if (v === Infinity) return "∞";
  return String(v);
}

// KaTeX kan ikke bruke CSS-variabler, så formler får fargen fra MATH11. Mellomtonene har ikke nok kontrast mot både
// hvit og mørk bakgrunn (en farge kan ikke nå 4,5:1 mot begge). Derfor settes hver formel på en lys flate i begge
// moduser (klassen .c11-math i forelesninger.css), slik at variabelfargene er lesbare. Bare enkeltbokstaver i $...$ farges.
export function colourMath11(t) {
  if (typeof t !== "string") return t;
  return t.replace(/\$([^$]+)\$/g, (m, inner) => {
    // Først bokstavene (før \color settes inn, slik at heksfargene ikke får bokstaver farget), så π.
    let x = inner.replace(/(?<![\\A-Za-z0-9#])(i|j|k|d|w|t)(?![A-Za-z])/g, (c) => "\\color{" + MATH11[c] + "}{" + c + "}");
    x = x.replace(/\\pi(?![A-Za-z])/g, "\\color{#be185d}{\\pi}");
    return "$" + x + "$";
  });
}

// Formler med variabelfarger, og fagtekst med [[farge:tekst]] som i de andre forelesningene.
export function rtc11(t) {
  return <span className="c11-math">{rt(colourMath11(t))}</span>;
}

// Variabler i den gule boksen. Den gule boksen har lys bakgrunn i begge moduser, så her brukes de mørke variantene.
export function BSub({ c, base, sub }) {
  return (
    <span style={{ color: YBOX11[c] || "#1c1917", fontWeight: 800 }}>
      {base}<sub style={{ fontSize: "0.72em", lineHeight: 0 }}>{sub}</sub>
    </span>
  );
}
export function BNum({ v, c = "d" }) {
  const neg = typeof v === "number" && v < 0;
  return <span style={{ color: neg ? YBOX11.neg : YBOX11[c], fontWeight: 800 }}>{fmt(v)}</span>;
}
export function BVar({ c, children }) {
  return <span style={{ color: YBOX11[c] || "#1c1917", fontWeight: 800 }}>{children}</span>;
}

// Variabelpanelet: navn og verdi i variabelens farge. Forklaringen står i den gule boksen.
// vars: [[navn (JSX eller tekst), verdi (tekst), farge-nøkkel]]
export function VarsPanel11({ vars }) {
  if (!vars || !vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, val, key], k) => {
        const col = VCOL11[key] || "var(--fg)";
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
export function YellowBox11({ eq, txt, minH = 96, extra = null }) {
  return (
    <div aria-live="polite" style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: minH, boxSizing: "border-box", color: "#1c1917" }}>
      {eq && <div style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.4 }}>{eq}</div>}
      {txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{txt}</div>}
      {extra}
    </div>
  );
}
