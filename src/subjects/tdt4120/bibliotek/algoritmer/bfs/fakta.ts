import type { AlgorithmFacts } from "../fakta";

export const BFS_FACTS = {
  summary: "Besøker noder lag for lag fra startnoden. Finner korteste vei uten vekter.",
  problem: "Gitt en graf og startnode $s$, finn alle nåbare noder og minste antall kanter $d[v]$ fra $s$. Sett avstanden til $\\infty$ for unåbare noder. Forgjengerne $\\pi$ gir et bredde-først-tre.",
  idea: "Sett $d[s]=0$ og legg $s$ i FIFO-køen. Når $u$ tas ut, merk hver hvit nabo $v$ grå, sett $d[v]=d[u]+1$ og $\\pi[v]=u$, og legg $v$ bakerst. Etter nabolista blir $u$ svart.",
  requirements: [
    "Gjelder korteste vei målt i antall kanter. Merkingen ved innsetting sørger for at hver nådd node legges i kø én gang.",
  ],
  runtimes: [
    { case: "Nabolister, beste", time: "$\\Theta(V)$", why: "$s$ når ingen andre noder, så initialiseringen av de $V$ nodene dominerer (lysark, forelesning 8)." },
    { case: "Nabolister, verste", time: "$\\Theta(V+E)$", why: "Initialiser alle $V$ noder, og skann bare listene til nådde noder. Når alle nås, leses $E$ oppføringer i rettet graf eller $2E$ i urettet graf." },
    { case: "Nabomatrise, verste", time: "$\\Theta(V^2)$", why: "Hver nådd node krever en hel rad med $V$ oppslag. I verste fall nås alle." },
  ],
  variables: "$V$ = antall noder, $E$ = antall kanter",
  correctness: { claim: "Køen behandler lag i økende avstand. Et oppdaget $v$ har en konkret sti på $d[v]$ kanter. Hadde en kortere sti eksistert, ville dens nest siste node blitt behandlet tidligere og oppdaget $v$ før." },
  properties: [
    { text: "Gir korteste veier uten vekter. Med ulike kantvekter kan færrest kanter gi større sum av vekter. BFS fra én kilde gjennomsøker bare den nåbare delen. Nabolister og konstant tid per FIFO-operasjon gir lineær tid i verste fall." },
  ],
} satisfies AlgorithmFacts;
