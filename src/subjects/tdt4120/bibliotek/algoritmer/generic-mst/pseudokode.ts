import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** The lines in the simulation, where the name of the algorithm stands above the window. */
export const GENERIC_MST_LINES: CodeLine[] = [
  { n: "1", ln: 1, t: "A = ∅" },
  { n: "2", ln: 2, t: "while A does not form a spanning tree" },
  { n: "3", ln: 3, t: "  find an edge (u, v) that is safe for A" },
  { n: "4", ln: 4, t: "  A = A ∪ {(u, v)}" },
  { n: "5", ln: 5, t: "return A" }
];
export const GENERIC_MST_CODE: CodeLine[] = [{ hdr: true, t: "Generic-MST(G, w)" }, ...GENERIC_MST_LINES];
