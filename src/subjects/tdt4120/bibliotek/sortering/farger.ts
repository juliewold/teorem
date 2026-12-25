import type { CSSProperties } from "react";

/** One colour per variable in binary search, Merge-Sort and Quicksort: in the figure, the code, the variable panel and the text. */
export const COLOUR: Record<string, string> = {
  p: "var(--v-p)", q: "var(--v-q)", r: "var(--v-r)", i: "var(--v-i)", j: "var(--v-j)", k: "var(--v-k)",
  L: "var(--v-L)", R: "var(--v-R)", A: "var(--v-A)", v: "var(--v-B)", x: "var(--v-n)",
};
/** The same colours as a light background. */
export const FILL: Record<string, string> = {
  p: "rgba(146,64,14,0.16)", q: "rgba(14,116,144,0.16)", r: "rgba(22,163,74,0.16)",
  i: "rgba(37,99,235,0.18)", j: "rgba(234,88,12,0.18)", k: "rgba(162,28,175,0.16)",
  L: "rgba(8,145,178,0.18)", R: "rgba(190,18,60,0.15)", A: "rgba(15,148,136,0.16)", v: "rgba(79,70,229,0.16)",
};

/** The variables to colour in the pseudocode. */
export const codeColours = (...names: string[]) => Object.fromEntries(names.map(name => [name, COLOUR[name]]));
/** The code window is always dark, so the colours are lighter there. */
export const CODE_WINDOW = {
  "--v-p": "#e0b07a", "--v-q": "#67e8f9", "--v-r": "#7ee69b", "--v-i": "#7fb0ff", "--v-j": "#ffb07a", "--v-k": "#e879f9",
  "--v-L": "#67d4f7", "--v-R": "#ff9fb8", "--v-A": "#5ee0d2", "--v-B": "#a5b4fc", "--v-n": "#f9a8d4",
} as CSSProperties;
/** The explanation is yellow in both themes, so the colours are dark there. */
export const ON_YELLOW = {
  "--surface": "#ffffff", "--fg": "#1c1917", "--muted": "#57534e", "--green": "#15803d", "--green-soft": "#dcfce7",
  "--v-p": "#92400e", "--v-q": "#0e7490", "--v-r": "#15803d", "--v-i": "#1d4ed8", "--v-j": "#c2410c", "--v-k": "#a21caf",
  "--v-L": "#0e7490", "--v-R": "#be123c", "--v-A": "#0f766e", "--v-B": "#4338ca", "--v-n": "#be185d", "--v-key": "#7c3aed",
} as CSSProperties;
