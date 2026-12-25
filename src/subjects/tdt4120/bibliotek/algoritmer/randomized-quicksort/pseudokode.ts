import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";
import { RANDOMIZED_PARTITION_CODE } from "../../sortering/partition";

/** From the slides from lecture 3 (pages 196–197) and CLRS. */
export const RANDOMIZED_QUICKSORT_CODE: CodeLine[] = [
  { hdr: true, t: "RANDOMIZED-QUICKSORT(A, p, r)" },
  { n: "R1", ln: 1, t: "if p < r", m: "Mer enn ett element? Ellers er det ferdig." },
  { n: "R2", ln: 2, t: "  q = RANDOMIZED-PARTITION(A, p, r)", m: "Partisjon med tilfeldig pivot." },
  { n: "R3", ln: 3, t: "  RANDOMIZED-QUICKSORT(A, p, q − 1)", m: "Sorter venstre del." },
  { n: "R4", ln: 4, t: "  RANDOMIZED-QUICKSORT(A, q + 1, r)", m: "Sorter høyre del." },
  ...RANDOMIZED_PARTITION_CODE,
];
