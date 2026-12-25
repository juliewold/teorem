import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const DFS_CODE: CodeLine[] = [
  { hdr: true, t: "DFS(G)" },
  { n: "1", ln: 1, t: "for each vertex u ∈ G.V" },
  { n: "2", ln: 2, t: "  u.color = white" },
  { n: "3", ln: 3, t: "  u.π = nil" },
  { n: "4", ln: 4, t: "time = 0" },
  { n: "5", ln: 5, t: "for each vertex u ∈ G.V" },
  { n: "6", ln: 6, t: "  if u.color == white" },
  { n: "7", ln: 7, t: "    DFS-Visit(G, u)" },
  { hdr: true, t: "DFS-Visit(G, u)" },
  { n: "V1", ln: 1, t: "time = time + 1" },
  { n: "V2", ln: 2, t: "u.d = time" },
  { n: "V3", ln: 3, t: "u.color = gray" },
  { n: "V4", ln: 4, t: "for each v ∈ G.Adj[u]" },
  { n: "V5", ln: 5, t: "  if v.color == white" },
  { n: "V6", ln: 6, t: "    v.π = u" },
  { n: "V7", ln: 7, t: "    DFS-Visit(G, v)" },
  { n: "V8", ln: 8, t: "time = time + 1" },
  { n: "V9", ln: 9, t: "u.f = time" },
  { n: "V10", ln: 10, t: "u.color = black" }
];

/** DFS-Visit alone. Topological-Sort and Strongly-Connected-Components show it below their own lines. */
export const DFS_VISIT_LINES = DFS_CODE.slice(9);
