import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const BFS_CODE: CodeLine[] = [
  { hdr: true, t: "BFS(G, s)" },
  { n: "1", ln: 1, t: "for each vertex u ∈ G.V − {s}" },
  { n: "2", ln: 2, t: "  u.color = white" },
  { n: "3", ln: 3, t: "  u.d = ∞" },
  { n: "4", ln: 4, t: "  u.π = nil" },
  { n: "5", ln: 5, t: "s.color = gray" },
  { n: "6", ln: 6, t: "s.d = 0" },
  { n: "7", ln: 7, t: "s.π = nil" },
  { n: "8", ln: 8, t: "Q = ∅" },
  { n: "9", ln: 9, t: "Enqueue(Q, s)" },
  { n: "10", ln: 10, t: "while Q ≠ ∅" },
  { n: "11", ln: 11, t: "  u = Dequeue(Q)" },
  { n: "12", ln: 12, t: "  for each v ∈ G.Adj[u]" },
  { n: "13", ln: 13, t: "    if v.color == white" },
  { n: "14", ln: 14, t: "      v.color = gray" },
  { n: "15", ln: 15, t: "      v.d = u.d + 1" },
  { n: "16", ln: 16, t: "      v.π = u" },
  { n: "17", ln: 17, t: "      Enqueue(Q, v)" },
  { n: "18", ln: 18, t: "  u.color = black" }
];
