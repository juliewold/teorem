import type { NumberedExample } from "../../korteste-vei-alle-par/markering";
import type { WeightedEdge } from "../../korteste-vei-alle-par/matriser";

/** The graph on pages 407 and 433 in the slides from lecture 11. It has two negative edges and no negative cycle. No edges cross in the drawing. */
export const FLOYD_EXAMPLE = {
  n: 5,
  edges: [[1, 2, 3], [1, 3, 8], [1, 5, -4], [2, 4, 1], [2, 5, 7], [3, 2, 4], [4, 1, 2], [4, 3, -5], [5, 4, 6]] as readonly WeightedEdge[],
  layout: { 1: [90, 130], 2: [280, 130], 3: [280, 60], 4: [470, 130], 5: [250, 215] },
  curved: { "4-1": 210 },
  labels: {
    "1-2": { side: 1 }, "1-3": { side: -1 }, "1-5": { side: 1 }, "2-4": { side: -1 }, "2-5": { side: -1 },
    "3-2": { side: -1 }, "4-1": { dx: 0, dy: -12 }, "4-3": { side: 1 }, "5-4": { side: 1 },
  },
} satisfies NumberedExample;
/** The shortest path from 1 to 2 uses all the other nodes. */
export const FLOYD_PAIR = { i: 1, j: 2 };
