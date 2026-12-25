import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const BOTTOM_UP_CUT_ROD_CODE: readonly CodeLine[] = [
  { hdr: true, t: "BOTTOM-UP-CUT-ROD(p, n)" },
  { n: "1", ln: 1, t: "let r[0 : n] be a new array" },
  { n: "2", ln: 2, t: "r[0] = 0" },
  { n: "3", ln: 3, t: "for j = 1 to n" },
  { n: "4", ln: 4, t: "  q = −∞" },
  { n: "5", ln: 5, t: "  for i = 1 to j" },
  { n: "6", ln: 6, t: "    q = max(q, p[i] + r[j − i])" },
  { n: "7", ln: 7, t: "  r[j] = q" },
  { n: "8", ln: 8, t: "return r[n]" },
];
