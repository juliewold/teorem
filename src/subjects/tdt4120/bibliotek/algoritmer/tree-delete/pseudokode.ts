import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

/** CLRS, 4th edition, 12.3. */
export const TREE_DELETE_CODE: CodeLine[] = [
  { hdr: true, t: "TRANSPLANT(T, u, v)" },
  { n: "1", ln: 1, t: "if u.p == NIL" },
  { n: "2", ln: 2, t: "  T.root = v" },
  { n: "3", ln: 3, t: "elseif u == u.p.left" },
  { n: "4", ln: 4, t: "  u.p.left = v" },
  { n: "5", ln: 5, t: "else u.p.right = v" },
  { n: "6", ln: 6, t: "if v ≠ NIL" },
  { n: "7", ln: 7, t: "  v.p = u.p" },
  { hdr: true, t: "TREE-DELETE(T, z)" },
  { n: "1", ln: 1, t: "if z.left == NIL" },
  { n: "2", ln: 2, t: "  TRANSPLANT(T, z, z.right)" },
  { n: "3", ln: 3, t: "elseif z.right == NIL" },
  { n: "4", ln: 4, t: "  TRANSPLANT(T, z, z.left)" },
  { n: "5", ln: 5, t: "else y = TREE-MINIMUM(z.right)" },
  { n: "6", ln: 6, t: "  if y.p ≠ z" },
  { n: "7", ln: 7, t: "    TRANSPLANT(T, y, y.right)" },
  { n: "8", ln: 8, t: "    y.right = z.right" },
  { n: "9", ln: 9, t: "    y.right.p = y" },
  { n: "10", ln: 10, t: "  TRANSPLANT(T, z, y)" },
  { n: "11", ln: 11, t: "  y.left = z.left" },
  { n: "12", ln: 12, t: "  y.left.p = y" }
];
