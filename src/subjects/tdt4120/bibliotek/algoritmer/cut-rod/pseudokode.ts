import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const CUT_ROD_CODE: readonly CodeLine[] = [
  { hdr: true, t: "CUT-ROD(p, n)" },
  { n: "1", ln: 1, t: "if n == 0" },
  { n: "2", ln: 2, t: "  return 0" },
  { n: "3", ln: 3, t: "q = −∞" },
  { n: "4", ln: 4, t: "for i = 1 to n" },
  { n: "5", ln: 5, t: "  t = p[i] + CUT-ROD(p, n − i)" },
  { n: "6", ln: 6, t: "  q = max{q, t}" },
  { n: "7", ln: 7, t: "return q" },
];
