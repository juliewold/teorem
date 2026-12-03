// @ts-nocheck
// Forelesning 11: én fargestandard for variablene (docs/visuell-standard-simulering.md, avsnitt 17).
// Samme variabel har samme farge i matrise, graf, pseudokode, variabelpanel og gul boks. Blå og turkis brukes ikke
// samtidig. Rosa og violett er holdt fra hverandre, og brungull er holdt fra rød og grønn. Fargene er CSS-variabler (--c11-*), med lys og
// mørk variant, og følger appens temaknapp. Kodevinduet er mørkt i begge moduser.
//
// Variabler i simuleringene (samme farge i graf, matrise, pseudokode, brikker, gul boks og formler):
//   i  blå, j  rosa, k  violett, d  grønn, π  brungull, w  skifer, t  lime.
// Negative vekter og negative avstander er røde. Det er ikke en variabel.
import { GUL_BOKS } from "../shared/felles-gul-boks";
import * as React from "react";
import { rt } from "../shared/felles-komponenter";

// Én kilde for rollefargene i forelesning 11. Alt leser herfra: figur, matrise, variabelpanel, pseudokode, brikker,
// gul boks og KaTeX. light er for lys flate (gul boks, brikker, formler), og dark er for mørk flate (figur og matrise
// i mørk modus). Hver rolle har én tonefamilie, og rollene er holdt tydelig fra hverandre (i, j, k, d og π).
export const ROLLE11 = {
  i:   { light: "#1d4ed8", dark: "#60a5fa" },  // blå: rad og indeks i
  j:   { light: "#db2777", dark: "#f9a8d4" },  // rosa: kolonne og indeks j
  k:   { light: "#7c3aed", dark: "#a78bfa" },  // violett: mellomnoden k
  d:   { light: "#15803d", dark: "#86efac" },  // grønn: avstand d
  pi:  { light: "#854d0e", dark: "#e9c46a" },  // brungull: forgjenger π
  w:   { light: "#475569", dark: "#cbd5e1" },  // skifer: vekter i W
  t:   { light: "#4d7c0f", dark: "#bef264" },  // lime: 0 og 1 i transitiv lukning
  neg: { light: "#b91c1c", dark: "#f87171" }   // rød: negative tall
};
const C11 = ROLLE11;
const LIGHT11 = Object.fromEntries(Object.entries(ROLLE11).map(([k, c]) => [k, c.light]));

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
// ok: sann og bekreftet (grønn). Mørkere enn d (#15803d), slik at «ja» ikke ligner på avstandstall.
// bad: falsk og tap (rød), samme rød som negative tall.
export const OK11 = "#166534";
export const BAD11 = "#b91c1c";
export const YBOX11 = { ...LIGHT11, ok: OK11, bad: BAD11 };

// Mellomtoner i KaTeX (KaTeX kan ikke bruke CSS-variabler). Kontrast mot hvit er minst 4,5:1.
export const MATH11 = { ...LIGHT11 };

// Kantfarger i grafen. Vanlige kanter er nøytrale. Relevante veier har samme strek som kantene, og får bare farge etter
// variabelen som de representerer.
export const EDGE11 = { plain: "#94a3b8", rel: "var(--fg)", neg: ROLLE11.neg.light, off: "#64748b" };

// Matrisecellene: aktiv celle, brukte celler og oppdatert celle. Oppdatert celle er grønn, slik som d.
export const CELL11 = {
  bg: "var(--surface)",
  line: "var(--line)",
  fg: "var(--fg)",
  muted: "var(--muted)",
  active: "var(--line)",
  upd: "color-mix(in srgb, var(--c11-d) 22%, var(--surface))",
  ok: "color-mix(in srgb, #166534 16%, var(--surface))"  // ferdig: alle celler i sluttilstanden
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
  return String(v).replace("-", "−");
}

