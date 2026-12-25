// The colours of lectures 13 and 14 (visuell-standard-simulering.md). Each role has one colour (c), in the figure, the variables and the text.
// Values and indices are light boxes in both themes. Green means yes, true and finished. Red means no, false and wrong.
export const ROLE_COLOURS = {
  lo:   { c: "#0e7490", bg: "#cffafe", dark: "#67e8f9" },  // cyan: the lower bound lo
  hi:   { c: "#955b06", bg: "#fef9c3", dark: "#fde047" },  // yellow-brown: the upper bound hi
  k:    { c: "#a21caf", bg: "#fae8ff", dark: "#e879f9" },  // fuchsia: the threshold k
  p:    { c: "#c2410c", bg: "#ffedd5", dark: "#fb923c" },  // orange: the path p and the certificate
  q:    { c: "#4338ca", bg: "#e0e7ff", dark: "#a5b4fc" },  // indigo: the candidate path q
  u:    { c: "#0f766e", bg: "#ccfbf1", dark: "#5eead4" },  // teal: the start node u
  v:    { c: "#be185d", bg: "#fce7f3", dark: "#f9a8d4" },  // pink: the goal node v
  up:   { c: "#4d7c0f", bg: "#ecfccb", dark: "#bef264" },  // lime: the new node u'
  n:    { c: "#526277", bg: "#e2e8f0", dark: "#cbd5e1" },  // slate: the number of nodes n
  i:    { c: "#1d4ed8", bg: "#dbeafe", dark: "#93c5fd" },  // blue: the index i
  A:    { c: "#be185d", bg: "#fce7f3", dark: "#f9a8d4" },  // pink: the problem A (the chest)
  B:    { c: "#955b06", bg: "#fef9c3", dark: "#fde047" },  // yellow-brown: the problem B (the chest)
  m1:   { c: "#2563eb", bg: "#dbeafe", dark: "#93c5fd" },  // matching: left corner 1
  m2:   { c: "#d97706", bg: "#fef3c7", dark: "#fcd34d" },  // matching: left corner 2
  m3:   { c: "#7c3aed", bg: "#ede9fe", dark: "#c4b5fd" },  // matching: left corner 3
  m4:   { c: "#0d9488", bg: "#ccfbf1", dark: "#5eead4" },  // matching: left corner 4
  m5:   { c: "#db2777", bg: "#fce7f3", dark: "#f9a8d4" },  // matching: left corner 5
  m6:   { c: "#65a30d", bg: "#ecfccb", dark: "#bef264" },  // matching: left corner 6
  f:    { c: "#b45309", bg: "#fff1c7", dark: "#fbbf24" },  // brown: the reduction f (the colour of the arrows)
  ok:   { c: "#15803d", bg: "#dcfce7", dark: "#86efac" },  // green: yes, true and finished
  bad:  { c: "#b91c1c", bg: "#fee2e2", dark: "#f87171" },  // red: no, false and wrong
  dim:  { c: "#64748b", bg: "#f1f5f9", dark: "#94a3b8" }   // grey: inactive, or not included yet
};

export type Role = keyof typeof ROLE_COLOURS;
export const isRole = (k: string): k is Role => k in ROLE_COLOURS;

// The CSS variables --c13-* are for SVG and text on the page. A light page uses c, and a dark page uses dark.
function writeColourVariables() {
  if (typeof document === "undefined") return;
  let st = document.getElementById("c13-farger");
  if (!st) { st = document.createElement("style"); st.id = "c13-farger"; document.head.appendChild(st); }
  const light = Object.entries(ROLE_COLOURS).map(([k, r]) => `--c13-${k}: ${r.c};`).join(" ");
  const dark = Object.entries(ROLE_COLOURS).map(([k, r]) => `--c13-${k}: ${r.dark};`).join(" ");
  st.textContent = `:root, :root:not([data-theme="dark"]) { ${light} }\n[data-theme="dark"] { ${dark} }`;
}
writeColourVariables();

/** The colour of a role on the page. It follows the theme. */
export function pageColour(k: Role) {
  return "var(--c13-" + k + ")";
}

// The colours of filled nodes with white text. They are the same in both themes.
export const NODE_COLOURS = { ok: "#15803d", bad: "#b91c1c", npc: "#be185d", slate: "#475569", amber: "#b45309" };
// Pink: NP-complete problems. Orange: NP-hard problems that are not shown to be NP-complete. Green: chosen or valid. Red: invalid. Brown: the reduction.
export const MAP_COLOURS = { npc: "#be185d", nph: "#c2410c", ok: "var(--green)", bad: "var(--red)", red: "var(--amber)" };
