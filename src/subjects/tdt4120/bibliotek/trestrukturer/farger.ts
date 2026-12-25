import type { CSSProperties } from "react";
import { chipLook, NEUTRAL_CHIP } from "../visninger/farger";

/**
 * The roles in heaps and search trees. A variable has the same colour in the figure, the code, the variable panel and the text.
 * The colours are dark enough for text on the light chips. Any other role is neutral.
 */
const ROLE_COLOUR: Record<string, string> = {
  i: "#1d4ed8",        // the position we work with
  l: "#7c3aed",        // the left child
  r: "#166534",        // the right child
  m: "#854d0e",        // the largest of i, l and r
  k: "#86198f",        // the key we look for, or a stored value
  key: "#6d28d9",      // a new value
  z: "#6d28d9",        // a new node in a search tree
  x: "#be185d",        // the node we are at, or the new node in a heap
  y: "#92400e",        // the parent of x
  n: "#475569",        // the capacity
  max: "#be123c",      // the largest element, on its way out
  "A.size": "#0f766e", // the number of positions in the heap
  ptr: "#0369a1",      // the path from the root
  ok: "#166534",       // done, sorted or found
  bytt: "#b43c0a",     // an element that moves
  dim: "#64748b"       // outside the heap
};
export const chip = (role: string) => (ROLE_COLOUR[role] ? chipLook(ROLE_COLOUR[role]) : NEUTRAL_CHIP);
/** The colour in the figures and in the yellow box, which are light in both themes. */
export const roleColour = (role: string) => chip(role).color;
/** The colour of a name on the page. The dark theme has lighter ones (--l5-* in forelesninger.css). */
export const nameColour = (role: string) => (ROLE_COLOUR[role] ? `var(--l5-${role === "A.size" ? "A" : role}, ${ROLE_COLOUR[role]})` : "var(--fg)");
/** An edge that is not on the path. */
export const EDGE = "#94a3b8";

/** The code window is always dark, so the colours are lighter there. */
export const CODE_WINDOW = {
  "--w-i": "#93c5fd", "--w-l": "#c4b5fd", "--w-r": "#86efac", "--w-m": "#facc15", "--w-k": "#f0abfc",
  "--w-key": "#c4a7ff", "--w-z": "#c4a7ff", "--w-x": "#f9a8d4", "--w-y": "#d6a06a", "--w-n": "#cbd5e1",
  "--w-max": "#fda4af", "--w-A": "#5eead4"
} as CSSProperties;
/** The variables to colour in the pseudocode. */
export const CODE_COLOURS = {
  i: "var(--w-i)", l: "var(--w-l)", r: "var(--w-r)", m: "var(--w-m)", k: "var(--w-k)", key: "var(--w-key)",
  z: "var(--w-z)", x: "var(--w-x)", y: "var(--w-y)", n: "var(--w-n)", max: "var(--w-max)", A: "var(--w-A)"
};

/** The colours in the figures of the concepts: root, parent, child, leaf and so on. */
export const CONCEPT_COLOUR = {
  parent: "#92400e", child: "#0891b2", leaf: "#16a34a", internal: "#2563eb", depth: "#ea580c", root: "#c026d3", left: "#0891b2", right: "#ea580c",
};
