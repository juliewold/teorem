import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const TABLE_INSERT_CODE: readonly CodeLine[] = [
  { hdr: true, t: "TABLE-INSERT(T, x)" },
  { n: "TI1", ln: 1, t: "if T.size == 0" },
  { n: "TI2", ln: 2, t: "  alloc T.table[1 : 1]" },
  { n: "TI3", ln: 3, t: "  T.size = 1" },
  { n: "TI4", ln: 4, t: "if T.num == T.size" },
  { n: "TI5", ln: 5, t: "  alloc A[1 : 2 · T.size]" },
  { n: "TI6", ln: 6, t: "  copy T.table into A" },
  { n: "TI7", ln: 7, t: "  free T.table" },
  { n: "TI8", ln: 8, t: "  T.table = A" },
  { n: "TI9", ln: 9, t: "  T.size = 2 · T.size" },
  { n: "TI10", ln: 10, t: "insert x into T.table" },
  { n: "TI11", ln: 11, t: "T.num = T.num + 1" },
];
