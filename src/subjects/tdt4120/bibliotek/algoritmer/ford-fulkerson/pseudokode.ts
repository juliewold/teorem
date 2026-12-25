import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** Identical to the slides from lecture 12 (pages 164–175). */
export const FORD_FULKERSON_CODE: CodeLine[] = [
  { hdr: true, t: "FORD-FULKERSON(G, s, t)" },
  { n: "1", t: "for each edge (u, v) ∈ G.E" },
  { n: "2", t: "  (u, v).f = 0" },
  { n: "3", t: "while there is a path p from s to t in G_f" },
  { n: "4", t: "  c_f(p) = min{c_f(u, v): (u, v) is in p}" },
  { n: "5", t: "  for each edge (u, v) in p" },
  { n: "6", t: "    if (u, v) ∈ E" },
  { n: "7", t: "      (u, v).f = (u, v).f + c_f(p)" },
  { n: "8", t: "    else (v, u).f = (v, u).f − c_f(p)" },
  { n: "9", t: "return f" },
];

/** The method in the slides (pages 159–163): the same idea, without the details of the update. Edmonds-Karp uses it too. */
export const FORD_FULKERSON_METHOD_CODE: CodeLine[] = [
  { hdr: true, t: "FORD-FULKERSON-METHOD(G, s, t)" },
  { n: "1", t: "initialize flow f to 0" },
  { n: "2", t: "while there is an augm. path p in G_f" },
  { n: "3", t: "  augment flow f along p" },
  { n: "4", t: "return f" },
];
