import type { AlgorithmFacts } from "../fakta";

export const SUBSET_SUM_FACTS = {
  summary: "Avgjør om noen delmengde av tallene har en gitt sum.",
  problem: "En liste med ikke-negative heltall og et mål $t$. Svar ja hvis et utvalg av posisjoner, hver brukt høyst én gang, summerer til $t$.",
  idea: "Fra $2,4,7$ får vi målet 6 ved å velge 2 og 4. Sjekk gyldige, ulike posisjoner og summer med heltallsaritmetikk.",
  runtimes: [
    { case: "Ingen kjent polynomisk", time: "NP-komplett", why: "" },
    { case: "Tabell (pseudopolynomisk)", time: "$\\Theta(nt)$", why: "Lysark (forelesning 14): reduksjonen til binær ryggsekk, med vekt lik verdi, gir en pseudopolynomisk løsning. Én rad per tall og én kolonne per sum til $t$." },
  ],
  variables: "$n$ = antall tall, $t$ = summen vi leter etter",
  correctness: { claim: "Fra 3-CNF-SAT: bruk to tall per variabel, med et felles variabelsiffer og leddsifre for de sanne literalene. Målet krever én verdi per variabel og 4 per ledd. Slakktall 1 og 2 lar en tilfredsstillende tilordning fylle opp målet, men kan ikke fylle 4 alene. Uten mente virker argumentet begge veier. Tallene har polynomisk mange sifre." },
} satisfies AlgorithmFacts;
