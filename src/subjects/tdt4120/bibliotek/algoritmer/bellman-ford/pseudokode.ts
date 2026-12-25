import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** Identical to the slides from lecture 10. */
export const BELLMAN_FORD_CODE: CodeLine[] = [
  { hdr: true, t: "Bellman-Ford(G, w, s)" },
  { n: "1", ln: 1, t: "Initialize-Single-Source(G, s)" },
  { n: "2", ln: 2, t: "for i = 1 to |G.V| − 1" },
  { n: "3", ln: 3, t: "  for each edge (u, v) ∈ G.E" },
  { n: "4", ln: 4, t: "    Relax(u, v, w)" },
  { n: "5", ln: 5, t: "for each edge (u, v) ∈ G.E" },
  { n: "6", ln: 6, t: "  if v.d > u.d + w(u, v)" },
  { n: "7", ln: 7, t: "    return false" },
  { n: "8", ln: 8, t: "return true" },
];
