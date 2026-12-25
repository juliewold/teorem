import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** From the slides from lecture 4 (pages 88–110), with Partition-Around (page 86). */
export const SELECT_CODE: CodeLine[] = [
  { hdr: true, t: "Select(A, p, r, i)" },
  ...[
    "while (r − p + 1) mod 5 ≠ 0",
    "  for j = p + 1 to r",
    "    if A[p] > A[j]",
    "      exchange A[p] with A[j]",
    "  if i == 1",
    "    return A[p]",
    "  p = p + 1",
    "  i = i − 1",
    "g = (r − p + 1)/5",
    "for j = p to p + g − 1",
    "  sort A[j + (0…4) · g] in place",
    "x = Select(A, p + 2g, p + 3g − 1, ⌈g/2⌉)",
    "q = Partition-Around(A, p, r, x)",
    "k = q − p + 1",
    "if i == k",
    "  return A[q]",
    "elseif i < k",
    "  return Select(A, p, q − 1, i)",
    "else return Select(A, q + 1, r, i − k)"
  ].map((t, index) => ({ n: String(index + 1), ln: index + 1, t })),
];
