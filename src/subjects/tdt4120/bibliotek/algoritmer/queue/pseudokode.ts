import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const QUEUE_CODE: readonly CodeLine[] = [
  { hdr: true, t: "ENQUEUE(Q, x)" },
  { n: "EN1", ln: 1, t: "Q[Q.tail] = x" },
  { n: "EN2", ln: 2, t: "if Q.tail == Q.size" },
  { n: "EN3", ln: 3, t: "  Q.tail = 1" },
  { n: "EN4", ln: 4, t: "else Q.tail = Q.tail + 1" },
  { hdr: true, t: "DEQUEUE(Q)" },
  { n: "DE1", ln: 1, t: "x = Q[Q.head]" },
  { n: "DE2", ln: 2, t: "if Q.head == Q.size" },
  { n: "DE3", ln: 3, t: "  Q.head = 1" },
  { n: "DE4", ln: 4, t: "else Q.head = Q.head + 1" },
  { n: "DE5", ln: 5, t: "return x" },
];
