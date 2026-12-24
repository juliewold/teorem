import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** Identical to the slides from lecture 1. */
export const INSERTION_SORT_CODE: CodeLine[] = [
  { hdr: true, t: "INSERTION-SORT(A, n)" },
  { n: "1", ln: 1, t: "for i = 2 to n" },
  { n: "2", ln: 2, t: "  key = A[i]" },
  { n: "3", ln: 3, t: "  j = i - 1" },
  { n: "4", ln: 4, t: "  while j > 0 and A[j] > key" },
  { n: "5", ln: 5, t: "    A[j + 1] = A[j]" },
  { n: "6", ln: 6, t: "    j = j - 1" },
  { n: "7", ln: 7, t: "  A[j + 1] = key" },
];
