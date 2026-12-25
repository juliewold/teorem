import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const HUFFMAN_CODE: readonly CodeLine[] = [
  { hdr: true, t: "Huffman(C)" },
  { n: "1", ln: 1, t: "n = |C|", m: "Antall tegn." },
  { n: "2", ln: 2, t: "Q = C", m: "Q er en prioritetskø, basert på frekvens: sjeldne tegn først." },
  { n: "3", ln: 3, t: "for i = 1 to n − 1", m: "Vi har n løvnoder og trenger n − 1 interne noder." },
  { n: "4", ln: 4, t: "  allocate a new node z", m: "z er den nye roten for de to trærne." },
  { n: "5", ln: 5, t: "  x = Extract-Min(Q)", m: "x er det minste treet, og blir venstre barn." },
  { n: "6", ln: 6, t: "  y = Extract-Min(Q)", m: "y er det nest minste treet, og blir høyre barn." },
  { n: "7", ln: 7, t: "  z.left, z.right = x, y", m: "Slå sammen de to minste under en felles foreldrenode." },
  { n: "8", ln: 8, t: "  z.freq = x.freq + y.freq", m: "Vi later som om deltreet er ett tegn med summen av frekvensene." },
  { n: "9", ln: 9, t: "  Insert(Q, z)", m: "Sett dette «tegnet» tilbake i køen." },
  { n: "10", ln: 10, t: "return Extract-Min(Q)", m: "Til slutt har vi bare én node i Q: roten i treet." },
];
