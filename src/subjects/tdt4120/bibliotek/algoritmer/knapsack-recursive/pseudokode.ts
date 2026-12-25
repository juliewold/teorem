import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** Appendix E in the curriculum booklet. */
export const RECURSIVE_KNAPSACK_CODE: readonly CodeLine[] = [
  { hdr: true, t: "Knapsack(n, W)" },
  { n: 1, t: "if n == 0" },
  { n: 2, t: "  return 0" },
  { n: 3, t: "x = Knapsack(n − 1, W)" },
  { n: 4, t: "if w_n > W" },
  { n: 5, t: "  return x" },
  { n: 6, t: "else y = Knapsack(n − 1, W − w_n) + v_n" },
  { n: 7, t: "return max(x, y)" },
];
