import type { Layout } from "../../maksimal-flyt/tegning";
import type { BipartiteGraph } from "./reduksjon";

/** The third pair needs a path with backward edges. No edges cross in the drawings. */
export const MATCHING_EXAMPLE: { graph: BipartiteGraph; layout: Layout; flowLayout: Layout } = {
  graph: {
    L: ["L1", "L2", "L3"],
    R: ["R1", "R2", "R3"],
    edges: [["L1", "R1"], ["L1", "R2"], ["L2", "R1"], ["L3", "R2"], ["L3", "R3"]],
  },
  layout: { L2: [60, 40], L1: [60, 110], L3: [60, 180], R1: [240, 40], R2: [240, 110], R3: [240, 180] },
  /** With s to the left and t to the right. */
  flowLayout: { s: [28, 110], L2: [110, 40], L1: [110, 110], L3: [110, 180], R1: [210, 40], R2: [210, 110], R3: [210, 180], t: [300, 110] },
};
