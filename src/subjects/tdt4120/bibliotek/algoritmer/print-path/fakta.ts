import type { AlgorithmFacts } from "../fakta";

export const PRINT_PATH_FACTS = {
  summary: "Skriver ut korteste vei fra s til v ved å følge forgjengerne π bakover, og snu rekkefølgen.",
  problem: "Gitt en kilde $s$, et mål $v$ og en ferdig forgjengerstruktur fra $s$, skriv ut én korteste sti eller meld at den mangler.",
  idea: "Følg forgjengerne til roten og skriv ut nodene på returen, slik at kilden kommer først. NIL ved et mål ulikt $s$ betyr at det ikke finnes en sti.",
  runtimes: [
    { case: "Alle tilfeller", time: "$O(V)$", why: "stien har høyst $V$ noder" },
  ],
  variables: "$V$ = antall noder",
  correctness: {
    claim: "I korteste-vei-treet går hver peker ett steg nærmere roten. Returen fra rekursjonen skriver ut nodene i motsatt rekkefølge av oppslagene.",
  },
  properties: [
    { text: "Bruker bare én sti, men forutsetter en gyldig forgjengerstruktur. Rekursjonen bruker plass proporsjonalt med antallet noder på stien." },
  ],
} satisfies AlgorithmFacts;
