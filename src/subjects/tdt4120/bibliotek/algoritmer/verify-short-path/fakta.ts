import type { AlgorithmFacts } from "../fakta";

export const VERIFY_SHORT_PATH_FACTS = {
  summary: "Sjekker et sertifikat: er p en sti fra u til v med høyst k kanter?",
  problem: "Gitt en graf, noder $u,v$, en grense $k$ og et ikke-tomt sertifikat med $n$ noder, avgjør om det beskriver en rute fra $u$ til $v$ med høyst $k$ kanter.",
  idea: "Sjekk $n-1\\le k$, riktig start og slutt, og at hvert nabopar er en kant. Eksempel: $u,a,v$ gir to kantoppslag.",
  runtimes: [
    { case: "Verste (konstant kantoppslag)", time: "$\\Theta(n)$", why: "$n-1$ kantoppslag når sertifikatet består alle testene. Med nabomatrise eller hashtabell over kantene er hvert oppslag konstant tid. Med nabolister blir hvert oppslag $O(V)$, og hele sjekken $O(nV)$." },
  ],
  variables: "$n$ = antall noder i stien",
  correctness: { claim: "Hvis alle testene lykkes, finnes en rute innenfor grensen. Eventuelle sykler kan fjernes uten å øke antall kanter. Et avvist sertifikat forkaster bare det forslaget." },
} satisfies AlgorithmFacts;
