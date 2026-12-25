import type { AlgorithmFacts } from "../fakta";

export const PRIORITY_TRAVERSAL_FACTS = {
  summary: "Besøker alle noder som kan nås fra start. Uttaksregelen bestemmer besøksrekkefølgen.",
  problem: "Gitt $G$, en startnode $s$ og en prioritetsregel, besøk alle noder som kan nås fra $s$. Første oppdagelse kan lagre en forgjenger og gi et traverseringstre.",
  idea: "Merk $s$ oppdaget og legg den i køen. Ta ut neste etter prioritetsregelen (i simuleringen den med lavest prioritetstall), undersøk naboene og merk og legg inn nye noder. Fortsett til køen er tom.",
  requirements: [
    "Merk ved innsetting for å unngå duplikater i denne varianten. Prioriteringsregelen avgjør rekkefølgen, og eventuelle nøkkeloppdateringer kommer i tillegg.",
  ],
  runtimes: [
    { case: "Beste", time: "$\\Omega(V)$", why: "Nedre grense fra lysarket (forelesning 8): søket starter ett sted og kan stoppe uten å nå andre noder. Resten avhenger av køen." },
    { case: "Verste", time: "$\\Omega(V+E)$", why: "Nedre grense fra lysarket: alle noder og kanter undersøkes. Med nabolister gir FIFO- og LIFO-kø $\\Theta(V+E)$, mens en dyrere kø gir mer." },
  ],
  variables: "$V$ = antall noder, $E$ = antall kanter",
  correctness: { claim: "Bare nåbare noder legges i kø. Hvis en nåbar node skulle mangle ved slutt, måtte en sti til den krysse en kant fra en behandlet node til en uoppdaget node. Den kanten ble undersøkt, så det kan ikke skje." },
  properties: [
    { text: "FIFO gir BFS-lag. En LIFO-kø der alle naboene legges inn samtidig gir en annen rekkefølge enn rekursiv DFS i noen grafer. For eksakt DFS, behold hver nodes neste nabo på stakken. Dijkstra og Prim legger til egne regler for å oppdatere prioriteter." },
  ],
} satisfies AlgorithmFacts;
