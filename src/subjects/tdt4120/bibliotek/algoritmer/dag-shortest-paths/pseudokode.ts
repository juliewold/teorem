import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** Identical to the slides from lecture 10. */
export const DAG_CODE: CodeLine[] = [
  { hdr: true, t: "Dag-Shortest-Paths(G, w, s)" },
  { n: "1", ln: 1, t: "topologically sort G" },
  { n: "2", ln: 2, t: "Initialize-Single-Source(G, s)" },
  { n: "3", ln: 3, t: "for each vertex u, in topsort order" },
  { n: "4", ln: 4, t: "  for each vertex v ∈ G.Adj[u]" },
  { n: "5", ln: 5, t: "    Relax(u, v, w)" },
];
