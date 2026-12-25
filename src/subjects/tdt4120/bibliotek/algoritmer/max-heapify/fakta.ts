import type { AlgorithmFacts } from "../fakta";

export const MAX_HEAPIFY_FACTS = {
  summary: "Flytter en node nedover i heapen til heapegenskapen holder igjen.",
  problem: "Gitt en tabellrepresentert haug og en aktiv indeks $i$, gjør deltreet ved $i$ om til en maks-haug med de samme elementene. Prosedyren endrer tabellen.",
  idea: "Sammenlign noden med barna som finnes. Hvis et barn er større, bytt med det største og fortsett der den gamle verdien havnet.",
  requirements: [
    "Begge barnas deltrær må allerede være maks-hauger.",
  ],
  runtimes: [
    { case: "Beste", time: "$\\Theta(1)$", why: "Ordenen holder allerede ved $i$." },
    { case: "Verste", time: "$\\Theta(\\lg n)$", why: "Fra roten kan nøkkelen synke til et blad. Konstant arbeid per nivå, og haugens høyde er $\\lfloor \\lg n\\rfloor$. For et vilkårlig kall skriver boka og lysarkene $O(\\lg n)$." },
  ],
  variables: "$n$ = antall elementer i heapen",
  correctness: { claim: "Etter byttet er den nye forelderen minst like stor som begge barna. Det eneste mulige bruddet er nå ved verdien som sank. Fortsett til den stopper eller når et blad." },
  properties: [
    { text: "Reparerer bare én sti med konstant arbeid per nivå. I Min-Heapify bytter vi med det minste barnet ved brudd." },
  ],
} satisfies AlgorithmFacts;
