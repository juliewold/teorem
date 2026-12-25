import type { AlgorithmFacts } from "../fakta";

export const PRIORITY_QUEUE_FACTS = {
  summary: "Setter inn og henter ut det største elementet i en maks-haug. Min-haug (Build-Min-Heap, Min-Heap-Extract-Min) gjør det samme med omvendt ulikhet.",
  problem: "En prioritetskø lagrer elementer med nøkler. Maximum leser største element, Extract-Max fjerner og returnerer det, Insert legger inn et element, og Increase-Key øker nøkkelen til et kjent element.",
  idea: "Roten ligger i $A[1]$, aktive elementer i $A[1:A.heap-size]$. For indeks $i>1$ er forelder $\\lfloor i/2\\rfloor$. Barna ligger på $2i$ og $2i+1$ hvis indeksene er aktive. Hver forelder har minst like stor nøkkel som barna.",
  requirements: [
    "Maximum og Extract-Max krever en ikke-tom haug. Insert krever ledig kapasitet. Increase-Key forutsetter kjent tabellindeks eller et indeksoppslag i konstant tid, og en nøkkel som er minst like stor som før.",
  ],
  runtimes: [
    { case: "Max-Heap-Maximum", time: "$\\Theta(1)$", why: "Leser roten." },
    { case: "Insert / Increase-Key", time: "$O(\\lg n)$", why: "Med ledig kapasitet for Insert og kjent indeks for Increase-Key. Nøkkelen stiger ett nivå per bytte, så i verste tilfelle går den helt til roten." },
    { case: "Extract-Max", time: "$O(\\lg n)$", why: "Én reparasjon fra roten med Max-Heapify. Min-variantene har de samme grensene." },
  ],
  variables: "$n$ = antall elementer i heapen",
  correctness: { claim: "Insert legger til sist og bruker Increase-Key. Etter en økning kan bare kanten til forelderen bryte ordenen, så elementet stiger. Extract-Max flytter siste aktive element til roten, krymper haugen og reparerer med Max-Heapify. Maximum leser bare roten." },
  properties: [
    { text: "Min-haugen (Build-Min-Heap, Min-Heap-Extract-Min) bruker de samme ideene med omvendt ulikhet." },
    { text: "Gir rask tilgang til ekstremverdien. Søsken har ingen sorteringskrav, og søk etter en vilkårlig nøkkel kan kreve å se på hele haugen." },
  ],
} satisfies AlgorithmFacts;
