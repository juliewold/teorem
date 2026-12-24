import type { AlgorithmFacts } from "../../bibliotek/algoritmer/fakta";
import { DIJKSTRA_FACTS } from "../../bibliotek/algoritmer/dijkstra/fakta";
import { INSERTION_SORT_FACTS } from "../../bibliotek/algoritmer/insertion-sort/fakta";
import { HV } from "./hvordan";
import { KT, VARIABLER } from "./kjoretid";

/** The algorithms that have moved to the subject library, by their name in the bank. */
export const FROM_LIBRARY: Record<string, AlgorithmFacts> = {
  "Insertion-Sort": INSERTION_SORT_FACTS,
  "Dijkstra": DIJKSTRA_FACTS,
};

type Explanation = { p?: string; h?: string; k?: string; s?: string[]; f?: string[] };
const explanations: Record<string, Explanation> = HV;

/** The facts about an entry. The tables in this folder only hold the algorithms that have not moved yet. */
export function factsOf({ n, d = "" }: { n: string; d?: string }): AlgorithmFacts {
  if (FROM_LIBRARY[n]) return FROM_LIBRARY[n];
  const { p, h, k, s, f } = explanations[n] ?? {};
  return {
    summary: d, problem: p, idea: h, requirements: f, variables: VARIABLER[n],
    runtimes: (KT[n] ?? []).map(([name, time, why]) => ({ case: name, time, why })),
    correctness: k ? { claim: k } : undefined,
    properties: s?.map(text => ({ text })),
  };
}
