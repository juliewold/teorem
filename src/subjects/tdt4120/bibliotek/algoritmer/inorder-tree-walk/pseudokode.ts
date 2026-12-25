import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const INORDER_CODE: CodeLine[] = [
  { hdr: true, t: "INORDER-TREE-WALK(x)" },
  { n: "1", ln: 1, t: "if x ≠ NIL", m: "Er det en node her? Hvis ikke, er det ingenting å skrive ut." },
  { n: "2", ln: 2, t: "  INORDER-TREE-WALK(x.left)", m: "Først alt i venstre deltre, rekursivt." },
  { n: "3", ln: 3, t: "  print x.key", m: "Så noden selv. Alle nøkler i venstre deltre er da skrevet ut." },
  { n: "4", ln: 4, t: "  INORDER-TREE-WALK(x.right)", m: "Til slutt alt i høyre deltre, rekursivt." }
];
