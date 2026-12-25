import type { AlgorithmFacts } from "../fakta";

export const RELAX_FACTS = {
  summary: "Sjekker én kant u → v, og oppdaterer d[v] og π[v] hvis det finnes en kortere vei. Alle algoritmene bruker den.",
  problem: "Gitt en kant $u\\to v$, vekt og estimater fra samme kilde, oppdater $d[v]$ og forgjengeren dersom veien via $u$ er kortere.",
  idea: "Hvis $d[u]=3$, kanten veier 2 og $d[v]=8$, sett $d[v]=5$ og $\\pi[v]=u$. Ved lik eller høyere kandidat beholdes begge feltene. En unåbar avsender med $d[u]=\\infty$ gir ingen forbedring.",
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(1)$", why: "konstant arbeid per kant" },
  ],
  correctness: {
    claim: "Trekantulikheten sier $\\delta(s,v)\\le\\delta(s,u)+w(u,v)$. Estimatene er øvre grenser fordi hver endelig verdi kommer fra en faktisk rute. En unåbar node forblir på $\\infty$. Konvergens: på siste kant av en korteste sti gir riktig $d[u]$ riktig $d[v]$. Derfor virker stirelaksering langs korteste sti i rekkefølge, også med andre kall mellom. Når alle estimatene er riktige og ingen negativ sykel nås, danner forgjengerne et korteste-vei-tre på nåbare noder.",
  },
  properties: [
    { text: "Konstant arbeid for én kant. Rekkefølgen til Relax-kallene avgjør når hele løsningen er ferdig." },
  ],
} satisfies AlgorithmFacts;
