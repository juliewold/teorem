import type { AlgorithmFacts } from "../fakta";

export const DIJKSTRA_FACTS = {
  summary: "Korteste vei fra én node når alle kanter har ikke-negative vekter. Tar ut noden med lavest d fra Q, og relakserer kantene fra den.",
  problem: "Gitt en vektet graf, en kilde $s$ og ikke-negative kantvekter, finn avstandene fra $s$ og forgjengerne i et korteste-vei-tre.",
  idea: "Initialiser avstandene. Ta ut minste $d$ fra køen, og kjør Relax på alle utkanter. Hvis en nøkkel synker, oppdater køen. Gjenta til køen er tom.",
  runtimes: [
    { case: "Binær haug", time: "$O((V+E)\\lg V)$", why: "Med nabolister og alle noder i køen: $V$ uttak og høyst $E$ reduksjoner i $O(\\lg V)$ hver. Hvis alle noder nås, forenkles grensen til $O(E\\lg V)$." },
    { case: "Fibonacci-haug", time: "$O(E+V\\lg V)$", why: "$V$ uttak i amortisert $O(\\lg V)$ og høyst $E$ reduksjoner i amortisert $O(1)$." },
    { case: "Lineært valg", time: "$O(V^2)$", why: "Køen er en vanlig tabell: hvert av $V$ uttak søker gjennom den, og de $E$ kantene undersøkes én gang. $O(V^2+E)=O(V^2)$." },
  ] as const,
  variables: "$V$ = antall noder, $E$ = antall kanter",
  correctness: {
    claim: "Invarianten er at hver node $v$ i $S$ har $v.d = \\delta(s, v)$.",
    steps: [
      { text: "Start: $S = \\emptyset$, og invarianten holder." },
      { text: "Anta at $u$ er den første noden som legges i $S$ med $u.d > \\delta(s, u)$." },
      { text: "Ta en korteste vei fra $s$ til $u$. Den forlater $S$ i en kant $(x, y)$. Da er $x.d = \\delta(s, x)$, og etter RELAX er $y.d = \\delta(s, y)$." },
      { text: "Kantene er ikke-negative, så $\\delta(s, y) \\le \\delta(s, u)$. Altså er $y.d \\le \\delta(s, u) < u.d$." },
      { text: "Men $y$ er i $Q$ og har mindre $d$ enn $u$. Det strider mot at Extract-Min tok $u$." },
    ],
  },
  properties: [
    { text: "Negative kanter bryter argumentet. Med $s\\to b$ på 2, $s\\to a$ på 3, $a\\to b$ på −2 og $b\\to c$ på 1 blir $b$ behandlet for tidlig. $c$ får 3, men riktig avstand er 2. En DAG kan bruke topologisk rekkefølge i stedet for kø." },
  ],
} satisfies AlgorithmFacts;
