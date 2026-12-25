import type { AlgorithmFacts } from "../fakta";

export const LIST_DELETE_FACTS = {
  summary: "Søk etter nøkkelen, og sletting av noden vi har en peker til.",
  idea: "Søket går node for node til nøkkelen er funnet. Sletting av x krever at vi endrer pekeren i forrige node, og det er billig bare i dobbel-lenket liste.",
  runtimes: [
    { case: "LIST-SEARCH, verste", time: "$\\Theta(n)$", why: "Et treff bakerst eller et mislykket søk krever at alle $n$ noder sjekkes." },
    { case: "LIST-DELETE, dobbel", time: "$\\Theta(1)$", why: "har pekeren $x$ og $x.prev$" },
    { case: "LIST-DELETE, enkel, verste", time: "$\\Theta(n)$", why: "Må finne forgjengeren fra listens start hvis bare noden som skal slettes er gitt." },
  ],
  variables: "$n$ = antall noder i listen",
} satisfies AlgorithmFacts;
