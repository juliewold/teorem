import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const LCS_LENGTH_CODE: readonly CodeLine[] = [
  { hdr: true, t: "LCS-LENGTH(X, Y, m, n)" },
  { n: "1", ln: 1, t: "new: b[1 : m, 1 : n], c[0 : m, 0 : n]" },
  { n: "2", ln: 2, t: "for i = 1 to m" },
  { n: "3", ln: 3, t: "  c[i, 0] = 0" },
  { n: "4", ln: 4, t: "for j = 0 to n" },
  { n: "5", ln: 5, t: "  c[0, j] = 0" },
  { n: "6", ln: 6, t: "for i = 1 to m" },
  { n: "7", ln: 7, t: "  for j = 1 to n" },
  { n: "8", ln: 8, t: "    if x_i == y_j" },
  { n: "9", ln: 9, t: "      c[i, j] = c[i−1, j−1] + 1" },
  { n: "10", ln: 10, t: "      b[i, j] = ↖" },
  { n: "11", ln: 11, t: "    elseif c[i−1, j] ≥ c[i, j−1]" },
  { n: "12", ln: 12, t: "      c[i, j] = c[i−1, j]" },
  { n: "13", ln: 13, t: "      b[i, j] = ↑" },
  { n: "14", ln: 14, t: "    else c[i, j] = c[i, j−1]" },
  { n: "15", ln: 15, t: "      b[i, j] = ←" },
  { n: "16", ln: 16, t: "return c and b" },
];
