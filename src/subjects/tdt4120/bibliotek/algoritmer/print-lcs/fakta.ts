import type { AlgorithmFacts } from "../fakta";

export const PRINT_LCS_FACTS = {
  summary: "Henter ut selve den lengste felles delsekvensen fra pilene b, startende nederst til høyre.",
  problem: "Gitt $X$, en ferdig piltabell $b$ og prefikslengdene $i,j$, skriv ut én LCS for prefiksene i opprinnelig rekkefølge.",
  idea: "Start ved $b[m,n]$ for hele problemet. Opp eller venstre forkorter ett prefiks. Diagonal forkorter begge og skriver tegnet etter det rekursive kallet. Stopp ved rad eller kolonne 0.",
  requirements: [
    "Pilene må være beregnet for de samme sekvensene, med et optimalt valg i hver celle.",
  ],
  runtimes: [
    { case: "Alle tilfeller", time: "$O(m + n)$", why: "hvert kall går ett steg mot øverst til venstre" },
  ],
  variables: "$m$, $n$ = lengdene på de to sekvensene",
  correctness: { claim: "Opp og venstre bevarer den optimale lengden. Diagonal lagrer et felles slutt-tegn, og utskrift etter rekursjonen setter det etter de tidligere tegnene." },
  properties: [
    { text: "Henter én optimal sekvens fra tabellen uten å fylle den på nytt. Ulike valg ved lik verdi kan gi ulike optimale sekvenser." },
  ],
} satisfies AlgorithmFacts;
