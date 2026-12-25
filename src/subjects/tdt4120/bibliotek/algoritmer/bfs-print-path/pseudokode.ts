import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** Print-Path from the slides of lecture 8. The one in `print-path/` is from CLRS, and has other words. */
export const BFS_PRINT_PATH_CODE: CodeLine[] = [
  { hdr: true, t: "Print-Path(G, s, v)" },
  { n: "1", ln: 1, t: "if v == s" },
  { n: "2", ln: 2, t: "  print s" },
  { n: "3", ln: 3, t: "elseif v.π == nil" },
  { n: "4", ln: 4, t: "  print “no path from” s “to” v" },
  { n: "5", ln: 5, t: "else Print-Path(G, s, v.π)" },
  { n: "6", ln: 6, t: "     print v" },
];
