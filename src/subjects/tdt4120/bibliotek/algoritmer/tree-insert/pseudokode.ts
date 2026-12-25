import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const TREE_INSERT_CODE: CodeLine[] = [
  { hdr: true, t: "TREE-INSERT(T, z)" },
  { n: "1", ln: 1, t: "x = T.root", m: "x starter i roten og leter etter en ledig plass." },
  { n: "2", ln: 2, t: "y = NIL", m: "y skal bli forelderen til z. Starter uten forelder." },
  { n: "3", ln: 3, t: "while x ≠ NIL", m: "Så lenge vi ikke har funnet en ledig plass ..." },
  { n: "4", ln: 4, t: "  y = x", m: "Husk noden vi står på: den kan bli forelder." },
  { n: "5", ln: 5, t: "  if z.key < x.key", m: "Er z mindre enn x? Da ligger z i venstre deltre." },
  { n: "6", ln: 6, t: "    x = x.left", m: "Ja: gå til venstre." },
  { n: "7", ln: 7, t: "  else x = x.right", m: "Nei: gå til høyre." },
  { n: "8", ln: 8, t: "z.p = y", m: "x er nå NIL. Forelderen til z er y." },
  { n: "9", ln: 9, t: "if y == NIL", m: "Var treet tomt?" },
  { n: "10", ln: 10, t: "  T.root = z", m: "Ja: z blir roten." },
  { n: "11", ln: 11, t: "elseif z.key < y.key", m: "Ellers: er z venstre eller høyre barn av y?" },
  { n: "12", ln: 12, t: "  y.left = z", m: "Venstre barn." },
  { n: "13", ln: 13, t: "else y.right = z", m: "Høyre barn." }
];
