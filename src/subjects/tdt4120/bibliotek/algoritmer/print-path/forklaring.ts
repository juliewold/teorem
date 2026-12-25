import type { PathExplanation } from "../../korteste-vei/Avspiller";
import { edgesInOrder, type Estimates, type WeightedGraph } from "../../korteste-vei/relax";
import { dOf, dValue, nodeName, showNumber } from "../../korteste-vei/tekst";
import type { PrintPathStep } from "./kjoring";

export function explainStep({ action, v, output }: PrintPathStep, { d, pi }: Estimates, graph: WeightedGraph, source: string): PathExplanation {
  const from = nodeName(source);
  switch (action) {
    case "print-source": return { heading: `v == ${source}`, text: `Stien begynner i ${from}. Vi skriver ut ${from}.` };
    case "missing": return { heading: "v.π == NIL", text: `Ingen sti fra ${from} til ${nodeName(v)}.` };
    case "call": return { heading: `Kall: PRINT-PATH(${source}, ${pi[v]})`, text: `Vi går til forelderen ${nodeName(pi[v]!)} først, fordi stien skrives fra ${from}.` };
    case "print": return { heading: `print ${v}`, text: `Stien så langt er skrevet ut. Neste node er ${nodeName(v)}.` };
    case "done": {
      const weights = edgesInOrder(graph, output.slice(1).map((node, i) => [output[i], node])).map(([, , w]) => showNumber(w));
      return { heading: "Stien er ferdig", text: `Stien er ${output.map(nodeName).join(" → ")}. Vekten er ${weights.join(" + ")} = ${dValue(d[v])}, som er ${dOf(v)}.` };
    }
  }
}
