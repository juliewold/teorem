import type { AlgorithmFacts } from "../fakta";

export const BISECT_FACTS = {
  summary: "Halverer søkeområdet i en sortert tabell til tallet er funnet.",
  problem: "Input er en sortert tabell $A[1 : n]$ og et tall $v$. Output er en indeks $q$ med $A[q] = v$, eller NIL hvis $v$ ikke finnes.",
  idea: "Sammenligner midtelementet med v og fjerner den halvdelen der v ikke kan være. Gjentas til v er funnet, eller området er tomt. Bisect′ gjør det samme med en løkke i stedet for rekursjon.",
  requirements: [
    "Tabellen er sortert.",
  ],
  runtimes: [
    { case: "Beste", time: "$\\Theta(1)$", why: "tallet står midt i tabellen" },
    { case: "Gjennomsnittlig", time: "$\\Theta(\\lg n)$", why: "Med ulike nøkler og en uniformt valgt lagret nøkkel ligger de fleste mulige treff på dybde $\\Theta(\\lg n)$ i søketreet." },
    { case: "Verste", time: "$\\Theta(\\lg n)$", why: "Søkeintervallet halveres i hvert steg. Et treff på dypeste nivå krever logaritmisk mange steg." },
  ],
  variables: "$n$ = antall elementer",
  correctness: { claim: "Hvis $v$ finnes, ligger den i $A[p : r]$. Initialisering: hele tabellen. Vedlikehold: vi fjerner bare en halvdel der $v$ ikke kan være. Terminering: er $p > r$, er området tomt, så $v$ finnes ikke." },
  properties: [
    { text: "Styrke: $\\Theta(\\lg n)$ i verste tilfelle, mye raskere enn lineært søk på store tabeller." },
    { text: "Svakhet: tabellen må være sortert. Hvis ikke, må vi sortere først, og det koster $\\Theta(n\\lg n)$ med Merge-Sort." },
  ],
} satisfies AlgorithmFacts;
