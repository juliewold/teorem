import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const LIST_DELETE_CODE: readonly CodeLine[] = [
  { hdr: true, t: "LIST-SEARCH(L, k)" },
  { n: "LS1", ln: 1, t: "x = L.head" },
  { n: "LS2", ln: 2, t: "while x ≠ NIL and x.key ≠ k" },
  { n: "LS3", ln: 3, t: "  x = x.next" },
  { n: "LS4", ln: 4, t: "return x" },
  { hdr: true, t: "LIST-DELETE(L, x)" },
  { n: "LD1", ln: 1, t: "if x.prev ≠ NIL" },
  { n: "LD2", ln: 2, t: "  x.prev.next = x.next" },
  { n: "LD3", ln: 3, t: "else L.head = x.next" },
  { n: "LD4", ln: 4, t: "if x.next ≠ NIL" },
  { n: "LD5", ln: 5, t: "  x.next.prev = x.prev" },
];
