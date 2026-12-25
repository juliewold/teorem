import type { AlgorithmFacts } from "../fakta";

export const RADIX_SORT_FACTS = {
  summary: "Sorterer siffer for siffer med en stabil sortering.",
  problem: "Gitt $n$ nøkler med $d$ siffer, ordne de samme elementene i stigende nøkkelrekkefølge i $A$.",
  idea: "Sorter hele tabellen på enerne, så tierne og videre til mest signifikante siffer.",
  requirements: [
    "Sifrene må kunne leses i samme posisjoner, med ledende nuller ved behov.",
    "Hvert pass bruker stabil sortering.",
  ],
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(d(n + k))$", why: "$d$ pass med Counting-Sort, hvert med kostnad $\\Theta(n+k)$. Lineær for konstant $d$ og $k=O(n)$." },
  ],
  variables: "$n$ = antall tall, $d$ = antall siffer, $k$ = verdier per siffer",
  correctness: { claim: "Etter pass $i$ er tabellen sortert på de $i$ minst signifikante sifrene. Neste pass ordner ulike nye siffer. For like nye siffer bevarer stabiliteten rekkefølgen fra de tidligere passene. Etter $d$ pass er hele nøkkelen sortert." },
  properties: [
    { text: "Counting-Sort per siffer gir små telletabeller selv for store hele nøkler." },
    { text: "Mange siffer krever mange pass over tabellen." },
  ],
} satisfies AlgorithmFacts;
