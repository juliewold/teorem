import type { AlgorithmFacts } from "../fakta";

export const MULTIPOP_FACTS = {
  summary: "Fjerner de $k$ øverste elementene fra en stakk, eller alle hvis det er færre.",
  idea: "Fjerner inntil k elementer fra toppen av stakken ved å kalle POP gjentatte ganger til stakken er tom eller k er nådd.",
  requirements: [
    "Brukes til å vise aggregert analyse.",
  ],
  runtimes: [
    { case: "Ett kall", time: "$\\Theta(1+\\min(k,s))$", why: "Løkka stopper etter $k$ uttak eller når den er tom." },
    { case: "Amortisert per stakkoperasjon", time: "$O(1)$", why: "Fra tom stakk kan hver Push belastes for høyst én senere fjerning. Dette gjelder en sekvens av Push, Pop og Multipop." },
  ],
  variables: "$k$ = maksimalt antall uttak, $s$ = antall elementer på stakken før kallet.",
} satisfies AlgorithmFacts;
