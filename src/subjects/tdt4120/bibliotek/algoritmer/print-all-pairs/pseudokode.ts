import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** Identical to the slides from lecture 11 (pages 413–415). */
export const PRINT_ALL_PAIRS_CODE: CodeLine[] = [
  { hdr: true, t: "PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, j)" },
  { n: "1", t: "if i == j" },
  { n: "2", t: "  print i" },
  { n: "3", t: "elseif π_ij == NIL" },
  { n: "4", t: "  print “no path from” i “to” j “exists”" },
  { n: "5", t: "else PRINT-ALL-PAIRS-SHORTEST-PATH(Π, i, π_ij)" },
  { n: "6", t: "  print j" },
];
