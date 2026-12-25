import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const CHAINED_HASH_CODE: readonly CodeLine[] = [
  { hdr: true, t: "CHAINED-HASH-SEARCH(T, k)" },
  { n: "S1", ln: 1, t: "return LIST-SEARCH(T[h(k)], k)" },
  { hdr: true, t: "CHAINED-HASH-INSERT(T, x)" },
  { n: "I1", ln: 1, t: "LIST-PREPEND(T[h(x.key)], x)" },
  { hdr: true, t: "CHAINED-HASH-DELETE(T, x)" },
  { t: "LIST-DELETE(T[h(x.key)], x)" },
];
