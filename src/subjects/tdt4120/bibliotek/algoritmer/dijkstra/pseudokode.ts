import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** Identical to the slides from lecture 10. */
export const DIJKSTRA_CODE: CodeLine[] = [
  { hdr: true, t: "Dijkstra(G, w, s)" },
  { n: "1", ln: 1, t: "Initialize-Single-Source(G, s)" },
  { n: "2", ln: 2, t: "S = ∅" },
  { n: "3", ln: 3, t: "Q = ∅" },
  { n: "4", ln: 4, t: "for each vertex u ∈ G.V" },
  { n: "5", ln: 5, t: "  Insert(Q, u)" },
  { n: "6", ln: 6, t: "while Q ≠ ∅" },
  { n: "7", ln: 7, t: "  u = Extract-Min(Q)" },
  { n: "8", ln: 8, t: "  S = S ∪ {u}" },
  { n: "9", ln: 9, t: "  for each vertex v ∈ G.Adj[u]" },
  { n: "10", ln: 10, t: "    Relax(u, v, w)" },
  { n: "11", ln: 11, t: "    if Relax decreased v.d" },
  { n: "12", ln: 12, t: "      Decr-Key(Q, v, v.d)" },
];
