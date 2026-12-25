import { WALK_ROOT, WALK_TREE, type WalkView } from "../../trestrukturer/gjennomgang";
import { chipStep, valueOf, type ChipStep } from "../../visninger/brikkesteg";

/** Runs INORDER-TREE-WALK(x) from the root. */
export function inorderSteps() {
  const steps: ChipStep<WalkView>[] = [], printed: number[] = [];
  /** The path is the calls that are not done yet. */
  const push = (x: number | null, path: readonly number[], step: Partial<ChipStep<WalkView>>) => steps.push(chipStep({
    vars: [["x", x ?? "NIL"]], ...step, counters: [["Skrevet ut", printed.length]],
    figure: { x, printed: [...printed], path, label: "Utskrift: " + (printed.length ? printed.join(", ") : "ingenting ennå") },
  }));

  function walk(x: number | null, calls: readonly number[]) {
    if (x === null) {
      push(null, calls, { line: "1", heading: "x ≠ NIL?   Nei, x er NIL", answer: "Nei", text: "Ingen node her. Vi går tilbake til forelderen uten å skrive ut noe." });
      return;
    }
    const { left, right } = WALK_TREE.nodes[x], path = [...calls, x];
    push(x, path, { line: "1", next: [{ n: "2", c: "ja", tag: "sant → venstre" }], heading: `x ≠ NIL?   ${x} ≠ NIL`, answer: "Ja", text: `Noden ${x} finnes, så vi behandler den.` });
    push(x, path, { line: "2", heading: `INORDER-TREE-WALK(x.left)   x.left = ${left ?? "NIL"}`,
      text: left === null ? "Venstre barn er NIL, så det er ingenting å skrive ut til venstre." : `Først alt i venstre deltre under ${x}, og det starter i ${left}.` });
    walk(left, path);
    printed.push(x);
    push(x, path, { line: "3", heading: `print x.key = ${x}`, text: `Venstre side er ferdig, så nøkkelen ${x} skrives ut nå.` });
    push(x, path, { line: "4", heading: `INORDER-TREE-WALK(x.right)   x.right = ${right ?? "NIL"}`,
      text: right === null ? `Høyre barn er NIL. Da er alt under ${x} skrevet ut.` : `Til slutt alt i høyre deltre under ${x}, og det starter i ${right}.` });
    walk(right, path);
  }

  push(WALK_ROOT, [], { heading: `INORDER-TREE-WALK(${WALK_ROOT})`, text: "Vi starter i roten. Rekkefølgen er venstre deltre, noden, og så høyre deltre." });
  walk(WALK_ROOT, []);
  push(null, [], { final: true, vars: [], heading: `Utskrift: ⟨${printed.map(key => valueOf("ok", key)).join(", ")}⟩`,
    text: "Nøklene kommer ut i sortert rekkefølge. Det kommer av at venstre barn alltid er mindre og høyre barn alltid er større." });
  return steps;
}
