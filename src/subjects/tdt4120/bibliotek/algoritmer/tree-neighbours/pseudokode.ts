import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const TREE_MINIMUM_CODE: CodeLine[] = [
  { hdr: true, t: "TREE-MINIMUM(x)" },
  { n: "1", ln: 1, t: "while x.left ≠ NIL", m: "Så lenge det finnes et venstre barn, er minste nøkkel lenger til venstre." },
  { n: "2", ln: 2, t: "  x = x.left", m: "Gå til venstre barn." },
  { n: "3", ln: 3, t: "return x", m: "Ingen venstre barn: x har minste nøkkel i deltreet." }
];
export const TREE_SUCCESSOR_CODE: CodeLine[] = [
  { hdr: true, t: "TREE-SUCCESSOR(x)" },
  { n: "1", ln: 1, t: "if x.right ≠ NIL", m: "Har noden et høyre deltre?" },
  { n: "2", ln: 2, t: "  return TREE-MINIMUM(x.right)", m: "Da er etterfølgeren minste nøkkel i det deltreet." },
  { n: "3", ln: 3, t: "y = x.p", m: "Ellers: gå opp til forelderen." },
  { n: "4", ln: 4, t: "while y ≠ NIL and x == y.right", m: "Så lenge vi kommer fra et høyre barn, er forelderen ennå for liten." },
  { n: "5", ln: 5, t: "  x = y", m: "Gå ett steg opp." },
  { n: "6", ln: 6, t: "  y = y.p", m: "Forelderen til forelderen." },
  { n: "7", ln: 7, t: "return y", m: "Første forelder vi kommer fra et venstre barn til, eller NIL." }
];

/** The procedures in the algorithm bank and on the flashcards. TREE-SUCCESSOR has an else line here, so its line numbers are not the ones in the simulation. */
export const TREE_NEIGHBOURS_CODE: CodeLine[] = [
  { hdr: true, t: "TREE-MINIMUM(x)" },
  { n: "1", ln: 1, t: "while x.left ≠ NIL" },
  { n: "2", ln: 2, t: "  x = x.left" },
  { n: "3", ln: 3, t: "return x" },
  { hdr: true, t: "TREE-SUCCESSOR(x)" },
  { n: "1", ln: 1, t: "if x.right ≠ NIL" },
  { n: "2", ln: 2, t: "  return TREE-MINIMUM(x.right)" },
  { n: "3", ln: 3, t: "else" },
  { n: "4", ln: 4, t: "  y = x.p" },
  { n: "5", ln: 5, t: "  while y ≠ NIL and x == y.right" },
  { n: "6", ln: 6, t: "    x = y" },
  { n: "7", ln: 7, t: "    y = y.p" },
  { n: "8", ln: 8, t: "return y" },
  { hdr: true, t: "TREE-MAXIMUM(x)" },
  { n: "1", ln: 1, t: "while x.right ≠ NIL" },
  { n: "2", ln: 2, t: "  x = x.right" },
  { n: "3", ln: 3, t: "return x" }
];
