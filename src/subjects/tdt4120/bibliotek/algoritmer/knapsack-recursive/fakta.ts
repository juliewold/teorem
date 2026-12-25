import type { AlgorithmFacts } from "../fakta";

export const RECURSIVE_KNAPSACK_FACTS = {
  summary: "Prøver med og uten den siste gjenstanden.",
  problem: "Gitt positive heltallsvekter og verdier og kapasitet $W$, returner maksimal verdi for de $i$ første gjenstandene innenfor kapasiteten.",
  idea: "Uten gjenstander er verdien 0. Prøv å utelate den siste. Hvis den får plass, prøv også å ta den med, trekk vekten fra kapasiteten og legg verdien til svaret for resten.",
  runtimes: [
    { case: "Verste", time: "$\\Theta(2^n)$", why: "Pseudokoden her, uten memoisering. Hvis alle får plass, gir hvert valg to kall helt ned til tomt utvalg." },
    { case: "Med memoisering", time: "$O(nW)$", why: "En annen variant enn pseudokoden: hvert par $(i,j)$ løses høyst én gang. Pensumheftet (appendiks E) skriver $\\Theta(nW)$, som gjelder når alle delinstansene løses." },
  ],
  variables: "$n$ = antall gjenstander, $W$ = kapasiteten",
  correctness: { claim: "Ta med og utelat dekker alle lovlige valg. Begge rekursive kall fjerner den siste gjenstanden fra videre vurdering, og en bedre rest ville gitt en bedre total." },
  properties: [
    { text: "Når flere valg når samme par $(i,j)$ kan svaret lagres. Memoisering beregner bare nådde par. Knapsack′ fyller hele tabellen." },
  ],
} satisfies AlgorithmFacts;
