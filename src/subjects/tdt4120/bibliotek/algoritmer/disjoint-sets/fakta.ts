import type { AlgorithmFacts } from "../fakta";

export const DISJOINT_SETS_FACTS = {
  summary: "Holder styr på disjunkte mengder. Brukes i Kruskal.",
  problem: "Vedlikehold en partisjon av elementer. Find-Set(x) returnerer representanten for mengden som inneholder x. Union(x, y) slår sammen mengdene.",
  idea: "Hvert element lagrer en peker p til forelderen og et heltall rank. Make-Set setter x.p = x og x.rank = 0. Find-Set følger p til roten og lar alle på stien peke direkte dit på returen. Union finner begge røttene, så Link kobler lavere rang under høyere rang. Ved lik rang økes rangen til den nye roten med én.",
  requirements: [
    "Make-Set brukes på et nytt element. Kall Link på ulike røtter. Hvis røttene allerede er like, kan Union hoppes over.",
  ],
  runtimes: [
    { case: "Make-Set", time: "$\\Theta(1)$", why: "setter opp én ny mengde" },
    { case: "Link", time: "$\\Theta(1)$", why: "Sammenligner rangene til to røtter og endrer én peker og eventuelt ett rangfelt." },
    { case: "Amortisert", time: "$O(\\alpha(n))$", why: "Find-Set følger foreldre. Union gjør to Find-Set og én Link. Med begge heuristikkene koster en sekvens på $m$ operasjoner $O(m\\alpha(n))$" },
  ],
  variables: "$n$ = antall elementer. $\\alpha$ vokser så sakte at den er under 5 for alle praktiske $n$",
  correctness: { claim: "To elementer er i samme mengde akkurat når de når samme rot. Stikomprimering beholder roten. Link mellom ulike røtter kobler akkurat de to trærne uten å lage en sykel." },
  properties: [
    { text: "Bruker én peker og ett rangfelt per element. Stikomprimering forkorter senere søk. Strukturen støtter sammenslåing, men har ingen operasjon for å dele en mengde." },
  ],
} satisfies AlgorithmFacts;
