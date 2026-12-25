import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** Identical to the slides from lecture 11 (page 407): one table D, updated in place. */
export const FLOYD_CODE: CodeLine[] = [
  { hdr: true, t: "FLOYD-WARSHALL'(W, n)" },
  { n: "1", t: "initialize D and Π" },
  { n: "2", t: "for k = 1 to n" },
  { n: "3", t: "  for i = 1 to n" },
  { n: "4", t: "    for j = 1 to n" },
  { n: "5", t: "      if d_ij > d_ik + d_kj" },
  { n: "6", t: "        d_ij = d_ik + d_kj" },
  { n: "7", t: "        π_ij = π_kj" },
  { n: "8", t: "return D, Π" },
];
