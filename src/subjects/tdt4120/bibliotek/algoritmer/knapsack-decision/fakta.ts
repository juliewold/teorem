import type { AlgorithmFacts } from "../fakta";

export const KNAPSACK_DECISION_FACTS = {
  summary: "Finnes et valg av hele gjenstander med verdi minst k og vekt høyst W?",
  problem: "Binærkodede heltallsvekter og verdier for gjenstandene, kapasitet $W$ og verdigrense $k$. Svar ja hvis en delmengde har vekt høyst $W$ og verdi minst $k$.",
  idea: "Velg hver gjenstand høyst én gang. En gjenstand med vekt 2 og verdi 5 gir ja ved $W=2,k=5$. Optimeringsvarianten finner størst verdi innenfor kapasiteten.",
  runtimes: [
    { case: "Ingen kjent polynomisk", time: "NP-hardt", why: "" },
    { case: "Tabell (pseudopolynomisk)", time: "$\\Theta(nW)$", why: "ikke polynomisk når $W$ er skrevet i binær" },
  ],
  variables: "$n$ = antall gjenstander, $W$ = kapasiteten",
  correctness: { claim: "Fra SUBSET-SUM: sett både vekten og verdien til hvert tall lik tallet. Sett $W=k=t$. Vekt høyst $t$ og verdi minst $t$ tvinger summen til nøyaktig $t$. Samme utvalg virker begge veier, og tallene kopieres uten å bli større." },
} satisfies AlgorithmFacts;
