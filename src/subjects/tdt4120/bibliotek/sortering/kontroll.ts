import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";

/** Checks whether an array is sorted. */
export const IS_SORTED_CODE: readonly CodeLine[] = [
  { hdr: true, t: "IS-SORTED(A, n)" },
  { n: "1", ln: 1, t: "for i = 1 to n − 1" },
  { n: "2", ln: 2, t: "  if A[i] > A[i + 1]" },
  { n: "3", ln: 3, t: "    return FALSE" },
  { n: "4", ln: 4, t: "return TRUE" },
];

/** Checks whether the permutation π sorts an array. */
export const SORTS_CODE: readonly CodeLine[] = [
  { hdr: true, t: "SORTS(A, π, n)" },
  { n: "1", ln: 1, t: "for i = 1 to n − 1" },
  { n: "2", ln: 2, t: "  if A[π[i]] > A[π[i + 1]]" },
  { n: "3", ln: 3, t: "    return FALSE" },
  { n: "4", ln: 4, t: "return TRUE" },
];
