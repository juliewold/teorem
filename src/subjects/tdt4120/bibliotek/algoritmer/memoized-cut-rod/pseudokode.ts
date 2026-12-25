import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

// FUNC′ i lysarkene, brukt på CUT-ROD. Grunntilfellet n = 0 returneres uten å lagres.
export const MEMOIZED_CUT_ROD_CODE: readonly CodeLine[] = [
  { hdr: true, t: "CUT-ROD′(p, n)" },
  { n: "1", ln: 1, t: "if n in cache" },
  { n: "2", ln: 2, t: "  return cache[n]" },
  { n: "3", ln: 3, t: "if n == 0" },
  { n: "4", ln: 4, t: "  return 0" },
  { n: "5", ln: 5, t: "q = −∞" },
  { n: "6", ln: 6, t: "for i = 1 to n" },
  { n: "7", ln: 7, t: "  t = p[i] + CUT-ROD′(p, n − i)" },
  { n: "8", ln: 8, t: "  q = max{q, t}" },
  { n: "9", ln: 9, t: "cache[n] = q" },
  { n: "10", ln: 10, t: "return q" },
];
