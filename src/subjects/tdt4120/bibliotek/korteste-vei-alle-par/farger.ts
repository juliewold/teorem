// Én fargestandard for variablene i korteste vei fra alle til alle: Floyd-Warshall, transitiv lukning og forgjengermatrisen
// (docs/standarder/visuell-standard-simulering.md, avsnitt 17).
// Samme variabel har samme farge i matrise, graf, pseudokode, variabelpanel og gul boks. Blå og turkis brukes ikke
// samtidig. Rosa og violett er holdt fra hverandre, og brungull er holdt fra rød og grønn. Fargene er CSS-variabler (--c11-*), med lys og
// mørk variant, og følger appens temaknapp. Kodevinduet er mørkt i begge moduser.
//
// Variabler i simuleringene (samme farge i graf, matrise, pseudokode, brikker, gul boks og formler):
//   i  blå, j  rosa, k  violett, d  grønn, π  brungull, w  skifer, t  lime.
// Negative vekter og negative avstander er røde. Det er ikke en variabel.
import type { CSSProperties } from "react";
import { formulaColour } from "../../../../components/common/MathText/texToHtml";

// Én kilde for rollefargene. Alt leser herfra: figur, matrise, variabelpanel, pseudokode, brikker,
// gul boks og KaTeX. light er for lys flate (gul boks, brikker, formler), og dark er for mørk flate (figur og matrise
// i mørk modus). Hver rolle har én tonefamilie, og rollene er holdt tydelig fra hverandre (i, j, k, d og π).
export const SHADES = {
  i:   { light: "#1d4ed8", dark: "#93c5fd" },  // blå: rad og indeks i
  j:   { light: "#be185d", dark: "#f9a8d4" },  // rosa: kolonne og indeks j
  k:   { light: "#7c3aed", dark: "#c4b5fd" },  // violett: mellomnoden k
  d:   { light: "#15803d", dark: "#86efac" },  // grønn: avstand d
  pi:  { light: "#854d0e", dark: "#e9c46a" },  // brungull: forgjenger π
  w:   { light: "#475569", dark: "#cbd5e1" },  // skifer: vekter i W
  t:   { light: "#4d7c0f", dark: "#bef264" },  // lime: 0 og 1 i transitiv lukning
  neg: { light: "#b91c1c", dark: "#f87171" }   // rød: negative tall
} as const;

if (typeof document !== "undefined" && !document.getElementById("c11-farger")) {
  const light = Object.entries(SHADES).map(([k, c]) => `--c11-${k}: ${c.light};`).join(" ");
  const dark = Object.entries(SHADES).map(([k, c]) => `--c11-${k}: ${c.dark};`).join(" ");
  const st = document.createElement("style");
  st.id = "c11-farger";
  st.textContent = `:root, :root:not([data-theme="dark"]) { ${light} }\n[data-theme="dark"] { ${dark} }`;
  document.head.appendChild(st);
}

// Farger som CSS-variabler (følger lys og mørk modus).
export const MATRIX_COLORS: Record<string, string> = {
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
export const MATRIX_CODE_VARS = {
  "--c11-i": SHADES.i.dark, "--c11-j": SHADES.j.dark, "--c11-k": SHADES.k.dark, "--c11-d": SHADES.d.dark,
  "--c11-w": SHADES.w.dark, "--c11-pi": SHADES.pi.dark, "--c11-t": SHADES.t.dark, "--c11-neg": SHADES.neg.dark
} as CSSProperties;

// Den gule forklaringsboksen har lys bakgrunn i begge moduser. Her brukes mørke varianter, med kontrast mot #fef3c7.
// ok: sann og bekreftet (grønn). Mørkere enn d (#15803d), slik at «ja» ikke ligner på avstandstall.
// bad: falsk og tap (rød), samme rød som negative tall.
export const YES_COLOR = "#166534";
export const NO_COLOR = "#b91c1c";
export const EXPLANATION_COLORS: Record<string, string> = {
  ...Object.fromEntries(Object.entries(SHADES).map(([role, { light }]) => [role, light])), ok: YES_COLOR, bad: NO_COLOR,
};

// Kantfarger i grafen. Vanlige kanter er nøytrale. Relevante veier har samme strek som kantene, og får bare farge etter
// variabelen som de representerer.
export const EDGE_COLORS = { plain: "#94a3b8", neg: SHADES.neg.light };

// Matrisecellene. Oppdatert celle er grønn, slik som d.
export const CELL_COLORS = {
  bg: "var(--surface)",
  line: "var(--line)",
  muted: "var(--muted)",
  upd: "color-mix(in srgb, var(--c11-d) 22%, var(--surface))",
  ok: "color-mix(in srgb, #166534 16%, var(--surface))"  // ferdig: alle celler i sluttilstanden
};

// ∞, NIL og tall i ren tekst. Brukes i matriser og i variabelpanelet.
export function showNumber(v: number | null | undefined) {
  if (v === null || v === undefined) return "NIL";
  if (v === Infinity) return "∞";
  return String(v).replace("-", "−");
}

// Farger i formler: de samme --c11-* som figurene, så formlene følger temaet.
const FORMULA_COLORS: Record<string, string> = Object.fromEntries(Object.entries(SHADES).map(([k, { light }]) => [k, formulaColour(`--c11-${k}`, light)]));

// En formel med variabelfarger, uten dollartegn. Kommandoer som \pi, \to og \min hoppes over først. Hver enkeltbokstav
// som er en rolle, får sin egen farge, også når den står rett etter en annen variabel (for eksempel k i d_{ik}).
export function colourFormula(latex: string) {
  return latex.replace(/\\[A-Za-z]+|[A-Za-z]/g, (tok) => {
    if (tok === "\\pi") return "\\color{" + FORMULA_COLORS.pi + "}{\\pi}";
    if (tok.length === 1 && FORMULA_COLORS[tok]) return "\\color{" + FORMULA_COLORS[tok] + "}{" + tok + "}";
    return tok;
  });
}
// Fagtekst der formlene mellom dollartegn får variabelfarger. Teksten sendes videre til de felles komponentene.
export function colourMath(text: string) {
  return text.replace(/\$([^$]+)\$/g, (_, latex: string) => "$" + colourFormula(latex) + "$");
}
