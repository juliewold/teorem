import type { DrawnGraph } from "../../korteste-vei/GrafFigur";
import type { EdgeOrder } from "../../korteste-vei/relax";
import { nodeName } from "../../korteste-vei/tekst";

/** Two of the calls change nothing: s → b the second time, and a → c. */
export const RELAX_EXAMPLE = {
  source: "s",
  graph: {
    V: ["s", "a", "b", "c"],
    E: [["s", "a", 4], ["s", "b", 7], ["a", "b", 2], ["b", "c", 3], ["a", "c", 6]],
    pos: { s: [50, 135], a: [175, 55], b: [175, 215], c: [300, 135] },
  } satisfies DrawnGraph as DrawnGraph,
  order: [["s", "a"], ["s", "b"], ["a", "b"], ["s", "b"], ["b", "c"], ["a", "c"]] satisfies EdgeOrder as EdgeOrder,
  /** What to notice, by the number of the call. */
  notes: {
    1: "Første gang en node får et estimat, er ∞ alltid større enn den nye veien.",
    4: "Å sjekke en kant som ikke hjelper, tar tid, men skader ikke. Det er derfor vi kan relaksere alle kantene uten å vite hvilke som er riktige.",
  } as Record<number, string>,
  conclusion: `Hver node har nå sin korteste avstand fra ${nodeName("s")}. [[π:π]]-pilene viser korteste-vei-treet: ${nodeName("s")} → ${nodeName("a")} → ${nodeName("b")} → ${nodeName("c")}, og ${nodeName("c")} nås via ${nodeName("b")}.`,
};
