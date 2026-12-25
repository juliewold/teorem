// Rollefargene i graftraversering, etter samme prinsipp som forelesning 7 (visuell standard, avsnitt 31–33).
// Hver rolle har én brikke. Den gir tekstfarge, kantfarge og bakgrunn, og brukes likt i figur, pseudokode, variabelpanel, tabeller,
// kø, stakk og gul boks. Brikkene er ugjennomsiktige og like i lys og mørk modus. Kantene i grafen bruker de samme rollene.
import type { CSSProperties } from "react";
import { mixWhite, NEUTRAL_CHIP } from "../visninger/farger";
import "./graftraversering.css";

// Rolle -> farge. Variabler, verdier, kanttyper og komponenter har hver sin farge.
// ok er bekreftet sant eller ferdig resultat (grønn), bad er falsk eller tap (rød), dim er inaktiv, t er nøytral (node og tall uten variabel).
export const ROLE_COLOURS = {
  u: "#1d4ed8",      // noden vi behandler nå (blå)
  v: "#0e7490",      // nabo vi sjekker (cyan)
  Q: "#4d7c0f",      // køen Q, front til bak (oliven)
  S: "#be185d",      // stakken S, kallstakken (rosa)
  d: "#c2410c",      // d: avstand i BFS, starttid i DFS (oransje)
  f: "#6d28d9",      // f: sluttid i DFS (lilla)
  pi: "#92400e",     // π: forgjenger (brun)
  time: "#a21caf",   // time: klokken i DFS (fuchsia)
  s: "#0f766e",      // s: startnoden (grønnturkis)
  p: "#a16207",      // p: prioritet i H9 (gull)
  list: "#4338ca",   // resultatlisten i topologisk sortering og rekkefølgen i H9 (indigo)
  ok: "#166534",     // sann sammenligning, og endelig resultat (grønn)
  bad: "#b91c1c",    // falsk sammenligning (rød)
  dim: "#64748b",    // inaktiv eller fjernet (grå)
  t: "#1c1917",      // nøytral: node, tall uten variabel (hvit med grå kant)
  tree: "#16a34a",   // trekant: kanten vi går gjennom første gang (grønn)
  back: "#dc2626",   // bakoverkant: sykel (rød, stiplet i grafen)
  fwd: "#8b5cf6",    // forover-kant (fiolett)
  cross: "#a16207",  // kryss-kant (gulbrun)
  cur: "#d97706",    // kanten vi undersøker nå (guloransje, skilles fra rød bakoverkant og falsk)
  k1: "#4338ca", k2: "#4d7c0f", k3: "#0f766e", k4: "#be185d", k5: "#92400e", k6: "#475569" // sterke komponenter (egne farger, ikke brukt til variabler)
} as const;
export type GraphRole = keyof typeof ROLE_COLOURS;
const isRole = (name: string): name is GraphRole => name in ROLE_COLOURS;

// Mørke varianter i kodevinduet (alltid mørkt). Samme rolle, bare lysere.
export const CODE_WINDOW = {
  "--w-u": "#93c5fd", "--w-v": "#67e8f9", "--w-Q": "#bef264", "--w-S": "#f9a8d4", "--w-d": "#fdba74",
  "--w-f": "#c4b5fd", "--w-pi": "#e0b07a", "--w-time": "#f0abfc", "--w-s": "#5eead4", "--w-p": "#facc15",
  "--w-list": "#a5b4fc", "--w-ok": "#86efac", "--w-bad": "#fca5a5", "--w-dim": "#94a3b8", "--w-t": "#e5e7eb",
  "--w-tree": "#4ade80", "--w-back": "#f87171", "--w-fwd": "#c4b5fd", "--w-cross": "#facc15", "--w-cur": "#fcd34d",
  "--w-k1": "#a5b4fc", "--w-k2": "#bef264", "--w-k3": "#5eead4", "--w-k4": "#f9a8d4", "--w-k5": "#e0b07a", "--w-k6": "#cbd5e1"
} as CSSProperties;
// Pseudokode: samme rolle, samme farge (lys variant i det mørke vinduet). "π" i kode er samme rolle som pi.
export const CODE_COLOURS = {
  u: "var(--w-u)", v: "var(--w-v)", Q: "var(--w-Q)", S: "var(--w-S)", d: "var(--w-d)", f: "var(--w-f)",
  pi: "var(--w-pi)", "π": "var(--w-pi)", time: "var(--w-time)", s: "var(--w-s)", p: "var(--w-p)", list: "var(--w-list)"
};

// Stilen til en brikke med rollen name. Brukes direkte i inline style, så samme rolle gir samme stil overalt.
export function chip(name: string) {
  if (!isRole(name) || name === "t") return NEUTRAL_CHIP;
  const c = ROLE_COLOURS[name];
  return { color: c, border: c, background: mixWhite(c, 0.06) };
}

// Tekstfarge for ord direkte på sidens bakgrunn. Bruker CSS-variablene i lec8.css, som er lysere i mørk modus.
export function textColour(name: string) {
  return isRole(name) && name !== "t" ? `var(--t8-${name})` : "var(--fg)";
}

/** The role of a variable in the text or in the variable panel, for example d[A] and u.d. */
export function roleOf(t: string) {
  if (/^(u\.d|v\.d|d\[)/.test(t)) return "d";
  if (/^(u\.f|v\.f|f\[)/.test(t)) return "f";
  if (/^(u\.π|v\.π|π\[)/.test(t)) return "pi";
  return t;
}

/** The colours of the edges in the graph. `cur` is the edge we are looking at. */
export const EDGE_COLOURS = { tree: ROLE_COLOURS.tree, back: ROLE_COLOURS.back, fwd: ROLE_COLOURS.fwd, cross: ROLE_COLOURS.cross, cur: ROLE_COLOURS.cur, plain: "#94a3b8" };
export type EdgeKind = keyof typeof EDGE_COLOURS;
/** The strongly connected components have colours of their own, which no variable uses. */
export const COMPONENT_COLOURS = [ROLE_COLOURS.k1, ROLE_COLOURS.k2, ROLE_COLOURS.k3, ROLE_COLOURS.k4, ROLE_COLOURS.k5, ROLE_COLOURS.k6];
