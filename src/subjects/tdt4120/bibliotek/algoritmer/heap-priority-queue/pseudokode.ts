import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** MAX-HEAP-INSERT and MAX-HEAP-INCREASE-KEY, which it calls. */
export const INSERT_CODE: CodeLine[] = [
  { hdr: true, t: "MAX-HEAP-INSERT(A, x, n)" },
  { n: "I1", ln: 1, t: "if A.size == n", m: "Er heapen full?" },
  { n: "I2", ln: 2, t: "  error \"heap overflow\"", m: "Bare hvis heapen er full." },
  { n: "I3", ln: 3, t: "A.size = A.size + 1", m: "Heapen får en plass til, nederst til høyre." },
  { n: "I4", ln: 4, t: "k = x.key", m: "Husk den nye verdien i k." },
  { n: "I5", ln: 5, t: "x.key = −∞", m: "Sett den nye plassen til −∞ først." },
  { n: "I6", ln: 6, t: "A[A.size] = x", m: "Legg x nederst til høyre." },
  { n: "I7", ln: 7, t: "MAX-HEAP-INCREASE-KEY(A, x, k)", m: "Øk verdien til k. Den kan stige oppover i treet." },
  { hdr: true, t: "MAX-HEAP-INCREASE-KEY(A, x, key)" },
  { n: "K1", ln: 1, t: "if key < x.key", m: "Den nye nøkkelen må ikke være mindre enn den gamle." },
  { n: "K2", ln: 2, t: "  error \"new key is smaller\"", m: "Bare ved feil." },
  { n: "K3", ln: 3, t: "x.key = key", m: "Sett den nye verdien." },
  { n: "K4", ln: 4, t: "i = plassen til x i A", m: "Finn plassen i som x står på." },
  { n: "K5", ln: 5, t: "while i > 1 and A[PARENT(i)].key < A[i].key", m: "Så lenge vi ikke er i roten, og forelderen er mindre enn oss ..." },
  { n: "K6", ln: 6, t: "  exchange A[i] with A[PARENT(i)]", m: "... bytt med forelderen, slik at den største stiger opp." },
  { n: "K7", ln: 7, t: "  i = PARENT(i)", m: "Fortsett fra den nye plassen." }
];

export const EXTRACT_MAX_CODE: CodeLine[] = [
  { hdr: true, t: "MAX-HEAP-EXTRACT-MAX(A)" },
  { n: "X1", ln: 1, t: "max = MAX-HEAP-MAXIMUM(A)", m: "Det største står alltid på toppen, A[1]." },
  { n: "X2", ln: 2, t: "A[1] = A[A.size]", m: "Flytt det siste elementet til toppen." },
  { n: "X3", ln: 3, t: "A.size = A.size − 1", m: "Heapen blir ett element mindre." },
  { n: "X4", ln: 4, t: "MAX-HEAPIFY(A, 1)", m: "Gjenopprett heapegenskapen fra roten." },
  { n: "X5", ln: 5, t: "return max", m: "Returner det største elementet." }
];

export const PRIORITY_QUEUE_CODE: CodeLine[] = [...INSERT_CODE, ...EXTRACT_MAX_CODE];
