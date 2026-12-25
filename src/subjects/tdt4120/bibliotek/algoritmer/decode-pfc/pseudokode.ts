import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const DECODE_PFC_CODE: readonly CodeLine[] = [
  { hdr: true, t: "Decode-PFC(T, C, n)" },
  { n: "1", ln: 1, t: "x = T.root" },
  { n: "2", ln: 2, t: "for i = 1 to n" },
  { n: "3", ln: 3, t: "  if C[i] == 0" },
  { n: "4", ln: 4, t: "    x = x.left" },
  { n: "5", ln: 5, t: "  else x = x.right" },
  { n: "6", ln: 6, t: "  if x is a leaf" },
  { n: "7", ln: 7, t: "    print x.key" },
  { n: "8", ln: 8, t: "    x = T.root" },
];
