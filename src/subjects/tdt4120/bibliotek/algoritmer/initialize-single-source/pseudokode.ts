import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** Identical to the slides from lecture 10. */
export const INITIALIZE_CODE: CodeLine[] = [
  { hdr: true, t: "Initialize-Single-Source(G, s)" },
  { n: "1", ln: 1, t: "for each vertex v ∈ G.V" },
  { n: "2", ln: 2, t: "  v.d = ∞" },
  { n: "3", ln: 3, t: "  v.π = NIL" },
  { n: "4", ln: 4, t: "s.d = 0" },
];
