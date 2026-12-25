import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

// HENT-UT er vår egen prosedyre. Pensum lagrer valgene underveis, som pilene i LCS, og gir ikke prosedyren et navn.
export const KNAPSACK_ITEMS_CODE: readonly CodeLine[] = [
  { hdr: true, t: "HENT-UT(K, w, n, W)" },
  { n: "t1", ln: 1, t: "i = n, j = W" },
  { n: "t2", ln: 2, t: "while i > 0" },
  { n: "t3", ln: 3, t: "  if K[i, j] ≠ K[i − 1, j]" },
  { n: "t4", ln: 4, t: "    gjenstand i er med" },
  { n: "t5", ln: 5, t: "    j = j − w_i" },
  { n: "t6", ln: 6, t: "  i = i − 1" },
];
