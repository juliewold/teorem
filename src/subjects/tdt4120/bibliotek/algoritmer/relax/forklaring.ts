import type { PathExplanation } from "../../korteste-vei/Avspiller";
import { dOf, dValue, nodeName, piOf, relaxComparison } from "../../korteste-vei/tekst";
import { RELAX_EXAMPLE } from "./eksempler";
import type { RelaxStep } from "./kjoring";

/** `call` is the number of the call to Relax, and `last` is true for the last one. */
export function explainStep({ d, relaxed }: RelaxStep, call: number, last: boolean): PathExplanation {
  const { source, notes, conclusion } = RELAX_EXAMPLE;
  if (!relaxed) return {
    heading: `Start: ${dOf(source)} = ${dValue(0)}, alle andre ${dValue(Infinity)}`,
    text: "Ingen node har forelder ennå, så alle [[π:π]] er tomme. Nå relakseres kantene i rekkefølge.",
    note: "∞ betyr at vi ikke har funnet noen vei til noden ennå. Da er enhver vei kortere.",
  };
  if (last) return {
    heading: `Endelige avstander: ${Object.keys(d).filter(node => node !== source).map(node => `${dOf(node)} = ${dValue(d[node])}`).join(", ")}`,
    text: conclusion,
  };
  const { u, v, dv, sum, updated } = relaxed;
  return {
    heading: relaxComparison(relaxed),
    text: updated
      ? `Ja: den nye veien til ${nodeName(v)} er kortere. ${dOf(v)} blir ${dValue(sum)}, og ${piOf(v)} blir ${nodeName(u)}.`
      : `Nei: ${nodeName(v)} har allerede en vei på ${dValue(dv)}, og ${dValue(sum)} er ikke kortere. Ingenting endres.`,
    note: notes[call],
  };
}
