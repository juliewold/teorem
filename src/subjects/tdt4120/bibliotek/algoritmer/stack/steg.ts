import { branch, cellsOf, type Cell, type CellKind, type DataStructureStep, type StepText } from "../../datastrukturer/steg";

/** `cells` are the places from the bottom, and `top` is S.top. `x` is outside the stack, on its way in or out when there is an arrow. */
export type StackStep = DataStructureStep & { cells: readonly Cell[]; top: number; x?: Cell; arrow?: "in" | "out" };
/** The number to push, or "pop". */
export type StackOperation = number | "pop";

/** The stack must not be empty at a "pop". */
export function stackSteps(size: number, operations: readonly StackOperation[]) {
  const steps: StackStep[] = [], slots = Array<number | null>(size).fill(null);
  let top = 0, count = 0;
  const add = (step: StepText & Pick<StackStep, "x" | "arrow">, marked?: Record<number, CellKind>) => steps.push({
    ...step, top, cells: cellsOf(slots, marked), vars: [["S.top", top, "pointer"], ["S.size", size, "size"], ["x", step.x?.value ?? null, "key"]], counters: [["Operasjoner", count]],
  });

  const push = (value: number) => {
    const x: Cell = { value, kind: "key" }, full = top === size;
    add({ line: "PU1", x, heading: `S.top == S.size? [[vptr:${top}]] == [[vm:${size}]]?`, ...branch(full, ["PU2", "overflow"], ["PU3", "legg inn"]),
      text: full ? "Stakken er full, så det er ingen ledig plass til [[vkey:x]]." : "Det er ledig plass til [[vkey:x]]." });
    if (full) {
      add({ line: "PU2", x, heading: 'error "overflow"', text: `PUSH stopper. Ingenting legges inn, og S.top er fortsatt [[vptr:${top}]].` });
      return;
    }
    top++;
    add({ line: "PU3", x, heading: `S.top = S.top + 1 = [[vptr:${top}]]`, text: `Toppen flyttes opp til plass ${top}. Plassen er tom ennå.` });
    slots[top - 1] = value;
    add({ line: "PU4", x, arrow: "in", heading: "S[S.top] = [[vkey:x]]", text: `[[sqkey:${value}]] skrives inn på plass ${top}.` }, { [top - 1]: "key" });
    add({ line: "PU4", heading: `Ferdig: S.top = ${top}`, text: "Bare toppen endres. Elementene under står fortsatt på plass, så PUSH tar konstant tid." });
  };
  const pop = () => {
    add({ line: "PO1", heading: "if STACK-EMPTY(S)", text: "POP sjekker først om stakken er tom, med STACK-EMPTY." });
    add({ line: "SE1", heading: `S.top == 0? [[vptr:${top}]] == 0?`, ...branch(false, ["SE2", "return TRUE"], ["SE3", "return FALSE"]), text: "Stakken har elementer, så den er ikke tom." });
    add({ line: "SE3", heading: "else return FALSE", text: "STACK-EMPTY svarer FALSE, så POP fortsetter." });
    const value = slots[top - 1];
    top--;
    add({ line: "PO3", heading: `S.top = S.top − 1 = [[vptr:${top}]]`, text: `[[sqo:${value}]] står ikke lenger i stakken. Verdien slettes ikke, bare S.top endres.` }, { [top]: "out" });
    slots[top] = null;
    add({ line: "PO4", x: { value, kind: "out" }, arrow: "out", heading: `return S[S.top + 1] = [[sqo:${value}]]`, text: `[[sqo:${value}]] returneres. Det er elementet som ble tatt ut.` });
  };

  add({ heading: "S.top = 0", text: `Stakken er tom og har plass til ${size} elementer.` });
  for (const operation of operations) {
    count++;
    if (operation === "pop") pop(); else push(operation);
  }
  return steps;
}
