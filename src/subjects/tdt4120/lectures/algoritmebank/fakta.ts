import type { AlgorithmFacts } from "../../bibliotek/algoritmer/fakta";
import { ALGORITHMS } from "../../bibliotek/algoritmer/register";
import { HV } from "./hvordan";
import { KT, VARIABLER } from "./kjoretid";

type Explanation = { p?: string; h?: string; k?: string; s?: string[]; f?: string[] };
const explanations: Record<string, Explanation> = HV;

/** The facts about an entry. The tables in this folder only hold the algorithms that have not moved to the library yet. */
export function factsOf({ n, d = "" }: { n: string; d?: string }): AlgorithmFacts {
  const moved = ALGORITHMS[n];
  if (moved) return moved.facts;
  const { p, h, k, s, f } = explanations[n] ?? {};
  return {
    summary: d, problem: p, idea: h, requirements: f, variables: VARIABLER[n],
    runtimes: (KT[n] ?? []).map(([name, time, why]) => ({ case: name, time, why })),
    correctness: k ? { claim: k } : undefined,
    properties: s?.map(text => ({ text })),
  };
}
