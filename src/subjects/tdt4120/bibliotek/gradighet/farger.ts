// Rollene i de grådige algoritmene. En rolle har samme farge i figur, pseudokode, variabelpanel og forklaring, som i korteste vei.
import type { CSSProperties } from "react";
import { mixWhite, NEUTRAL_CHIP, type ChipLook } from "../visninger/farger";
import "./gradighet.css";

const ROLE_COLOURS: Record<string, string | undefined> = {
  i: "#1d4ed8",     // nummer på sammenslåingen, og indeksen i dekodingen (blå)
  m: "#a16207",     // aktiviteten vi vurderer nå (gull)
  k: "#86198f",     // siste valgte aktivitet (fuchsia)
  A: "#0f766e",     // mengden av valgte aktiviteter (grønnturkis)
  s: "#92400e",     // starttiden s[m] (brun)
  f: "#6d28d9",     // sluttiden f[k] (lilla)
  n: "#0e7490",     // antall tegn (cyan)
  Q: "#475569",     // prioritetskøen Q (skiferblå)
  x: "#be185d",     // venstre barn i Huffman, og noden vi står på i dekodingen (rosa)
  y: "#4d7c0f",     // høyre barn i Huffman (lime)
  z: "#c2410c",     // ny node z, og frekvensen z.freq (oransje)
  C: "#0369a1",     // biten C[i] i bitstrengen (himmelblå)
  tegn: "#4338ca",  // tegnet som skrives ut (indigo)
  W: "#475569",     // kapasiteten W (skiferblå)
  rest: "#475569",  // ledig plass i sekken (skiferblå)
  verdi: "#9f1239", // samlet verdi så langt (rødrosa)
  g1: "#0f766e",    // gjenstand eller flaske 1 (grønnturkis)
  g2: "#a16207",    // gjenstand eller flaske 2 (gull)
  g3: "#6d28d9",    // gjenstand eller flaske 3 (lilla)
  ok: "#166534",    // ferdig og endelig resultat (grønn)
  dim: "#64748b",   // inaktiv eller fjernet (grå, stiplet)
  bad: "#b91c1c",   // falsk sammenligning eller tap (rød)
};

/** A chip in the colour of its role. A plain number has no role. */
export function chip(role: string): ChipLook {
  const colour = ROLE_COLOURS[role];
  return colour ? { color: colour, border: colour, background: mixWhite(colour, 0.06) } : NEUTRAL_CHIP;
}
/** The colour of text right on the page. It is lighter in the dark theme. */
export const roleText = (role: string) => (ROLE_COLOURS[role] ? `var(--t7-${role})` : "var(--fg)");
/** A surface in the colour of the role, the same in both themes. The text on it is `ON_FILL`. */
export function roleFill(role: string) {
  const colour = ROLE_COLOURS[role];
  return colour ? mixWhite(colour, 0.5) : "#e5e7eb";
}
export const ON_FILL = "#1c1917";

/** A surface with a tint of the role, dark in the dark theme, and readable text on it. */
export const roleTint = (role: string, percent: number) => `color-mix(in srgb, var(--t7-${role}) ${percent}%, var(--surface))`;
export const onRoleTint = (role: string) => `color-mix(in srgb, var(--t7-${role}) 60%, var(--fg))`;
/** A chip that has no role, dark in the dark theme. */
export const QUIET_CHIP: ChipLook = { background: "var(--n7-bg)", border: "var(--n7-border)", color: "var(--n7-text)" };

/** The role of an item. */
export const itemRole = (item: number) => `g${(item - 1) % 3 + 1}`;

/** Lighter variants for the code window, which is dark in both themes. */
export const CODE_WINDOW = {
  "--w-i": "#93c5fd", "--w-m": "#facc15", "--w-k": "#f0abfc", "--w-A": "#5eead4", "--w-s": "#e0b07a",
  "--w-f": "#c4b5fd", "--w-n": "#67e8f9", "--w-Q": "#cbd5e1", "--w-x": "#f9a8d4", "--w-y": "#bef264",
  "--w-z": "#fdba74", "--w-C": "#7dd3fc", "--w-tegn": "#a5b4fc", "--w-W": "#cbd5e1", "--w-rest": "#cbd5e1",
  "--w-verdi": "#fda4af",
} as CSSProperties;
export const CODE_COLOURS = Object.fromEntries(
  ["i", "m", "k", "A", "s", "f", "n", "Q", "x", "y", "z", "C", "tegn", "W", "rest", "verdi"].map(name => [name, `var(--w-${name})`]),
);
