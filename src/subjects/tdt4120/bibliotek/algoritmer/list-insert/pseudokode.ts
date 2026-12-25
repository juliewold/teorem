import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const LIST_INSERT_CODE: readonly CodeLine[] = [
  { hdr: true, t: "LIST-PREPEND(L, x)" },
  { n: "LP1", ln: 1, t: "x.next = L.head" },
  { n: "LP2", ln: 2, t: "x.prev = NIL" },
  { n: "LP3", ln: 3, t: "if L.head ≠ NIL" },
  { n: "LP4", ln: 4, t: "  L.head.prev = x" },
  { n: "LP5", ln: 5, t: "L.head = x" },
  { hdr: true, t: "LIST-INSERT(x, y)" },
  { n: "LI1", ln: 1, t: "x.next = y.next" },
  { n: "LI2", ln: 2, t: "x.prev = y" },
  { n: "LI3", ln: 3, t: "if y.next ≠ NIL" },
  { n: "LI4", ln: 4, t: "  y.next.prev = x" },
  { n: "LI5", ln: 5, t: "y.next = x" },
];
