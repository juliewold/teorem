import type { AlgorithmFacts } from "../fakta";

export const HEAPSORT_FACTS = {
  summary: "Bygger en maks-haug og henter ut største element gang på gang.",
  problem: "Gitt en tabell med $n$ sammenlignbare elementer, ordne de samme elementene stigende i tabellen.",
  idea: "Bygg en maks-haug. Bytt roten med siste aktive plass, krymp haugen og reparer roten. Gjenta til én aktiv plass gjenstår.",
  runtimes: [
    { case: "Beste (ulike nøkler)", time: "$\\Theta(n \\lg n)$", why: "CLRS (oppgave 6.4-5): med ulike nøkler er også beste tilfelle $\\Omega(n\\lg n)$. Utvinningsfasen gir fortsatt $n-1$ reparasjoner som hver kan gå flere nivåer ned. Bygging tar $\\Theta(n)$." },
    { case: "Beste (alle nøkler like)", time: "$\\Theta(n)$", why: "Beste tilfelle på lysarket (forelesning 5) er $\\Theta(n)$, og det forutsetter like nøkler. Bygging gjør ingen bytter, og hver Max-Heapify stopper med én sammenligning, siden $A[l] > A[i]$ er falsk." },
    { case: "Gjennomsnittlig", time: "$\\Theta(n \\lg n)$", why: "Øvre grense fra verste tilfelle, og nedre grense $\\Omega(n\\lg n)$ fra sammenligningsargumentet, også i snitt." },
    { case: "Verste", time: "$\\Theta(n \\lg n)$", why: "Bygging tar $\\Theta(n)$, og $n-1$ reparasjoner tar høyst $O(\\lg n)$ hver." },
  ],
  variables: "$n$ = antall elementer",
  correctness: { claim: "Før hver runde er prefikset en maks-haug, og suffikset inneholder de største nøklene sortert. Roten er størst blant de aktive og flyttes rett foran suffikset. Max-Heapify gjenoppretter haugen. Til slutt står den minste igjen først." },
  properties: [
    { text: "Ingen hjelpetabell. Rekursiv Max-Heapify kan bruke $O(\\lg n)$ stakkplass." },
    { text: "Ustabil fordi bytter kan snu rekkefølgen mellom like nøkler." },
  ],
} satisfies AlgorithmFacts;
