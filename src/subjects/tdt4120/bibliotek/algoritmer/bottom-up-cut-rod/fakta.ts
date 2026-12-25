import type { AlgorithmFacts } from "../fakta";

export const BOTTOM_UP_CUT_ROD_FACTS = {
  summary: "Deler en stav i biter for å få størst verdi. Tabellen fylles fra venstre.",
  problem: "Gitt $n$ og priser $p[1:n]$, returner størst mulig verdi $r[n]$ for biter med samlet lengde $n$.",
  idea: "Start med $r[0]=0$. For lengde $j$ prøver den indre løkka første bit $i=1,\\ldots,j$ og maksimerer $p[i]+r[j-i]$. Eksempel: når $r[2]=5$, gir første bit 2 ved lengde 4 verdien $5+5=10$.",
  requirements: [
    "Heltallslengder og additive priser uten kuttekostnad.",
  ],
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(n^2)$", why: "Lengde $j$ prøver $j$ kandidater med konstant tid per oppslag. Summen er $n(n+1)/2$." },
  ],
  variables: "$n$ = lengden på stangen",
  correctness: { claim: "En optimal oppdeling med første bit $i$ må ha en optimal rest. Når løkka kommer til $j$, er alle $r[j-i]$ allerede optimale. Etter maksimum er også $r[j]$ optimal." },
  properties: [
    { text: "Bruker $\\Theta(n)$ tabellplass uten rekursjonsstakk. For å hente bitene lagrer den utvidede varianten også en første bit $s[j]$ som oppnår maksimum." },
  ],
} satisfies AlgorithmFacts;
