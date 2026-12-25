import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** From the slides from lecture 4. */
export const COUNTING_SORT_CODE: CodeLine[] = [
  { hdr: true, t: "COUNTING-SORT(A, n, k)" },
  { n: "1", ln: 1, t: "new: B[1 : n], C[0 : k]", m: "Ny tabell B for resultatet, og ny teller-tabell C med én plass for hver verdi 0…k." },
  { n: "2", ln: 2, t: "for i = 0 to k", m: "Gå gjennom alle mulige verdier." },
  { n: "3", ln: 3, t: "  C[i] = 0", m: "Ingen elementer er talt ennå." },
  { n: "4", ln: 4, t: "for j = 1 to n", m: "Gå gjennom alle elementene i A." },
  { n: "5", ln: 5, t: "  C[A[j]] = C[A[j]] + 1", m: "Tell ett til for verdien A[j]." },
  { n: "6", ln: 6, t: "for i = 1 to k", m: "Gjør tellerne om til akkumulerte summer." },
  { n: "7", ln: 7, t: "  C[i] = C[i] + C[i − 1]", m: "C[i] blir antall elementer ≤ i. Det er siste plass for verdi i i B." },
  { n: "8", ln: 8, t: "for j = n downto 1", m: "Gå baklengs gjennom A. Det gjør algoritmen stabil." },
  { n: "9", ln: 9, t: "  B[C[A[j]]] = A[j]", m: "Legg A[j] på den siste ledige plassen for verdien sin." },
  { n: "10", ln: 10, t: "  C[A[j]] = C[A[j]] − 1", m: "Neste element med samme verdi havner én plass lenger til venstre." },
  { n: "11", ln: 11, t: "return B", m: "B er den sorterte tabellen." }
];
