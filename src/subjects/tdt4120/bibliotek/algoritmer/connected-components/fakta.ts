import type { AlgorithmFacts } from "../fakta";

export const CONNECTED_COMPONENTS_FACTS = {
  summary: "Finner komponentene i en graf: starter med én mengde per node, og slår sammen mengder når en kant forbinder ulike representanter. Same-Component sjekker etterpå om to noder er i samme komponent.",
  problem: "Gitt en urettet graf, bygg en skog som representerer komponentene. Same-Component(u, v) svarer om det finnes en sti mellom u og v.",
  idea: "Start med én mengde per node. For hver kant, slå sammen endenes mengder hvis røttene er ulike. Med A–B og B–C får A, B og C samme rot, mens en isolert D beholder sin egen rot.",
  requirements: [
    "Grafen kan være usammenhengende. Same-Component bruker skogen etter at alle relevante kanter er behandlet.",
  ],
  runtimes: [
    { case: "Alle tilfeller", time: "$O((V + E)\\,\\alpha(V))$", why: "Med union etter rang og stikomprimering: $V$ Make-Set, to Find-Set per kant og høyst én Union per kant (CLRS 21.2). Siden Make-Set tar konstant tid, holder også $O(V + E\\,\\alpha(V))$." },
    { case: "Same-Component, amortisert", time: "$O(\\alpha(V))$", why: "To Find-Set og én sammenligning. Amortisert grense med union etter rang og stikomprimering." },
  ],
  variables: "$V$ = antall noder, $E$ = antall kanter",
  correctness: { claim: "Etter hver behandlet kant svarer mengdene til komponentene i grafen med kantene vi har sett: en kant mellom to komponenter slår dem sammen, mens en kant innenfor én komponent ikke endrer noe." },
  properties: [
    { text: "Kan behandle kantene i vilkårlig rekkefølge og svare på nye forespørsler etter hvert som kanter legges til. Fjerning av en kant kan kreve at komponentene bygges på nytt." },
  ],
} satisfies AlgorithmFacts;
