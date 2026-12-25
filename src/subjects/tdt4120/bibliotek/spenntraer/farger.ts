// Rollefargene i spenntrær og disjunkte mengder, brukt i figur, pseudokode, variabelpanel, tabell, kø og gul boks.
// Brikkene er mørk tekst og mørk kant på hvit bakgrunn. De er like i lys og mørk modus (visuell standard, avsnitt 31–32).
// Kodevinduet bruker lysere varianter (CODE_WINDOW), fordi det alltid er mørkt. Komponentfarger, kanttilstander og
// variabelfarger er tre ulike sett.
import type { CSSProperties } from "react";
import { mixWhite } from "../visninger/farger";

// Variabler og roller. Samme rolle har samme farge overalt.
export const ROLE_COLOURS = {
  u: "#1d4ed8",    // noden vi behandler (blå)
  v: "#0e7490",    // nabo eller den andre enden av kanten (cyan)
  A: "#0f766e",    // A: kantsettet (grønnturkis)
  S: "#4338ca",    // S: snittet, mengden av noder på én side (indigo)
  Q: "#3f6212",    // Q: prioritetskøen (mørk oliven)
  key: "#6d28d9",  // key: lettest kjente kant til treet (fiolett)
  pi: "#9a3412",   // π: forelder i treet (rust)
  w: "#854d0e",    // w: vekt på en kant (mørk gull)
  r: "#15803d",    // r: startnoden i Prim (grønn)
  x: "#881337",    // x: første argument i Union og Find-Set (mørk rose)
  y: "#a21caf",    // y: andre argument i Union (fuchsia)
  rank: "#be185d", // rank: øvre grense for høyden (pink)
  p: "#0369a1",    // x.p: peker til forelder (himmelblå)
  fs: "#c2410c",   // Find-Set-resultat (oransje)
  ok: "#166534",   // sann sammenligning og endelig resultat (grønn)
  bad: "#b91c1c",  // falsk sammenligning (rød)
  dim: "#64748b",  // inaktiv (grå)
  t: "#1c1917"     // nøytral tekst, også nodenavn
};
/** Navn på en variabel eller rolle i variabelpanelet, tabellene og teksten. */
const COLOUR_OF: Record<string, string | undefined> = {
  u: ROLE_COLOURS.u, v: ROLE_COLOURS.v, key: ROLE_COLOURS.key, pi: ROLE_COLOURS.pi, Q: ROLE_COLOURS.Q, A: ROLE_COLOURS.A, S: ROLE_COLOURS.S, w: ROLE_COLOURS.w, wA: ROLE_COLOURS.w,
  r: ROLE_COLOURS.r, x: ROLE_COLOURS.x, y: ROLE_COLOURS.y, rank: ROLE_COLOURS.rank, p: ROLE_COLOURS.p, "x.p": ROLE_COLOURS.p, fs: ROLE_COLOURS.fs,
  ok: ROLE_COLOURS.ok, bad: ROLE_COLOURS.bad
};

// Variabelfarger i pseudokoden og i det mørke kodevinduet: de lyse tokenene fra forelesninger.css (var(--v-*)).
export const CODE_COLOURS = {
  u: "var(--v-i)", v: "var(--v-L)", key: "var(--v-key)", pi: "var(--v-p)", "π": "var(--v-p)", Q: "var(--v-C)",
  A: "var(--v-A)", w: "var(--v-m)", wA: "var(--v-m)", r: "var(--v-r)", x: "var(--v-R)", y: "var(--v-y)",
  rank: "var(--v-n)", p: "var(--v-ptr)", "x.p": "var(--v-ptr)", S: "var(--v-B)", fs: "var(--v-d)", "≠": "var(--fg)"
};

// Mørkt kodevindu: lysere varianter av de samme tokenene, lesbare i begge moduser.
export const CODE_WINDOW = {
  "--v-i": "#7fb0ff", "--v-L": "#67d4f7", "--v-key": "#c4a7ff", "--v-p": "#e0b07a", "--v-C": "#a3e635",
  "--v-A": "#5ee0d2", "--v-m": "#facc15", "--v-r": "#7ee69b", "--v-R": "#ff9fb8", "--v-y": "#bef264",
  "--v-n": "#ff8dc2", "--v-ptr": "#7dd3fc", "--v-d": "#fbbf24", "--v-B": "#a5b4fc"
} as CSSProperties;

// Variabelfarger som tokens (--v-*). De er lyse i mørk modus, og brukes til ringer og streker på figurens bakgrunn.
// Brikker og tekst med fyll bruker ROLE_COLOURS (mørke farger med lys tint), slik at de er lesbare i begge moduser.
export const MARK_COLOURS = {
  u: "var(--v-i)", v: "var(--v-L)", A: "var(--v-A)", S: "var(--v-B)", Q: "var(--v-C)", key: "var(--v-key)",
  pi: "var(--v-p)", w: "var(--v-m)", wA: "var(--v-m)", r: "var(--v-r)", x: "var(--v-R)", y: "var(--v-y)",
  rank: "var(--v-n)", p: "var(--v-ptr)", "x.p": "var(--v-ptr)", fs: "var(--v-d)"
};

// Rollefarge for tekst direkte på siden. Lys modus bruker ROLE_COLOURS. Mørk modus bruker tokenet fra MARK_COLOURS, gjennom broen
// --theme-v-* i forelesninger.css. I den gule boksen (lys-flate) er broen slått av, så der brukes alltid ROLE_COLOURS.
const THEME_NAME: Record<string, string | undefined> = {
  u: "i", v: "L", A: "A", S: "B", Q: "C", key: "key", pi: "p", w: "m", wA: "m", r: "r", x: "R", y: "y", rank: "n",
  p: "ptr", "x.p": "ptr", fs: "d", ok: "ok", bad: "bad"
};
export const textColour = (key: string) => (THEME_NAME[key] ? `var(--theme-v-${THEME_NAME[key]}, ${COLOUR_OF[key]})` : `var(--theme-text, ${ROLE_COLOURS.t})`);

/** The role of a name in the text or in the variable panel. */
export const roleOf = (t: string) => (t === ".p" ? "x.p" : t === "π" ? "pi" : t === "w(A)" ? "wA" : t === "Find-Set(u)" ? "u" : t === "Find-Set(v)" ? "v" : t.startsWith("w(") ? "w" : t.startsWith("key(") ? "key" : t);
/** The colour of a name on a white chip. */
export const chipColour = (name: string) => COLOUR_OF[roleOf(name)] ?? ROLE_COLOURS.t;

// Lys tint av en rollefarge: 14 % farge, som i hauger og søketrær. Brikken er lys i begge moduser.
export const tint = (hex: string) => mixWhite(hex, 0.14);

// Komponentfarger: én mørk farge per mengde med minst to noder. Ensomme noder er uten farge.
// Fargene er ikke variabel- eller kantfarger. Mengden vises med brikkens farge, og forklares i steget.
export const COMPONENT_COLOURS = ["#6d28d9", "#9a3412", "#334155"];

// Kantfarger: valgt (grønn), vurderes (gul), forkastet (rød stiplet), mulig neste (cyan stiplet), ikke sett (grå).
export const EDGE_COLOURS = { tree: "#16a34a", cur: "#facc15", rej: "#dc2626", cand: "#0891b2", plain: "#94a3b8" };
export type EdgeKind = keyof typeof EDGE_COLOURS;
