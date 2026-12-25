// Én fargestandard for variablene i korteste vei fra én node: RELAX, Bellman-Ford, DAG-Shortest-Paths og Dijkstra.
// Samme variabel har samme farge i graf, pseudokode, variabelpanel,
// tabeller, kø, matematikk og gul boks. Fargene er egne CSS-variabler (--c10-*), med lys og mørk variant, så de
// følger appens temaknapp. De gamle --v-* tokenene i forelesninger.css er ikke endret, fordi godkjente forelesninger bruker dem.
//
// Regler (gjelder også kommende forelesninger, se docs/standarder/visuell-standard-simulering.md, avsnitt 17):
//  - blå og turkis (cyan/teal) brukes ikke samtidig som variabelfarger
//  - hver variabel har sin egen tonefamilie: blå, fiolett, skifer, oransje, grønn, gull, rosa, brun, turkis
//  - oransje og brun, og gull og brun, ligner hverandre. Brun er mørkest, oransje er klarest.
import type { CSSProperties } from "react";

// Lys og mørk variant for hver variabel. Verdiene er kontrollert for kontrast mot hvit og mørk bakgrunn.
export const SHADES = {
  u:   { light: "#2563eb", dark: "#7fb0ff" },   // blå: noden vi behandler
  v:   { light: "#7c3aed", dark: "#c4b5fd" },   // fiolett: den andre noden i kanten
  s:   { light: "#475569", dark: "#cbd5e1" },   // skifer: startnoden
  d:   { light: "#c2410c", dark: "#fb923c" },   // oransje: estimat for avstand (også u.d + w, som er et d-tall). Lys variant har 5,2:1 mot hvit.
  w:   { light: "#4d7c0f", dark: "#bef264" },   // oliven: kantvekt. Skiller seg fra v (fiolett) og d (oransje). Grønn «ja» er mørkere (#166534).
  pi:  { light: "#a16207", dark: "#fde68a" },   // gull: forelder i treet (π). Tre-kanter tegnes i samme farge.
  Q:   { light: "#db2777", dark: "#f9a8d4" },   // rosa: prioritetskøen
  S:   { light: "#78350f", dark: "#c08457" },   // brun: mengden av ferdige noder
  key: { light: "#0f766e", dark: "#5eead4" }    // turkis: key i Prim (bare i Prim-figurene)
};

// Mørke varianter i mørk modus og lyse i lys modus, som CSS-variabler. Settes én gang når modulen lastes.
if (typeof document !== "undefined" && !document.getElementById("c10-farger")) {
  const light = Object.entries(SHADES).map(([k, c]) => `--c10-${k}: ${c.light};`).join(" ");
  const dark = Object.entries(SHADES).map(([k, c]) => `--c10-${k}: ${c.dark};`).join(" ");
  const st = document.createElement("style");
  st.id = "c10-farger";
  st.textContent = `:root, :root:not([data-theme="dark"]) { ${light} }\n[data-theme="dark"] { ${dark} }`;
  document.head.appendChild(st);
}

/** Variable name to colour, for figures, panels and pseudocode. */
export const PATH_COLORS: Record<string, string> = {
  u: "var(--c10-u)",
  v: "var(--c10-v)",
  s: "var(--c10-s)",
  d: "var(--c10-d)",
  "π": "var(--c10-pi)",
  Q: "var(--c10-Q)",
  S: "var(--c10-S)",
  w: "var(--c10-w)",
  key: "var(--c10-key)"
};

// Mørkt kodevindu (alltid mørkt): de lyse variantene av samme tokens.
export const PATH_CODE_VARS = {
  "--c10-u": SHADES.u.dark, "--c10-v": SHADES.v.dark, "--c10-s": SHADES.s.dark, "--c10-d": SHADES.d.dark,
  "--c10-w": SHADES.w.dark, "--c10-pi": SHADES.pi.dark, "--c10-Q": SHADES.Q.dark, "--c10-S": SHADES.S.dark, "--c10-key": SHADES.key.dark
} as CSSProperties;

// Kantfarger. Aktiv kant (den som relakseres nå) er fri for variabelfarge, og er tegnet i tekstfarge med tykk strek.
// Forelderkanter (π) har π-fargen. Negative vekter er røde, og er tydelig forskjellige fra variablene.
export const EDGE_COLORS = { cur: "var(--fg)", tree: "var(--c10-pi)", plain: "#94a3b8", neg: "var(--theme-v-bad, #dc2626)", rej: "#64748b" };

// Tilstand til noden: hvit = ikke nådd (d = ∞), grå = har et estimat, svart = ferdig (Dijkstra og DAG-SP).
export const NODE_COLORS = {
  w: { fill: "var(--surface)", stroke: "var(--fg)", text: "var(--fg)", op: 1 },
  g: { fill: "#94a3b8", stroke: "#475569", text: "var(--fg)", op: 0.42 },
  b: { fill: "#1e293b", stroke: "#0f172a", text: "#ffffff", op: 1 }
};

// Den gule forklaringsboksen har lys bakgrunn i begge moduser. Her brukes mørke varianter, med god kontrast mot #fef3c7.
export const EXPLANATION_COLORS: Record<string, string> = { u: "#1d4ed8", v: "#6d28d9", s: "#334155", d: "#c2410c", w: "#4d7c0f", "π": "#854d0e", Q: "#be185d", S: "#78350f", key: "#0f766e", ok: "#166534", bad: "#b91c1c", t: "#1c1917" };
