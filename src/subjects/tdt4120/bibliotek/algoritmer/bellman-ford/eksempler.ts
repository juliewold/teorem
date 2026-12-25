import type { DrawnGraph } from "../../korteste-vei/GrafFigur";
import type { EdgeOrder } from "../../korteste-vei/relax";
import { nodeName } from "../../korteste-vei/tekst";

export type BellmanFordExample = {
  title: string;
  graph: DrawnGraph;
  source: string;
  /** The order the edges are relaxed in. */
  order: EdgeOrder;
  /** What to notice when a node gets a new estimate in a round. */
  notes?: readonly { round: number; node: string; text: string }[];
};

const path = (...nodes: string[]) => nodes.map(nodeName).join(" → ");

/** CLRS figure 22.4: three negative edges and a cycle between t, x and y, but no negative cycle. The edges are relaxed in the order CLRS uses. */
export const BELLMAN_FORD_EXAMPLE: BellmanFordExample = {
  title: "Bellman-Ford på graf A (tre negative kanter)",
  source: "s",
  graph: {
    V: ["s", "t", "x", "y", "z"],
    E: [["s", "t", 6], ["s", "y", 7], ["t", "x", 5], ["t", "y", 8], ["t", "z", -4], ["x", "t", -2], ["y", "x", -3], ["y", "z", 9], ["z", "x", 7], ["z", "s", 2]],
    pos: { s: [45, 145], t: [165, 52], x: [285, 52], y: [165, 235], z: [285, 235] }, W: 370, H: 290,
  },
  order: [["t", "x"], ["t", "y"], ["t", "z"], ["x", "t"], ["y", "x"], ["y", "z"], ["z", "x"], ["z", "s"], ["s", "t"], ["s", "y"]],
  notes: [
    { round: 2, node: "x", text: `${nodeName("x")} får riktig verdi i runde 2: veien ${path("s", "y", "x")} har to kanter.` },
    { round: 4, node: "z", text: `${nodeName("z")} får sitt riktige estimat i runde 4 med denne kantrekkefølgen: veien ${path("s", "y", "x", "t", "z")} har fire kanter.` },
  ],
};

/** The cycle between a and b has weight −1 and can be reached from s, so the last check finds it. */
export const NEGATIVE_CYCLE_EXAMPLE: BellmanFordExample = {
  title: "Bellman-Ford med en negativ sykel som kan nås fra s",
  source: "s",
  graph: {
    V: ["s", "a", "b"],
    E: [["s", "a", 2], ["a", "b", 3], ["b", "a", -4]],
    pos: { s: [50, 135], a: [175, 60], b: [300, 135] },
  },
  order: [["s", "a"], ["a", "b"], ["b", "a"]],
};
