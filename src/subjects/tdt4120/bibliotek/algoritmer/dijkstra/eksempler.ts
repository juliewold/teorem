import type { DrawnGraph } from "../../korteste-vei/GrafFigur";
import { dOf, dValue, nodeName, wValue } from "../../korteste-vei/tekst";

export type DijkstraExample = {
  title: string;
  graph: DrawnGraph;
  source: string;
  /** Replaces the last explanation, when the example has a point of its own. */
  conclusion?: { heading: string; text: string };
};

/** Non-negative weights (CLRS 22.6). */
export const DIJKSTRA_EXAMPLE: DijkstraExample = {
  title: "Dijkstra på en graf med ikke-negative kanter",
  source: "s",
  graph: {
    V: ["s", "t", "x", "y", "z"],
    E: [["s", "t", 10], ["s", "y", 5], ["t", "x", 1], ["t", "y", 2], ["x", "z", 4], ["y", "t", 3], ["y", "x", 9], ["y", "z", 2], ["z", "s", 7], ["z", "x", 6]],
    pos: { s: [45, 145], t: [165, 52], x: [285, 52], y: [165, 235], z: [285, 235] }, W: 370, H: 290,
  },
};

/** The counterexample from slide 142: a → b (−2) is relaxed after b is finished. The distance to c is 3 − 2 + 1 = 2, but Dijkstra gives 3. */
export const NEGATIVE_EDGE_EXAMPLE: DijkstraExample = {
  title: "Dijkstra med en negativ kant",
  source: "s",
  graph: {
    V: ["s", "a", "b", "c"],
    E: [["s", "a", 3], ["s", "b", 2], ["a", "b", -2], ["b", "c", 1]],
    pos: { s: [50, 135], a: [170, 50], b: [170, 220], c: [290, 135] }, W: 340, H: 270,
  },
  conclusion: {
    heading: `Feil svar: ${dOf("c")} = ${dValue(3)}, men riktig verdi er ${dValue(2)}`,
    text: `${nodeName("b")} ble ferdig med ${dOf("b")} = ${dValue(2)}, og ${nodeName("c")} fikk ${dValue(3)} fra ${nodeName("b")}. Så kom kanten ${nodeName("a")} → ${nodeName("b")} (${wValue(-2)}) og ga ${nodeName("b")} verdien ${dValue(1)}. Men ${nodeName("b")} var allerede i S, og ${nodeName("c")} ble ikke oppdatert på nytt.`,
  },
};
