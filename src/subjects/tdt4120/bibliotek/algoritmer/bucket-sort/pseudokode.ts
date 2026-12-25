import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** From the slides from lecture 4. */
export const BUCKET_SORT_CODE: CodeLine[] = [
  { hdr: true, t: "BUCKET-SORT(A, n)" },
  { n: "1", ln: 1, t: "new: B[0 : n − 1]", m: "n bøtter, nummerert fra 0." },
  { n: "2", ln: 2, t: "for i = 0 to n − 1", m: "Gå gjennom alle bøttene." },
  { n: "3", ln: 3, t: "  make B[i] an empty list", m: "Hver bøtte starter tom." },
  { n: "4", ln: 4, t: "for i = 1 to n", m: "Gå gjennom alle elementene i A." },
  { n: "5", ln: 5, t: "  add A[i] to B[⌊n · A[i]⌋]", m: "Bøtteindeksen regnes ut av verdien. Tallene er i [0, 1)." },
  { n: "6", ln: 6, t: "for i = 0 to n − 1", m: "Gå gjennom bøttene én gang til." },
  { n: "7", ln: 7, t: "  sort list B[i]", m: "Bruk Insertion-Sort. Forventet lengde for B[i] er O(1)." },
  { n: "8", ln: 8, t: "concatenate B[0] … B[n − 1]", m: "Les ut bøttene i rekkefølge. Da er alt sortert." },
  { n: "9", ln: 9, t: "return the resulting list", m: "Ferdig sortert liste." }
];
