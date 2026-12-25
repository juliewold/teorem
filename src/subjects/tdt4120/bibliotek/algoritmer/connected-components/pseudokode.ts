import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";
import { SAME_COMPONENT_CODE } from "../disjoint-sets/pseudokode";

export const CONNECTED_COMPONENTS_CODE: CodeLine[] = [
  { hdr: true, t: "Connected-Components(G)" },
  { n: "CC1", ln: 1, t: "for each vertex v ∈ G.V" },
  { n: "CC2", ln: 2, t: "  Make-Set(v)" },
  { n: "CC3", ln: 3, t: "for each edge (u, v) ∈ G.E" },
  { n: "CC4", ln: 4, t: "  if Find-Set(u) ≠ Find-Set(v)" },
  { n: "CC5", ln: 5, t: "    Union(u, v)" },
  ...SAME_COMPONENT_CODE
];
