import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";
import { DFS_VISIT_LINES } from "../dfs/pseudokode";

export const SCC_CODE: CodeLine[] = [
  { hdr: true, t: "Strongly-Conn-Comp(G)" },
  { n: "S1", ln: 1, t: "DFS(G) to get u.f for each u" },
  { n: "S2", ln: 2, t: "create Gᵀ" },
  { n: "S3", ln: 3, t: "DFS(Gᵀ) by decreasing u.f" },
  { n: "S4", ln: 4, t: "output DFS-trees as SCCs" },
  { hdr: true, t: "DFS-Visit(G, u)  (kalt av DFS)" },
  ...DFS_VISIT_LINES
];
