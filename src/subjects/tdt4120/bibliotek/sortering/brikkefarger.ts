import type { CSSProperties } from "react";
import { mixWhite } from "../visninger/farger";

/** The colours on the page in Randomized-Select, Counting-Sort, Radix-Sort and Bucket-Sort. They follow the theme. */
export const VARIABLE_COLOUR: Record<string, string> = {
  p: "var(--v-p)", q: "var(--v-q)", r: "var(--v-r)", i: "var(--v-i)", j: "var(--v-j)", k: "var(--v-k)",
  x: "var(--v-n)", n: "var(--v-n)", key: "var(--v-key)", A: "var(--v-A)", B: "var(--v-B)", C: "var(--v-C)",
  d: "var(--v-d)", L: "var(--v-L)", R: "var(--v-R)",
  bøtte: "var(--v-B)", g: "var(--green)", o: "var(--orange)", b: "var(--fg)"
};
/** The code window is always dark, so the colours are lighter there. */
export const CODE_WINDOW = {
  "--v-p": "#e0b07a", "--v-q": "#67e8f9", "--v-r": "#7ee69b", "--v-i": "#9cc6ff", "--v-j": "#ffb07a",
  "--v-k": "#f0a6fb", "--v-n": "#ffa6cf", "--v-key": "#c4a7ff", "--v-A": "#5ee0d2", "--v-B": "#a5b4fc",
  "--v-C": "#a3e635", "--v-d": "#facc15", "--v-L": "#67d4f7", "--v-R": "#ff9fb8"
} as CSSProperties;
/** The variables to colour in the pseudocode. */
export const CODE_COLOURS = {
  p: "var(--v-p)", q: "var(--v-q)", r: "var(--v-r)", i: "var(--v-i)", j: "var(--v-j)", k: "var(--v-k)",
  x: "var(--v-n)", A: "var(--v-A)", B: "var(--v-B)", C: "var(--v-C)", n: "var(--v-n)", key: "var(--v-key)",
  d: "var(--v-d)", L: "var(--v-L)", R: "var(--v-R)"
};

/** The roles of the chips. g is in its final place, and b is neutral. The chips are light in both themes, with dark text. */
export const CHIP_COLOUR: Record<string, `#${string}`> = {
  p: "#92400e", q: "#0e7490", r: "#166534", i: "#1d4ed8", j: "#a83a0a", k: "#86198f",
  x: "#be185d", n: "#be185d", key: "#6d28d9", g: "#166534", A: "#0f766e", B: "#4338ca", C: "#3f6212",
  d: "#a04a07", L: "#0e7490", R: "#be123c", b: "#1c1917"
};
/** The colours of a chip. The background is opaque, so that it does not get dark in the dark theme. */
export function chip(key: string) {
  const c = CHIP_COLOUR[key] || CHIP_COLOUR.b;
  if (!CHIP_COLOUR[key] || key === "b") return { color: CHIP_COLOUR.b, border: "#78716c", background: "#ffffff" };
  return { color: c, border: c, background: mixWhite(c, 0.14) };
}

/** The explanation is yellow in both themes. The variables have the colours of the chips there. */
export const ON_YELLOW = {
  "--surface": "#ffffff", "--fg": "#1c1917", "--muted": "#57534e",
  ...Object.fromEntries(Object.entries(CHIP_COLOUR).map(([k, v]) => ["--v-" + k, v]))
} as CSSProperties;
