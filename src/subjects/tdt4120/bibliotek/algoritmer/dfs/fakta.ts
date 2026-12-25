import type { AlgorithmFacts } from "../fakta";

export const DFS_FACTS = {
  summary: "Går så dypt som mulig før den går tilbake. Gir tidsstempler og kantklassifisering.",
  problem: "Gitt en rettet eller urettet graf, bygg en DFS-skog og oppdagelses- og sluttider. DFS-Visit fra én hvit rot bygger ett tre over noder den kan nå gjennom hvite noder.",
  idea: "DFS starter et kall for hver fortsatt hvit node. DFS-Visit setter $d[u]$ når $u$ blir grå, følger én hvit nabo om gangen og setter $f[u]$ når alle naboene er sjekket. Forelder $\\pi$ settes bare ved første oppdagelse.",
  requirements: [
    "I en rettet graf: hvit nabo gir tre-kant, grå gir bakoverkant, og svart gir foroverkant når naboen er en etterkommer, ellers krysskant. En urettet kant klassifiseres én gang og er enten tre- eller bakoverkant.",
  ],
  runtimes: [
    { case: "DFS, nabolister", time: "$\\Theta(V+E)$", why: "Ytre løkke sikrer at alle noder besøkes, og DFS-Visit kalles én gang per node. Til sammen blir det én skanning av alle nabolister, med én oppføring per rettet kant og to per urettet kant." },
    { case: "DFS, nabomatrise", time: "$\\Theta(V^2)$", why: "Hver av de $V$ nodene krever $V$ cellesjekker i sin rad." },
  ],
  variables: "$V$ = antall noder, $E$ = antall kanter",
  correctness: { claim: "Grå noder er på den aktive kallstakken. En etterkommer åpnes og lukkes mens forfaren venter, så intervallene er nøstet. Andre kall gir disjunkte intervaller. Hvit-sti-teoremet gjelder rett før $u$ blir grå, når hele stien fra $u$ til $v$ fortsatt kan være hvit." },
  properties: [
    { text: "Gir tidsstempler og en skog, men ingen garanti om korteste sti. Med eksplisitt stakk lagrer hver ramme noden og neste nabo. Legg en hvit nabo på toppen og sett oppdagelsestid. Når toppen har sjekket alle naboene, sett sluttid og ta den av. Fortsett fra neste nabo i rammen under." },
  ],
} satisfies AlgorithmFacts;
