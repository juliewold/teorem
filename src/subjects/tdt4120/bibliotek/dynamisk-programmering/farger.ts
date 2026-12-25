// Fargene i dynamisk programmering. Variabelnavnet bestemmer fargen, i pseudokode, variabelpanel, figur, forklaring og tekst.
// Fargene er de delte variablene --v-*. Tabellen står i docs/standarder/visuell-standard-simulering.md, under «Farger».
import type { CSSProperties } from "react";

export const VARIABLE_COLOURS = {
  key: "var(--v-key)", // nøkkel i lageret (lilla)
  f: "var(--v-r)",     // antall måter f(n) i trappeeksemplet (grønn, som verditabeller)
  n: "var(--v-z)",     // stavlengde eller antall gjenstander (skiferblå)
  i: "var(--v-i)",     // lengden på første bit, eller gjenstanden vi vurderer (blå)
  j: "var(--v-j)",     // delproblemet vi regner ut nå (oransje)
  p: "var(--v-p)",     // priser p[i] (brun)
  r: "var(--v-r)",     // tabellen r: beste pris for lengde j (grønn)
  s: "var(--v-m)",     // tabellen s: første bit i beste kutt (gul)
  q: "var(--v-q)",     // beste verdi så langt (turkis)
  t: "var(--v-k)",     // verdien av valget vi prøver (fuchsia)
  c: "var(--v-key)",   // LCS-tabellen c: lengde av felles delsekvens (lilla)
  b: "var(--v-ptr)",   // pilene b: hvor verdien kom fra (himmelblå)
  X: "var(--v-A)",     // første tegnfølge (grønnturkis)
  Y: "var(--v-B)",     // andre tegnfølge (indigo)
  K: "var(--v-C)",     // ryggsekktabellen K (oliven)
  w: "var(--v-d)",     // vekter w[i] (gul)
  v: "var(--v-L)",     // verdier v[i] (cyan)
  W: "var(--v-z)",     // kapasitet (skiferblå, samme som n)
  x: "var(--v-A)",     // tegnet X[i] (grønnturkis)
  y: "var(--v-B)",     // tegnet Y[j] (indigo)
};
export type ColourKey = keyof typeof VARIABLE_COLOURS;

/** The colour of a variable. A name without a colour of its own has the normal text colour. */
export const variableColour = (name: string) => (VARIABLE_COLOURS as Record<string, string | undefined>)[name] ?? "var(--fg)";

/** Text in a box with a tint of the same colour. It is mixed with the text colour, so it is readable in both themes. */
export const onTint = (colour: string) => `color-mix(in srgb, ${colour} 60%, var(--fg))`;
export const tint = (colour: string, percent: number) => `color-mix(in srgb, ${colour} ${percent}%, transparent)`;

/** One colour for each rod length. Length 0 is the base case. */
export const LENGTH_COLOURS = ["var(--v-z)", "var(--v-i)", "var(--v-r)", "var(--v-k)", "var(--v-m)"];

const ITEM_KEYS: ColourKey[] = ["i", "key", "r"];
/** Item 1 is blue, item 2 is purple and item 3 is green in every figure. Orange is the cell or the step we are at. */
export const itemKey = (item: number) => ITEM_KEYS[(item - 1) % ITEM_KEYS.length];
export const itemColour = (item: number) => VARIABLE_COLOURS[itemKey(item)];

/** The head of an arrow. The figure must have `ArrowHeads`. */
export const arrowHead = (key: ColourKey | "grey") => `url(#ah6-${key})`;

/** The variables in the code window. It is dark in both themes, so the colours are lighter there. */
export const CODE_WINDOW = {
  "--v-z": "#cbd5e1", "--v-i": "#7fb0ff", "--v-j": "#ffb07a", "--v-p": "#e0b07a", "--v-r": "#7ee69b",
  "--v-m": "#facc15", "--v-q": "#67e8f9", "--v-k": "#e879f9", "--v-key": "#c4a7ff", "--v-ptr": "#7dd3fc",
  "--v-A": "#5ee0d2", "--v-B": "#a5b4fc", "--v-C": "#a3e635", "--v-d": "#facc15", "--v-L": "#67d4f7",
} as CSSProperties;
