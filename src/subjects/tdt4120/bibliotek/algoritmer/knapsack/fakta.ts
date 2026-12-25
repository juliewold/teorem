import type { AlgorithmFacts } from "../fakta";

export const KNAPSACK_FACTS = {
  summary: "Velger gjenstander med størst verdi innenfor en kapasitet, uten å dele gjenstander.",
  problem: "Gitt $n$ gjenstander med positive heltallsvekter og verdier, og positiv heltallskapasitet $W$, finn maksimal verdi for en delmengde med totalvekt høyst $W$. Knapsack′ returnerer verdien $K[n,W]$.",
  idea: "$K[i,j]$ er beste verdi med de $i$ første og kapasitet $j$. Rad 0 er null. Uten gjenstand $i$ bruker du $K[i-1,j]$. Hvis den får plass, prøv også $v_i+K[i-1,j-w_i]$. Fyll radvis og behold maksimum.",
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(nW)$", why: "For positive $n,W$ dominerer de $n(W+1)$ cellene med to eller færre oppslag per celle. Analysen teller tabelloperasjoner med konstant kostnad." },
  ],
  variables: "$n$ = antall gjenstander, $W$ = kapasiteten",
  correctness: { claim: "Enhver løsning tar med gjenstand $i$ eller utelater den. I begge tilfeller må resten være optimal for gjenværende kapasitet. Begge oppslag bruker forrige rad, så en gjenstand kan bare brukes én gang." },
  properties: [
    { text: "I eksemplet gir $K[2,5]=\\max(3,4+3)=7$; gjenstandene 1 og 2 får plass sammen." },
    { text: "Bruker $\\Theta(nW)$ tabellplass for å gjøre alle delinstanser tilgjengelige. Tiden er pseudopolynomisk fordi $W$ kan være eksponentiell i sin bitlengde." },
  ],
} satisfies AlgorithmFacts;
