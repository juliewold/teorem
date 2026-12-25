import type { DrawnGraph, Places } from "../../graftraversering/graf";

/** The graph from the slides, with the components {1, 2, 5}, {3, 4}, {6, 7} and {8}. */
export const FOUR_COMPONENTS: DrawnGraph = {
  nodes: ["1", "2", "3", "4", "5", "6", "7", "8"],
  edges: [["1", "2"], ["2", "3"], ["2", "5"], ["2", "6"], ["3", "4"], ["3", "7"], ["4", "3"], ["4", "8"], ["5", "1"], ["5", "6"], ["6", "7"], ["7", "6"], ["7", "8"]],
  places: { "1": [50, 40], "5": [210, 40], "2": [50, 110], "6": [210, 110], "3": [50, 180], "7": [210, 180], "4": [50, 250], "8": [210, 250] },
  width: 380, height: 290,
};
/** The same nodes as a DFS forest, with one tree in each column. */
export const FOREST_PLACES: Places = { "1": [55, 50], "5": [55, 130], "2": [55, 210], "3": [150, 50], "4": [150, 130], "7": [250, 50], "6": [250, 130], "8": [340, 50] };
