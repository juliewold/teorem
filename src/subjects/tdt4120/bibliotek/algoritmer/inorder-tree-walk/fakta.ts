import type { AlgorithmFacts } from "../fakta";

export const INORDER_FACTS = {
  summary: "Skriver ut nøklene i et binært søketre i sortert rekkefølge.",
  problem: "Gitt roten til et binært tre, skriv ut én nøkkel per node i inorder. For et binært søketre kommer nøklene i ikke-avtakende rekkefølge.",
  idea: "Stopp ved NIL. Besøk venstre deltre, skriv ut nodens nøkkel, og besøk høyre deltre.",
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(n)$", why: "hver node besøkes én gang, og hvert tomt barn gir ett NIL-kall" },
  ],
  variables: "$n$ = antall noder",
  correctness: { claim: "NIL gir tom utskrift. Ved induksjon er begge delutskriftene sortert. Søketre-egenskapen plasserer venstre utskrift før nøkkelen og høyre utskrift etter den." },
  properties: [
    { text: "Gjennomløpet bruker $O(h+1)$ stakkplass ved rekursjon. Søketre-egenskapen gir sortert utskrift uten en egen sortering." },
  ],
} satisfies AlgorithmFacts;
