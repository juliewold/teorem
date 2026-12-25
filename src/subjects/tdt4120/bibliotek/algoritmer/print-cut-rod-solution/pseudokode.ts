import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** BOTTOM-UP-CUT-ROD, but s[j] is set where q gets better. */
export const EXTENDED_BOTTOM_UP_CUT_ROD_CODE: readonly CodeLine[] = [
  { hdr: true, t: "EXTENDED-BOTTOM-UP-CUT-ROD(p, n)" },
  { n: 1, t: "let r[0 : n] and s[1 : n] be new arrays" },
  { n: 2, t: "r[0] = 0" },
  { n: 3, t: "for j = 1 to n" },
  { n: 4, t: "  q = −∞" },
  { n: 5, t: "  for i = 1 to j" },
  { n: 6, t: "    if q < p[i] + r[j − i]" },
  { n: 7, t: "      q = p[i] + r[j − i]" },
  { n: 8, t: "      s[j] = i" },
  { n: 9, t: "  r[j] = q" },
  { n: 10, t: "return r and s" },
];
export const PRINT_CUT_ROD_CODE: readonly CodeLine[] = [
  { hdr: true, t: "PRINT-CUT-ROD-SOLUTION(p, n)" },
  { n: "p0", ln: 1, t: "(r, s) = EXTENDED-BOTTOM-UP-CUT-ROD(p, n)" },
  { n: "p1", ln: 2, t: "while n > 0" },
  { n: "p2", ln: 3, t: "  print s[n]" },
  { n: "p3", ln: 4, t: "  n = n − s[n]" },
];
