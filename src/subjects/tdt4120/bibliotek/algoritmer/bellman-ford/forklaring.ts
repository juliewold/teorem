import type { PathExplanation } from "../../korteste-vei/Avspiller";
import type { PathVariable } from "../../korteste-vei/Paneler";
import { distanceList, dOf, dValue, explainRelax, nodeName, relaxComparison, relaxVariables, showNumber } from "../../korteste-vei/tekst";
import type { BellmanFordExample } from "./eksempler";
import type { BellmanFordStep } from "./kjoring";

/** The part of the run a step belongs to. */
export function phaseOf({ action, round }: BellmanFordStep, { graph }: BellmanFordExample) {
  if (action === "initialize") return "Initialisering";
  return round ? `Runde ${round} av ${graph.V.length - 1}` : "Kontrollrunde";
}

export function variablesOf({ action, round, relaxed }: BellmanFordStep, { source }: BellmanFordExample): PathVariable[] | null {
  if (!relaxed) return action === "initialize" ? [[`${source}.d`, 0]] : null;
  if (round) return [["i", round], ...relaxVariables(relaxed)];
  const { u, v, w, du, dv } = relaxed;
  const estimates: PathVariable[] = [[`${u}.d`, showNumber(du)], [`${v}.d`, showNumber(dv)]];
  return action === "check" ? [...estimates, [`w(${u},${v})`, showNumber(w)]] : estimates;
}

export function explainStep({ action, round, relaxed, d }: BellmanFordStep, { source, notes }: BellmanFordExample): PathExplanation {
  const from = nodeName(source);
  switch (action) {
    case "initialize": return {
      heading: "Initialize-Single-Source",
      text: `${dOf(source)} = ${dValue(0)}, og alle andre har ${dValue(Infinity)}. Ingen node har forelder ennå.`,
    };
    case "relax": return {
      heading: relaxComparison(relaxed!),
      text: explainRelax(relaxed!, source),
      note: relaxed!.updated ? notes?.find(note => note.round === round && note.node === relaxed!.v)?.text : undefined,
    };
    case "check": return {
      heading: "Kontroll: " + relaxComparison(relaxed!),
      text: relaxed!.updated
        ? "Ja. Kanten kan fortsatt forbedres. Kontrollrunden endrer ingen verdier, men funnet viser at det finnes en nåbar negativ sykel."
        : "Nei. Kanten kan ikke forbedres, så vi sjekker neste kant.",
    };
    case "return-false": return {
      heading: "return false",
      text: `Kanten (${nodeName(relaxed!.u)}, ${nodeName(relaxed!.v)}) kan fortsatt forbedres. Da finnes en negativ sykel som kan nås fra ${from}.`,
    };
    case "return-true": return {
      heading: "return true",
      text: `Ingen kant kan forbedres, så alle [[d:d]] er korteste avstander fra ${from}: ${distanceList(d, source)}. Det finnes ingen negativ sykel som kan nås fra ${from}.`,
    };
  }
}
