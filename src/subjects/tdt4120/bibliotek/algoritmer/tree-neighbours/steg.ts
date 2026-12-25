import { WALK_TREE, type WalkView } from "../../trestrukturer/gjennomgang";
import { chipStep, valueOf, type ChipStep, type ChipVariable } from "../../visninger/brikkesteg";

const { nodes } = WALK_TREE;

/** Runs TREE-MINIMUM(x) from the root of the subtree. */
export function treeMinimumSteps(root: number) {
  const steps: ChipStep<WalkView>[] = [], path = [root];
  let x = root;
  const push = (step: Partial<ChipStep<WalkView>>, view: Partial<WalkView> = {}) => steps.push(chipStep({ vars: [["x", x]], ...step, figure: { x, path: [...path], ...view } }));

  push({ heading: `TREE-MINIMUM(${root})`, text: "Vi starter i roten og går til venstre så lenge det finnes et venstre barn." });
  for (let { left } = nodes[x]; left !== null; { left } = nodes[x]) {
    push({ line: "1", next: [{ n: "2", c: "ja", tag: "sant → gå til venstre" }], heading: `x.left ≠ NIL?   x.left = ${left}`, answer: "Ja", text: `${x} har et venstre barn, ${left}. Det er mindre, så vi går dit.` });
    x = left;
    path.push(x);
    push({ line: "2", heading: `x = x.left = ${x}`, text: `Nå står vi på ${x}.` });
  }
  push({ line: "1", next: [{ n: "3", c: "nei", tag: "nei → return" }], heading: "x.left ≠ NIL?   x.left = NIL", answer: "Nei", text: `${x} har ingen venstre barn. Den er minst i deltreet.` }, { result: x });
  push({ line: "3", final: true, heading: `return ${valueOf("ok", x)}`, text: `Minste nøkkel er ${valueOf("ok", x)}.`, vars: [["x", x], ["resultat", x, "ok"]] }, { result: x, label: `Minste nøkkel: ${x}` });
  return steps;
}

/** Runs TREE-SUCCESSOR(x) for a node without a right subtree, where the answer is further up. The node must have a successor. */
export function treeSuccessorSteps(start: number) {
  const steps: ChipStep<WalkView>[] = [], path = [start];
  const parentOf = (key: number) => {
    const { parent } = nodes[key];
    if (parent === null) throw new Error(`${start} has no successor`);
    return parent;
  };
  const push = (step: Partial<ChipStep<WalkView>>, vars: ChipVariable[], view: Partial<WalkView>) => steps.push(chipStep({ ...step, vars, figure: { x: start, path: [...path], ...view } }));

  push({ heading: `TREE-SUCCESSOR(${start})`, text: `Vi vil finne nøkkelen som kommer rett etter ${start} i sortert rekkefølge.` }, [["x", start]], {});
  push({ line: "1", next: [{ n: "3", c: "nei", tag: "nei → gå opp" }], heading: "x.right ≠ NIL?   x.right = NIL", answer: "Nei", text: `${start} har ikke noe høyre deltre, så etterfølgeren er høyere oppe.` }, [["x", start]], {});
  let x = start, y = parentOf(x);
  const vars = (): ChipVariable[] => [["x", x], ["y", y]];
  push({ line: "3", heading: `y = x.p = ${y}`, text: `Forelderen til ${x} er ${y}.` }, vars(), { x, y, path: [x, y] });
  for (;;) {
    const { right } = nodes[y], isRight = right === x;
    push({ line: "4", next: isRight ? [{ n: "5", c: "ja", tag: "sant → gå opp" }] : [{ n: "7", c: "nei", tag: "nei → return" }], answer: isRight ? "Ja" : "Nei",
      heading: `y ≠ NIL og x == y.right?   ${y} ≠ NIL og ${x} == ${right ?? "NIL"}`,
      text: isRight ? `${x} er høyre barn av ${y}, så ${y} er mindre enn ${start}. Vi går ett steg opp.` : `${x} er venstre barn av ${y}, eller ${y} finnes ikke. ${y} er større enn ${start}.` }, vars(), { x, y });
    if (!isRight) break;
    x = y;
    path.push(x);
    push({ line: "5", heading: `x = y = ${x}`, text: `Nå står vi på ${x}.` }, vars(), { x, y });
    y = parentOf(y);
    push({ line: "6", heading: `y = y.p = ${y}`, text: `Forelderen til ${x} er ${y}.` }, vars(), { x, y });
  }
  push({ line: "7", final: true, heading: `return ${valueOf("ok", y)}`, text: `Etterfølgeren til ${valueOf("x", start)} er ${valueOf("ok", y)}. Ingen nøkkel ligger mellom dem.` },
    [["x", start], ["resultat", y, "ok"]], { x: null, y, result: y, label: `Etterfølger av ${start}: ${y}` });
  return steps;
}
