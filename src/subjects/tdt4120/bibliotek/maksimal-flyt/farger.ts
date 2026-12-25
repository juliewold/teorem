// Rollefargene i maksimal flyt (visuell standard, avsnitt 17, 38 og 39).
// Hver rolle har én farge, og den brukes overalt: figur, kanter, pilhoder, variabelpanel, pseudokode, gul boks og KaTeX.
// Verdier, tall og variabler er ren farget tekst, uten bokser. Noder er sirkler.
// Blå brukes ikke. Turkis er bare kilden s. Oransje er bare forøkende sti (o).
import { formulaColour } from "../../../../components/common/MathText/texToHtml";

// Én kilde for rollefargene. light: tekst, kant, strek og pilhode.
// tint: bakgrunnen til s og t (lik i begge moduser). dark: varianten for formler og ren tekst på mørk side.
export const SHADES = {
  s:    { light: "#0f766e", tint: "#ccfbf1", dark: "#5eead4" },  // turkis: kilden s
  t:    { light: "#be185d", tint: "#fce7f3", dark: "#f9a8d4" },  // rosa: sluket t
  c:    { light: "#526277", tint: "#e2e8f0", dark: "#cbd5e1" },  // skifer: kapasitet c
  f:    { light: "#7c3aed", tint: "#ede9fe", dark: "#c4b5fd" },  // fiolett: flyt f og matchede kanter
  cf:   { light: "#15803d", tint: "#dcfce7", dark: "#86efac" },  // grønn: restkapasitet c_f
  D:    { light: "#a21caf", tint: "#fae8ff", dark: "#e879f9" },  // fuchsia: flaskehals c_f(p), c(S, T), mengden S
  d:    { light: "#4d7c0f", tint: "#ecfccb", dark: "#bef264" },  // lime: avstand d i BFS
  Q:    { light: "#92400e", tint: "#f5ebe0", dark: "#d6a06a" },  // brun: køen Q
  back: { light: "#b91c1c", tint: "#fee2e2", dark: "#f87171" },  // rød, stiplet: bakoverkant ↩
  o:    { light: "#c2410c", tint: "#ffedd5", dark: "#fb923c" },  // oransje: forøkende sti p
  edge: { light: "#64748b", tint: "#f1f5f9", dark: "#94a3b8" }   // grå: inaktiv kant (ingen variabel)
} as const;
export type FlowRole = keyof typeof SHADES;
export const isFlowRole = (k: string): k is FlowRole => k in SHADES;

// Variablene skrives på nytt hver gang modulen kjøres (også ved hot reload). --c12-* brukes til ren fagtekst,
// der lys og mørk side har ulike varianter. Kanter og noder bruker light direkte.
function writeVariables() {
  if (typeof document === "undefined") return;
  let st = document.getElementById("c12-farger");
  if (!st) { st = document.createElement("style"); st.id = "c12-farger"; document.head.appendChild(st); }
  const light = Object.entries(SHADES).map(([k, r]) => `--c12-${k}: ${r.light};`).join(" ");
  const dark = Object.entries(SHADES).map(([k, r]) => `--c12-${k}: ${r.dark};`).join(" ");
  st.textContent = `:root, :root:not([data-theme="dark"]) { ${light} }\n[data-theme="dark"] { ${dark} }`;
}
writeVariables();

/** The colour of a role on the page. It follows the theme. */
export const roleColour = (role: FlowRole) => `var(--c12-${role})`;

// Rollefargene i formler er de samme --c12-* som i figurene, så formlene følger temaet.
const FORMULA_COLORS = Object.fromEntries((["s", "t", "c", "f", "cf", "D"] as const).map(k => [k, formulaColour(`--c12-${k}`, SHADES[k].light)]));

/** En formel med rollefarger, uten dollartegn. c_f er restkapasiteten, og S har samme farge som snittet. */
export function colourFormula(latex: string) {
  return latex.replace(/c_f|(?<![\\A-Za-z0-9_{])[fcstS](?![A-Za-z])/g, (symbol) => {
    const role = symbol === "c_f" ? "cf" : symbol === "S" ? "D" : symbol;
    return "\\color{" + FORMULA_COLORS[role] + "}{" + symbol + "}";
  });
}
/** Fagtekst der formlene mellom dollartegn får rollefarger. Teksten sendes videre til de felles komponentene. */
export function colourMath(text: string) {
  return text.replace(/\$([^$]+)\$/g, (_, latex: string) => "$" + colourFormula(latex) + "$");
}
