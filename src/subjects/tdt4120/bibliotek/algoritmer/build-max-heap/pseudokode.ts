import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const BUILD_MAX_HEAP_CODE: CodeLine[] = [
  { hdr: true, t: "BUILD-MAX-HEAP(A, n)" },
  { n: "B1", ln: 1, t: "A.size = n", m: "Hele tabellen er med i heapen." },
  { n: "B2", ln: 2, t: "for i = ⌊n/2⌋ downto 1", m: "Gå baklengs fra den siste forelderen til roten. Bladene er allerede heaper." },
  { n: "B3", ln: 3, t: "  MAX-HEAPIFY(A, i)", m: "Gjør delen under i til en heap. Delene under i er allerede heaper." }
];
