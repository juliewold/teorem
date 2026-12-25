import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** From CLRS, 4th edition, page 608. It is not on the slides from lecture 10. */
export const PRINT_PATH_CODE: CodeLine[] = [
  { hdr: true, t: "PRINT-PATH(G, s, v)  (CLRS)" },
  { n: "1", ln: 1, t: "if v == s" },
  { n: "2", ln: 2, t: "  print s" },
  { n: "3", ln: 3, t: "elseif v.π == NIL" },
  { n: "4", ln: 4, t: "  print “no path from” s “to” v “exists”" },
  { n: "5", ln: 5, t: "else PRINT-PATH(G, s, v.π)" },
  { n: "6", ln: 6, t: "  print v" },
];