// KaTeX kan ikke bruke CSS-variabler, så formler får fargen fra MATH11. Mellomtonene har ikke nok kontrast mot både
// hvit og mørk bakgrunn (en farge kan ikke nå 4,5:1 mot begge). Derfor settes hver formel på en lys flate i begge
// moduser (klassen .c11-math i forelesninger.css), slik at variabelfargene er lesbare. Bare enkeltbokstaver i $...$ farges.
export function colourMath11(t) {
  if (typeof t !== "string") return t;
  return t.replace(/\$([^$]+)\$/g, (m, inner) => {
    // Kommandoer som \pi, \to og \min hoppes over først. Hver enkeltbokstav som er en rolle, får sin egen farge,
    // også når den står rett etter en annen variabel (for eksempel k i d_{ik}).
    const x = inner.replace(/\\[A-Za-z]+|[A-Za-z]/g, (tok) => {
      if (tok === "\\pi") return "\\color{" + MATH11.pi + "}{\\pi}";
      if (tok.length === 1 && MATH11[tok]) return "\\color{" + MATH11[tok] + "}{" + tok + "}";
      return tok;
    });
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

// Brikker (visuell standard, avsnitt 31). Samme utseende i variabelpanel, figur og gul boks, og i begge temaer:
// ugjennomsiktig tint av rollefargen, med rollefargen som kant og tekst. Verdier er firkanter, indekser er piller.
const NOYTRAL11 = { color: "#1c1917", border: "#78716c", background: "#ffffff" };
function mixWhite11(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  const ch = (sh) => Math.round(((n >> sh) & 255) * a + 255 * (1 - a));
  return `rgb(${ch(16)}, ${ch(8)}, ${ch(0)})`;
}
export function chip11(c) {
  const col = YBOX11[c];
  if (!col) return NOYTRAL11;
  return { color: col, border: col, background: mixWhite11(col, 0.14) };
}
export const INDEKS11 = { i: true, j: true, k: true };
// Verdi-brikke (firkant). c er rollen: d, pi, t, neg, eller tom for nøytral.
export function Val11({ c = "d", children, minW = 30 }) {
  const ch = chip11(c);
  return (
    <span data-chip={c || "t"} style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
      minWidth: minW, height: 26, padding: "0 6px", margin: "0 1px", borderRadius: 7, lineHeight: 1,
      border: "2px solid " + ch.border, color: ch.color, background: ch.background,
      fontWeight: 800, fontSize: 15, fontVariantNumeric: "tabular-nums", verticalAlign: "middle", whiteSpace: "nowrap"
    }}>{children}</span>
  );
}
// Indeks-brikke (pille) for i, j og k.
export function Idx11({ c, children }) {
  const ch = chip11(c);
  return (
    <span data-chip={c} style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
      minWidth: 26, height: 24, padding: "0 7px", margin: "0 1px", borderRadius: 999, lineHeight: 1,
      border: "2px solid " + ch.border, color: ch.color, background: ch.background,
      fontWeight: 800, fontSize: 15, fontVariantNumeric: "tabular-nums", verticalAlign: "middle", whiteSpace: "nowrap"
    }}>{children}</span>
  );
}
// Verdi med rolle: negative verdier får rød brikke, og alle andre verdier får rollen som er gitt.
export function valChip11(v, c = "d") {
  return <Val11 c={typeof v === "number" && v < 0 ? "neg" : c}>{fmt(v)}</Val11>;
}

// Variabelpanelet: navn som farget tekst, og verdi som brikke (firkant, eller pille for i, j og k).
// vars: [[navn (JSX eller tekst), verdi (tekst), farge-nøkkel]]
export function VarsPanel11({ vars }) {
  if (!vars || !vars.length) return <div style={{ marginTop: 8, minHeight: 36 }} />;
  return (
    <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: "6px 14px", alignItems: "center" }}>
      {vars.map(([name, val, key], k) => {
        const col = YBOX11[key] || "#1c1917";
        const isIdx = INDEKS11[key];
        return (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontWeight: 900, fontSize: 15, color: key && YBOX11[key] ? col : "var(--fg)" }}>{name}</span>
            {isIdx ? <Idx11 c={key}>{String(val)}</Idx11> : <Val11 c={key && YBOX11[key] ? (typeof val === "string" && val.startsWith("−") ? "neg" : key) : ""} minW={38}>{val === null || val === undefined ? "–" : String(val)}</Val11>}
          </span>
        );
      })}
    </div>
  );
}

// Den gule forklaringsboksen: overskrift (eq) og én kort forklaring (txt). Begge kan være JSX.
// final: siste steg. Overskriften starter med «Ferdig!» i grønt (visuell standard, avsnitt 31).
export function YellowBox11({ eq, txt, minH = 96, extra = null, final = false }) {
  return (
    <div aria-live="polite" style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: minH, boxSizing: "border-box", color: "#1c1917" }}>
      {eq && <div style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.4 }}>{final && <span style={{ color: OK11, fontWeight: 900, marginRight: 8 }}>Ferdig!</span>}{eq}</div>}
      {txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{txt}</div>}
      {extra}
    </div>
  );
}

// Subskript der hver indeks har sin egen rolle (visuell standard, avsnitt 33). parts: [[rolle, verdi], ...].
export function SubR({ c, base, parts }) {
  return (
    <span style={{ color: VCOL11[c] || "var(--fg)", fontWeight: 800 }}>
      {base}<sub style={{ fontSize: "0.72em", lineHeight: 0 }}>{parts.map(([r, v], n) => <span key={n} style={{ color: VCOL11[r] || "var(--fg)" }}>{v}</span>)}</sub>
    </span>
  );
}
export function BSubR({ c, base, parts }) {
  return (
    <span style={{ color: YBOX11[c] || "#1c1917", fontWeight: 800 }}>
      {base}<sub style={{ fontSize: "0.72em", lineHeight: 0 }}>{parts.map(([r, v], n) => <span key={n} style={{ color: YBOX11[r] || "#1c1917" }}>{v}</span>)}</sub>
    </span>
  );
}
