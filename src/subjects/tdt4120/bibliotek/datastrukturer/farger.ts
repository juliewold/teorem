import type { CodeColors } from "../../../../components/lesson/PseudocodeWindow/colorCode";

/** Pointers and indices are blue, keys are purple, and sizes are yellow, in the figure, the variables and the text. */
export const ROLE_COLOURS = { pointer: "var(--v-ptr)", key: "var(--v-key)", k: "var(--v-k)", size: "var(--v-m)", A: "var(--v-A)" };
export type Role = keyof typeof ROLE_COLOURS;

/** The same roles in the code window. */
export const CODE_COLOURS: CodeColors = {
  top: "var(--blue)", head: "var(--blue)", tail: "var(--blue)", prev: "var(--blue)", next: "var(--blue)",
  size: "var(--amber)", num: "var(--amber)", x: "var(--purple)", y: "var(--blue)", k: "var(--pink)", A: "var(--teal)",
};
