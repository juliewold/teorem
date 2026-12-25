import type { AlgorithmFacts } from "../fakta";

export const TREE_INSERT_FACTS = {
  summary: "Setter inn nøkler i et binært søketre og bevarer søketre-egenskapen.",
  problem: "Gitt et binært søketre $T$ og en ny node $z$ uten barn, koble inn $z$ med søketre-egenskapen bevart. Prosedyren endrer $T$ og returnerer ingen verdi.",
  idea: "Følg søkeveien fra roten til NIL. Mindre går til venstre, like eller større til høyre. Koble $z$ til siste besøkte node, eller gjør $z$ til rot hvis $T$ var tomt.",
  runtimes: [
    { case: "Verste", time: "$O(h)$", why: "Søker etter NIL langs én sti, og oppdaterer et fast antall pekere. Sortert innsetting av ulike nøkler kan gi $\\Theta(n)$ for neste innsetting." },
  ],
  variables: "$h$ = høyden målt i kanter, $n$ = antall noder",
  correctness: { claim: "Hvert veivalg oppfyller nøkkelkravet fra noden vi passerte. På NIL-plassen oppfyller det nye bladet derfor kravene fra alle forfedrene." },
  properties: [
    { text: "Krever bare én søkevei og noen få pekeroppdateringer. Gjentatt innsetting kan gi stor høyde hvis treet ikke balanseres." },
  ],
} satisfies AlgorithmFacts;
