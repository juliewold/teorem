import { attach, descend, searchTree, type SearchTree } from "../../trestrukturer/soketre";
import type { SearchTreeView } from "../../trestrukturer/SoketreFigur";
import { chipStep, valueOf, type ChipStep, type ChipVariable } from "../../visninger/brikkesteg";

export const TREE_INSERT_EXAMPLE = [5, 3, 8, 1, 4];

/** Runs TREE-INSERT(T, z) for each key, starting with an empty tree. The keys must be different. */
export function treeInsertSteps(keys: readonly number[]) {
  const finished = searchTree(keys), tree: SearchTree = { root: null, nodes: {} }, steps: ChipStep<SearchTreeView>[] = [];
  let inserted = 0;
  const nameOf = (key: number | null) => key ?? "NIL";
  const push = (step: Partial<ChipStep<SearchTreeView>> & Pick<ChipStep<SearchTreeView>, "heading" | "text">, view: Partial<SearchTreeView> = {}) => steps.push(chipStep({
    ...step, figure: { tree: finished, present: Object.keys(tree.nodes).map(Number), path: [], input: { keys, done: inserted }, ...view },
  }));

  // No key is on its way in yet.
  push({ heading: "T.root = NIL", text: `Vi setter inn ⟨${keys.join(", ")}⟩ én etter én. Hver nøkkel går nedover fra roten, og blir et nytt blad da den settes inn.` }, { input: { keys, done: -1 } });
  for (const z of keys) {
    const { root } = tree, Z = valueOf("z", z), path: number[] = [];
    let y: number | null = null;
    const vars = (x: number | null): ChipVariable[] => [["z", z], ["x", nameOf(x)], ["y", nameOf(y)]];
    push({ line: ["1", "2"], heading: `[[x:x]] = T.root = ${nameOf(root)},   [[y:y]] = NIL`, vars: vars(root),
      text: root === null ? "Treet er tomt, så [[x:x]] er NIL, og løkken hopper vi over." : `Vi starter i roten, ${valueOf("x", root)}. Den har ingen forelder ennå.` }, { z, x: root });
    for (const { node, goesLeft, next } of descend(tree, z)) {
      path.push(node);
      y = node;
      const view = { z, x: node, y, path: [...path] };
      push({ line: ["3", "4"], heading: `[[x:x]] ≠ NIL?   Ja.   [[y:y]] = [[x:x]] = ${y}`, answer: "Ja", vars: vars(node),
        text: `${valueOf("y", y)} er noden vi står på nå, og den kan bli forelder til ${Z}.` }, view);
      push({ line: ["5", goesLeft ? "6" : "7"], heading: `${Z} = ${z} < [[x:x]] = ${node}?   ${goesLeft ? "Ja" : "Nei"}`, answer: goesLeft ? "Ja" : "Nei", vars: vars(next),
        text: `Vi går til ${goesLeft ? "venstre" : "høyre"}: [[x:x]] = ${next === null ? "NIL. Det finnes ingen node der, så vi slutter å lete." : `${valueOf("x", next)}.`}` }, view);
    }
    push({ line: ["3", "8", "9"], heading: `[[x:x]] ≠ NIL?   Nei.   ${Z}.p = [[y:y]] = ${nameOf(y)}`, answer: "Nei", vars: vars(null),
      text: y === null ? `Treet er tomt, så ${Z} får ingen forelder.` : `${Z} får forelder ${valueOf("y", y)}.` }, { z, y, path });
    attach(tree, z, y);
    if (y === null) {
      push({ line: ["10"], heading: `T.root = ${Z}`, text: `${Z} blir roten, fordi treet var tomt.`, vars: vars(null) }, { z });
    } else {
      const isLeft = z < y, Y = valueOf("y", y);
      push({ line: ["11", isLeft ? "12" : "13"], heading: `${Z} = ${z} < [[y:y]] = ${y}?   ${isLeft ? "Ja" : "Nei"}`, answer: isLeft ? "Ja" : "Nei", vars: vars(null),
        text: isLeft ? `${Z} blir venstre barn av ${Y}: ${y}.left = ${z}.` : `${Z} blir høyre barn av ${Y}: ${y}.right = ${z}.` }, { y });
    }
    inserted++;
  }
  push({ final: true, heading: "Innsettingen er ferdig",
    text: `Alle ${keys.length} nøkler er satt inn i et binært søketre. Hver nøkkel var et blad da den kom inn, men senere nøkler kan gjøre den til en indre node. Hele treet er grønt.` }, { result: keys });
  return steps;
}
