import type { DrawnGraph } from "../../korteste-vei/GrafFigur";

/** Slide 170, with letters for the numbers. c → d and d → e are negative, and a cannot be reached from s. */
export const DAG_EXAMPLE: { graph: DrawnGraph; source: string } = {
  source: "s",
  graph: {
    V: ["a", "s", "b", "c", "d", "e"],
    E: [["a", "s", 5], ["a", "b", 3], ["s", "b", 2], ["s", "c", 6], ["b", "c", 7], ["b", "d", 4], ["b", "e", 2], ["c", "d", -1], ["c", "e", 1], ["d", "e", -2]],
    pos: { a: [40, 150], s: [120, 60], b: [120, 240], c: [210, 60], d: [210, 240], e: [290, 150] },
    W: 340, H: 300,
  },
};
