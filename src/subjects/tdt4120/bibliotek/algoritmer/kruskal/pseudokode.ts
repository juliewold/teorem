import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const KRUSKAL_CODE: CodeLine[] = [
  { n: "1", ln: 1, t: "A = ∅" },
  { n: "2", ln: 2, t: "for each vertex v ∈ G.V" },
  { n: "3", ln: 3, t: "  Make-Set(v)" },
  { n: "4", ln: 4, t: "create list of edges in G.E" },
  { n: "5", ln: 5, t: "sort list by w" },
  { n: "6", ln: 6, t: "for each edge (u, v) in list" },
  { n: "7", ln: 7, t: "  if Find-Set(u) ≠ Find-Set(v)" },
  { n: "8", ln: 8, t: "    A = A ∪ {(u, v)}" },
  { n: "9", ln: 9, t: "    Union(u, v)" },
  { n: "10", ln: 10, t: "return A" }
];
