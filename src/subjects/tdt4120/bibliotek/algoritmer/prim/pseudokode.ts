import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const PRIM_CODE: CodeLine[] = [
  { n: "1", ln: 1, t: "for each vertex u ∈ G.V" },
  { n: "2", ln: 2, t: "  u.key = ∞" },
  { n: "3", ln: 3, t: "  u.π = NIL" },
  { n: "4", ln: 4, t: "r.key = 0" },
  { n: "5", ln: 5, t: "Q = ∅" },
  { n: "6", ln: 6, t: "for each vertex u ∈ G.V" },
  { n: "7", ln: 7, t: "  Insert(Q, u)" },
  { n: "8", ln: 8, t: "while Q ≠ ∅" },
  { n: "9", ln: 9, t: "  u = Extract-Min(Q)" },
  { n: "10", ln: 10, t: "  for each v ∈ G.Adj[u]" },
  { n: "11", ln: 11, t: "    if v ∈ Q and w(u, v) < v.key" },
  { n: "12", ln: 12, t: "      v.π = u" },
  { n: "13", ln: 13, t: "      v.key = w(u, v)" },
  { n: "14", ln: 14, t: "      Decr-Key(Q, v, w(u, v))" }
];
