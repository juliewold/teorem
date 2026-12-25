import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";

export const SAME_COMPONENT_CODE: CodeLine[] = [
  { hdr: true, t: "Same-Component(u, v)" },
  { n: "S1", ln: 1, t: "if Find-Set(u) == Find-Set(v)" },
  { n: "S2", ln: 2, t: "  return true" },
  { n: "S3", ln: 3, t: "else return false" }
];

export const DISJOINT_SETS_CODE: CodeLine[] = [
  { hdr: true, t: "Make-Set(x)" },
  { n: "MS1", ln: 1, t: "x.p = x" },
  { n: "MS2", ln: 2, t: "x.rank = 0" },
  { hdr: true, t: "Union(x, y)" },
  { n: "U1", ln: 1, t: "Link(Find-Set(x), Find-Set(y))" },
  { hdr: true, t: "Link(x, y)" },
  { n: "L1", ln: 1, t: "if x.rank > y.rank" },
  { n: "L2", ln: 2, t: "  y.p = x" },
  { n: "L3", ln: 3, t: "else x.p = y" },
  { n: "L4", ln: 4, t: "  if x.rank == y.rank" },
  { n: "L5", ln: 5, t: "    y.rank = y.rank + 1" },
  { hdr: true, t: "Find-Set(x)" },
  { n: "F1", ln: 1, t: "if x ≠ x.p" },
  { n: "F2", ln: 2, t: "  x.p = Find-Set(x.p)" },
  { n: "F3", ln: 3, t: "return x.p" },
  ...SAME_COMPONENT_CODE
];
