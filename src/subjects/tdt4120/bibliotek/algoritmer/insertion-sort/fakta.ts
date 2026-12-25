import type { AlgorithmFacts } from "../fakta";

export const INSERTION_SORT_FACTS = {
  summary: "Sorterer en tabell ved å sette inn ett og ett tall på riktig plass.",
  problem: "Input er en tabell $A[1 : n]$ med $n$ elementer som kan sammenlignes med $\\le$. Output er de samme elementene i sortert rekkefølge.",
  idea: "Tar ett element av gangen og setter det inn på riktig plass i den sorterte delen til venstre. Større elementer flyttes ett hakk til høyre for å gi plass.",
  requirements: ["Ingen tilleggskrav. Tallene må bare kunne sammenlignes med $>$."],
  runtimes: [
    { case: "Beste", time: "$\\Theta(n)$", why: "allerede sortert: hvert kort gir én while-test, som er usann med én gang, og ingen flytt" },
    { case: "Gjennomsnittlig", time: "$\\Theta(n^2)$", why: "uniform permutasjon av ulike nøkler: halvparten av parene står i feil rekkefølge, så i snitt $\\frac{n(n-1)}{4}$ flytt" },
    { case: "Verste", time: "$\\Theta(n^2)$", why: "omvendt sortert: kort nr. $i$ flyttes forbi $i - 1$ kort, og $1 + 2 + \\cdots + (n - 1) = \\frac{n(n-1)}{2}$ flytt" },
  ],
  variables: "$n$ = antall elementer",
  correctness: {
    claim: "Løkkeinvarianten er at $A[1 : i - 1]$ er sortert før hver runde.",
    steps: [
      { label: "Initialisering", text: "før første runde er $A[1 : 1]$ sortert. Ett element er alltid sortert." },
      { label: "Vedlikehold", text: "hvis $A[1 : i-1]$ er sortert før runden, er $A[1 : i]$ sortert etter at key er satt inn." },
      { label: "Terminering", text: "løkken stopper med $i = n + 1$. Da gir invarianten at hele tabellen er sortert." },
    ],
  },
  properties: [
    { label: "Plass", text: "sorterer på plass (in-place). Bare $O(1)$ ekstra plass, for $i$, $j$ og $key$." },
    { label: "Stabil", text: "ja. Linje 4 bruker strengt $>$, så like tall beholder rekkefølgen." },
    { label: "Styrke", text: "god på små tabeller. Den er effektiv for et lite antall elementer, og $\\Theta(n)$ i beste tilfelle." },
    { label: "Svakhet", text: "$\\Theta(n^2)$ i verste og gjennomsnittlig tilfelle. For store $n$ er Merge-Sort raskere, med $\\Theta(n \\lg n)$." },
  ],
} satisfies AlgorithmFacts;
