import type { AlgorithmFacts } from "../fakta";

export const SELECT_FACTS = {
  summary: "Finner det k-te minste elementet i lineær tid i verste tilfelle.",
  problem: "Gitt en deltabell og en gyldig rang $i$, returner den $i$-te minste verdien.",
  idea: "Medianen av medianene i femmergrupper gir en pivot som gjør at en fast andel kan forkastes. Pensum krever at du kjenner ideen og garantien om lineær tid.",
  runtimes: [
    { case: "Verste", time: "$\\Theta(n)$", why: "Med ulike nøkler garanterer medianen av medianene at en fast andel kan forkastes. Bruk opprinnelig indeks til å skille like nøkler ved behov. De $k$ minste kan dermed finnes i $O(n)$ tid." },
  ],
  variables: "$n$ = antall elementer",
  properties: [
    { text: "Finn de $k$ minste usortert: finn terskelen med Select på rang $k$. Behold alle verdier under terskelen og fyll opp til $k$ med verdier lik terskelen. Ett ekstra gjennomløp gir fortsatt $O(n)$ i verste tilfelle." },
  ],
} satisfies AlgorithmFacts;
