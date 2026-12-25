import type { ValueLook } from "../../sortering/tekst";
import { COLOUR } from "../../sortering/farger";

/** The colours of the roles: i blue, j orange, the pivot x pink, > x purple, done green. */
export const ROLE: Record<string, string> = { ...COLOUR, big: "var(--v-key)", done: "var(--green)", other: "var(--muted)" };
/** The backgrounds. p, q and r have none here. */
export const ROLE_FILL: Record<string, string> = {
  i: "rgba(37,99,235,0.16)", j: "rgba(234,88,12,0.18)", x: "rgba(219,39,119,0.16)", big: "rgba(124,58,237,0.13)", done: "rgba(22,163,74,0.20)", other: "transparent",
};
const look = (role: string): ValueLook => ({ border: ROLE[role], fill: ROLE_FILL[role] });
/** The values in the explanation. */
export const VALUES = { bi: look("i"), bj: look("j"), bx: look("x"), bb: look("big"), bg: look("done"), bn: look("other") };
