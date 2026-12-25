import type { AlgorithmFacts } from "../fakta";

export const PRINT_CUT_ROD_FACTS = {
  summary: "Følger s fra n til 0, og finner den første biten i hvert steg.",
  problem: "Gitt priser og lengde $n$, skriv ut én optimal oppdeling. Utskriftsløkken bruker $s$ fra Extended-Bottom-Up-Cut-Rod.",
  idea: "I den utvidede varianten lagres $i$ i $s[j]$ når $p[i]+r[j-i]$ forbedrer maksimum. Start på $j=n$, skriv $s[j]$ og gå til $j-s[j]$. I eksemplet er stien $4\\to2\\to0$, altså bitene 2 og 2.",
  requirements: [
    "Tabellen $s$ må være beregnet for de samme prisene. Ved lik verdi holder det å lagre ett optimalt valg.",
  ],
  runtimes: [
    { case: "Hele prosedyren", time: "$\\Theta(n^2)$", why: "Beregningen av verdier og valg prøver $n(n+1)/2$ første biter." },
    { case: "Bare utskrift, verste", time: "$\\Theta(n)$", why: "Én iterasjon per bit. Øvre grense nås hvis alle bitene har lengde 1." },
  ],
  variables: "$n$ = lengden på stangen",
  correctness: { claim: "$s[j]$ velger en bit som oppnår $r[j]=p[s[j]]+r[j-s[j]]$. Hvert steg bevarer optimal verdi for resten, og lengden går ned til 0." },
  properties: [
    { text: "Den ferdige beslutningstabellen lar oss hente ut bitene uten å prøve alle kuttene på nytt." },
  ],
} satisfies AlgorithmFacts;
