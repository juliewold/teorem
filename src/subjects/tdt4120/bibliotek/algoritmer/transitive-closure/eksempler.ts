import type { NumberedExample } from "../../korteste-vei-alle-par/markering";
import type { Edge } from "../../korteste-vei-alle-par/matriser";

/** The graph on page 65 in the slides from lecture 11. */
export const TRANSITIVE_EXAMPLE = {
  n: 5,
  edges: [[1, 2], [1, 4], [2, 5], [3, 2], [3, 5], [4, 1], [4, 5]] as readonly Edge[],
  layout: { 1: [90, 130], 2: [200, 96], 3: [360, 96], 4: [470, 130], 5: [280, 205] },
  curved: { "4-1": 240, "1-4": 240 },
} satisfies NumberedExample;
