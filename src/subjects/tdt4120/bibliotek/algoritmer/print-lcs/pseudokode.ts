import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const PRINT_LCS_CODE: readonly CodeLine[] = [
  { hdr: true, t: "PRINT-LCS(b, X, i, j)" },
  { n: "p1", ln: 1, t: "if i == 0 or j == 0" },
  { n: "p2", ln: 2, t: "  return" },
  { n: "p3", ln: 3, t: "if b[i, j] == ↖" },
  { n: "p4", ln: 4, t: "  PRINT-LCS(b, X, i−1, j−1)" },
  { n: "p5", ln: 5, t: "  print x_i" },
  { n: "p6", ln: 6, t: "elseif b[i, j] == ↑" },
  { n: "p7", ln: 7, t: "  PRINT-LCS(b, X, i−1, j)" },
  { n: "p8", ln: 8, t: "else PRINT-LCS(b, X, i, j−1)" },
];
