import type { AlgorithmFacts } from "../fakta";

export const PRIM_FACTS = {
  summary: "Vokser ett tre fra en startnode ved å legge til den letteste kanten ut av treet.",
  problem: "Gitt en sammenhengende, urettet, vektet graf med startnode $r$, returner foreldrepekerne til et minimalt spenntre.",
  idea: "Alle noder starter i køen $Q$, med nøkkel $\\infty$ og forelder NIL. Sett nøkkelen til $r$ lik 0. Ta ut minste nøkkel. Gå gjennom naboene som fortsatt er i $Q$. Hvis kanten fra den nye noden veier mindre enn naboens nøkkel, oppdater nøkkel og forelder.",
  requirements: [
    "Kantvektene trenger ikke være forskjellige eller positive. Roten har forelder NIL, så den legger ikke en kant til treet.",
  ],
  runtimes: [
    { case: "Binær haug", time: "$O(E \\lg V)$", why: "Nabolister, konstant tid for medlemskap i $Q$ og en sammenhengende graf: $V$ uttak og høyst $E$ nøkkelreduksjoner, hver i $O(\\lg V)$." },
    { case: "Fibonacci-haug", time: "$O(E + V \\lg V)$", why: "$V$ uttak i amortisert $O(\\lg V)$ og høyst $E$ nøkkelreduksjoner i amortisert $O(1)$." },
  ],
  variables: "$V$ = antall noder, $E$ = antall kanter",
  correctness: { claim: "Etter hver naboskann er nøkkelen til en node utenfor treet vekten av dens letteste kant inn til treet, eller $\\infty$. Minste nøkkel gir derfor en lett kant over snittet mellom treet og resten. Snittet respekterer de valgte kantene, som alle ligger inne i treet." },
  properties: [
    { text: "Vokser ett tre om gangen uten å sortere alle kanter. Kjøretiden avhenger av prioritetskøen. Fibonacci-haug reduserer kostnaden ved nøkkeloppdatering." },
  ],
} satisfies AlgorithmFacts;
