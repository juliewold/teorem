import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const KNAPSACK_CODE: readonly CodeLine[] = [
  { hdr: true, t: "Knapsack′(n, W)" },
  { n: "1", ln: 1, t: "let K[0 : n, 0 : W] be a new array" },
  { n: "2", ln: 2, t: "for j = 0 to W" },
  { n: "3", ln: 3, t: "  K[0, j] = 0" },
  { n: "4", ln: 4, t: "for i = 1 to n" },
  { n: "5", ln: 5, t: "  for j = 0 to W" },
  { n: "6", ln: 6, t: "    x = K[i − 1, j]" },
  { n: "7", ln: 7, t: "    if j < w_i" },
  { n: "8", ln: 8, t: "      K[i, j] = x" },
  { n: "9", ln: 9, t: "    else y = K[i − 1, j − w_i] + v_i" },
  { n: "10", ln: 10, t: "      K[i, j] = max(x, y)" },
  { n: "11", ln: 11, t: "return K[n, W]" },
];
