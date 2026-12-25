import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";
import { DFS_VISIT_LINES } from "../dfs/pseudokode";

export const TOPOLOGICAL_SORT_CODE: CodeLine[] = [
  { hdr: true, t: "Topological-Sort(G)" },
  { n: "T1", ln: 1, t: "call DFS(G) to compute v.f for each v" },
  { n: "T2", ln: 2, t: "as each is finished, insert in front of a list" },
  { n: "T3", ln: 3, t: "return the list of vertices" },
  { hdr: true, t: "DFS-Visit(G, u)  (kalt av DFS(G))" },
  ...DFS_VISIT_LINES
];
