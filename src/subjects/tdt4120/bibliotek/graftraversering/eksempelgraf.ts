import { adjacencyOf, type DrawnGraph } from "./graf";

/**
 * The graph in BFS, DFS, the general traversal and the graph representations. A is the start node, and F cannot be reached.
 * DFS from A finds all four kinds of edges: tree (A→B→C→D), back (D→A), forward (A→C) and cross (E→D).
 */
export const EXAMPLE_GRAPH: DrawnGraph = {
  nodes: ["A", "B", "C", "D", "E", "F"],
  edges: [["A", "B"], ["A", "C"], ["A", "E"], ["B", "C"], ["C", "D"], ["D", "A"], ["E", "D"]],
  places: { A: [70, 140], B: [230, 40], C: [400, 140], D: [230, 240], E: [70, 240], F: [400, 240] },
  beside: { A: "left", B: "right", C: "right", D: "below", E: "below", F: "below" },
  width: 490, height: 300,
};
export const EXAMPLE_START = "A";
export const EXAMPLE_ADJACENCY = adjacencyOf(EXAMPLE_GRAPH);
