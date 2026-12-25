import type { Network } from "./flyt";
import type { Layout } from "./tegning";

/** A network with the places its nodes are drawn. */
export type DrawnNetwork = Network & { layout: Layout };

/** Nettverk A in the lecture. The maximum flow is 4. Ford-Fulkerson and Edmonds-Karp use the same network, so the number of rounds can be compared. */
export const NETWORK_A: DrawnNetwork = {
  nodes: ["s", "a", "b", "t"],
  edges: [["s", "a", 2], ["s", "b", 2], ["a", "b", 1], ["a", "t", 2], ["b", "t", 2]],
  layout: { s: [36, 110], a: [150, 44], b: [150, 176], t: [304, 110] },
};

/** Nettverk B in the lecture: CLRS figure 24.1. The maximum flow is 23, and the minimum cut has S = {s, v1, v2, v4}. No edges cross in the drawing. */
export const NETWORK_B: DrawnNetwork = {
  nodes: ["s", "v1", "v2", "v3", "v4", "t"],
  edges: [["s", "v1", 16], ["s", "v2", 13], ["v1", "v3", 12], ["v2", "v1", 4], ["v2", "v4", 14], ["v3", "v2", 9], ["v3", "t", 20], ["v4", "v3", 7], ["v4", "t", 4]],
  layout: { s: [30, 110], v1: [120, 40], v2: [120, 180], v3: [230, 40], v4: [230, 180], t: [318, 110] },
};
