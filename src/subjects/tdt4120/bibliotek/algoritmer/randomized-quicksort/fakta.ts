import type { AlgorithmFacts } from "../fakta";

export const RANDOMIZED_QUICKSORT_FACTS = {
  summary: "Samme som Quicksort, men pivoten velges tilfeldig.",
  problem: "Samme input og output som Quicksort.",
  idea: "Samme som Quicksort, men pivoten velges tilfeldig i hver runde. Med ulike nøkler er alle pivotrangene like sannsynlige.",
  requirements: [
    "Velg pivot uniformt blant elementene i deltabellen.",
  ],
  runtimes: [
    { case: "Forventet", time: "$\\Theta(n \\lg n)$", why: "for en vilkårlig tabell med ulike nøkler og uniformt tilfeldig pivot. To elementer sammenlignes høyst én gang. Med $k$ som avstand mellom rangene er forventet antall sammenligninger $\\sum_{k=1}^{n-1} \\frac{2(n - k)}{k + 1} = \\Theta(n \\lg n)$" },
    { case: "Verste", time: "$\\Theta(n^2)$", why: "Med bare like nøkler blir hver deling skjev uansett pivotvalg. Med ulike nøkler kan pivoten tilfeldigvis bli et ytterpunkt i hvert kall." },
  ],
  variables: "$n$ = antall elementer",
  correctness: { claim: "Samme korrekthet som Quicksort. Den tilfeldige pivoten endrer bare hvilken pivot vi velger, ikke resultatet." },
  properties: [
    { text: "Styrke: forventet $\\Theta(n\\lg n)$ for alle tabeller med ulike nøkler." },
    { text: "Svakhet: verste tilfelle er $\\Theta(n^2)$. Med bare like nøkler blir hver deling skjev uansett pivotvalg." },
  ],
} satisfies AlgorithmFacts;
