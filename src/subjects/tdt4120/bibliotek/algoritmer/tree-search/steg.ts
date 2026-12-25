import { descend, type SearchTree } from "../../trestrukturer/soketre";
import type { SearchTreeView } from "../../trestrukturer/SoketreFigur";
import { chipStep, valueOf, type ChipStep, type ChipVariable } from "../../visninger/brikkesteg";

/** Runs ITERATIVE-TREE-SEARCH(T.root, k). The tree must have at least one node. */
export function treeSearchSteps(tree: SearchTree, k: number) {
  const steps: ChipStep<SearchTreeView>[] = [], path: number[] = [], K = valueOf("k", k);
  const present = Object.keys(tree.nodes).map(Number);
  let x = tree.root;
  const push = (step: Partial<ChipStep<SearchTreeView>> & Pick<ChipStep<SearchTreeView>, "line" | "heading" | "text">, result?: number[]) => steps.push(chipStep({
    vars: [["k", k], ["x", x ?? "NIL"]], ...step, figure: { tree, present, path: [...path], input: { search: k }, x, result },
  }));

  push({ line: ["1"], heading: `[[x:x]] = T.root = ${x}`, text: `Vi leter etter [[k:k]] = ${k}. Vi starter i roten, ${valueOf("x", x ?? "NIL")}.` });
  for (const { node, goesLeft, next } of descend(tree, k)) {
    path.push(node);
    if (node === k) break;
    const X = valueOf("x", node);
    push({ line: "1", heading: "[[x:x]] ≠ NIL og [[k:k]] ≠ [[x:x]].key?   Ja", answer: "Ja", text: `${X} er ikke ${K}, så vi må velge en retning.` });
    push({ line: "2", heading: `[[k:k]] = ${k} < [[x:x]] = ${node}?   ${goesLeft ? "Ja" : "Nei"}`, answer: goesLeft ? "Ja" : "Nei",
      text: goesLeft ? `${K} er mindre enn ${X}, så et eventuelt treff ligger til venstre.` : `${K} er større enn ${X}, så et eventuelt treff ligger til høyre.` });
    x = next;
    push({ line: goesLeft ? "3" : "4", heading: `[[x:x]] = ${x ?? "NIL"}`, text: x === null ? "Vi er ute av treet, så [[k:k]] finnes ikke." : `Vi går til ${valueOf("x", x)}.` });
  }
  const vars: ChipVariable[] = [["k", k], ["x", x ?? "NIL"]];
  if (x === null) push({ line: "5", final: true, heading: "return NIL", text: `${K} finnes ikke i treet. Søket endte i NIL.`, vars });
  else push({ line: "5", final: true, heading: `return ${valueOf("ok", x)}`, answer: "Funnet", text: `Søkenøkkelen ${K} finnes i noden ${valueOf("ok", x)}. Søket returnerer den.`, vars: [...vars, ["resultat", x, "ok"]] }, [x]);
  return steps;
}
