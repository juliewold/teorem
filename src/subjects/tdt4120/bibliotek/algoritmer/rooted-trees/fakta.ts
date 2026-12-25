import type { AlgorithmFacts } from "../fakta";

export const ROOTED_TREES_FACTS = {
  summary: "Representerer foreldre, barn og søsken med pekere.",
  problem: "Gitt en node, finn forelderen eller gå gjennom barna. Med foreldrepeker leses forelderen direkte. Barna enumereres fra første barn ved å følge neste søsken til NIL.",
  idea: "T.root peker til roten. I et binærtre har hver node feltene left, right og p. I et tre med vilkårlig antall barn peker left-child til første barn og right-sibling til neste søsken. NIL markerer at en peker mangler.",
  runtimes: [
    { case: "Forelder / første barn / neste søsken", time: "$\\Theta(1)$", why: "Les ett felt i noden når representasjonen har den aktuelle pekeren." },
    { case: "Besøk alle barna", time: "$\\Theta(d+1)$", why: "Følg neste søsken for hvert av de $d$ barna, og stopp ved NIL." },
  ],
  variables: "$d$ = antall barn til noden",
  properties: [
    { text: "Første barn og neste søsken gir fast antall pekere per node uansett antall barn. Å hente barn nummer $j$ krever opptil $j$ pekeroppslag." },
  ],
} satisfies AlgorithmFacts;
