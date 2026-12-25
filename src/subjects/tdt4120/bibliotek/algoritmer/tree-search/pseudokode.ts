import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const ITERATIVE_TREE_SEARCH_CODE: CodeLine[] = [
  { hdr: true, t: "ITERATIVE-TREE-SEARCH(x, k)" },
  { n: "1", ln: 1, t: "while x ≠ NIL and k ≠ x.key", m: "Så lenge vi ikke er ute av treet og ikke har funnet k." },
  { n: "2", ln: 2, t: "  if k < x.key", m: "Er k mindre enn noden vi står på?" },
  { n: "3", ln: 3, t: "    x = x.left", m: "Ja: alle mindre nøkler er i venstre deltre." },
  { n: "4", ln: 4, t: "  else x = x.right", m: "Nei: søk i høyre deltre." },
  { n: "5", ln: 5, t: "return x", m: "Returner noden med nøkkelen k, eller NIL hvis den ikke finnes." }
];

/** TREE-SEARCH(x, k), from the slides from lecture 5. */
export const RECURSIVE_TREE_SEARCH_CODE: CodeLine[] = [
  { n: "1", t: "if x == NIL or x.key == k" },
  { n: "2", t: "  return x" },
  { n: "3", t: "if k < x.key" },
  { n: "4", t: "  return TREE-SEARCH(x.left, k)" },
  { n: "5", t: "else return TREE-SEARCH(x.right, k)" },
];
