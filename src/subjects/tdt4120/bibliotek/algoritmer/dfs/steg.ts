import { dfsWriter } from "../../graftraversering/dfssteg";
import { EXAMPLE_ADJACENCY, EXAMPLE_GRAPH } from "../../graftraversering/eksempelgraf";

/** DFS on the example graph, which gives two trees. */
export function dfsSteps() {
  const { nodes } = EXAMPLE_GRAPH;
  const writer = dfsWriter({ adjacency: EXAMPLE_ADJACENCY, nodes, lines: { init: ["1", "2", "3", "4"], root: ["5", "6", "7"], skip: ["5", "6"] } });
  writer.initialize();
  writer.search(nodes);
  writer.push({ line: ["5"], heading: "DFS-skogen har to trær", text: "Grønne piler danner treet med rot A. F er en egen rot uten kanter." }, {}, { final: true });
  return writer.steps;
}
