import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";
import { PARTITION_CODE } from "../../sortering/partition";

/** From the slides from lecture 3 (pages 164–170) and CLRS. */
export const QUICKSORT_CODE: CodeLine[] = [
  { hdr: true, t: "QUICKSORT(A, p, r)" },
  { n: "QS1", ln: 1, t: "if p < r", m: "Mer enn ett element? Ellers er det ferdig." },
  { n: "QS2", ln: 2, t: "  q = PARTITION(A, p, r)", m: "Plasser pivot på sin endelige plass q." },
  { n: "QS3", ln: 3, t: "  QUICKSORT(A, p, q − 1)", m: "Sorter venstre del (rekursivt)." },
  { n: "QS4", ln: 4, t: "  QUICKSORT(A, q + 1, r)", m: "Sorter høyre del (rekursivt)." },
  ...PARTITION_CODE,
];
