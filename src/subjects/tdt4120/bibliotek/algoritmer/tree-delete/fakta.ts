import type { AlgorithmFacts } from "../fakta";

export const TREE_DELETE_FACTS = {
  summary: "Fjerner en node fra et binært søketre. Søketre-egenskapen bevares ved at noden erstattes av et barn, eller av etterfølgeren når den har to barn.",
  problem: "Tree-Delete får et søketre og en peker til noden som skal bort. Transplant erstatter deltreet ved en node med et gitt deltre eller NIL. Begge endrer pekerne i treet.",
  idea: "Ved null eller ett barn overtar barnet eller NIL plassen. Med to barn overtar etterfølgeren. Transplant kobler erstatningen til den gamle forelderen eller oppdaterer rotpekeren.",
  requirements: [
    "Kjenn hovedideen. E4 krever ikke detaljert forståelse av disse to prosedyrene.",
  ],
  runtimes: [
    { case: "Tree-Delete", time: "$O(h)$", why: "Kan måtte finne etterfølgeren langs en sti." },
    { case: "Transplant", time: "$\\Theta(1)$", why: "Kobler om et fast antall pekere." },
  ],
  variables: "$h$ = høyden målt i kanter",
} satisfies AlgorithmFacts;
