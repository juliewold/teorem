import { branch, cellsOf, type Cell, type CellKind, type DataStructureStep, type StepText } from "../../datastrukturer/steg";

/** `rows` is the table after every change so far, and the last one is the table now. `head` and `tail` count from 1. `returned` is out of the queue. */
export type QueueStep = DataStructureStep & { rows: readonly (readonly Cell[])[]; head: number; tail: number; returned?: number };
/** The number to put in the queue, or "dequeue". */
export type QueueOperation = number | "dequeue";
const SIZE = 4;

/** The queue has four places. It must not be full when a number is put in, and not empty at a "dequeue". The code does not test for it. */
export function queueSteps(operations: readonly QueueOperation[]) {
  const steps: QueueStep[] = [], cells = Array<number | null>(SIZE).fill(null), rows = [cellsOf(cells)];
  let head = 1, tail = 1, count = 0;
  const add = (step: StepText & { x?: number; returned?: number }, marked?: Record<number, CellKind>) => steps.push({
    ...step, head, tail, rows: [...rows.slice(0, -1), cellsOf(cells, marked)],
    vars: [["head", head, "pointer"], ["tail", tail, "pointer"], ["x", step.x ?? null, "key"], ["Q.size", SIZE, "size"]],
    counters: [["Elementer i køen", cells.filter(value => value !== null).length], ["Operasjoner", count]],
  });

  const enqueue = (x: number) => {
    cells[tail - 1] = x;
    rows.push(cellsOf(cells));
    add({ line: "EN1", x, heading: "Q[Q.tail] = [[vkey:x]]", text: `[[sqkey:${x}]] settes inn på plass ${tail}, bakerst i køen.` }, { [tail - 1]: "key" });
    const wrap = tail === SIZE;
    add({ line: "EN2", x, heading: "if Q.tail == Q.size", ...branch(wrap, ["EN3", "hopp til plass 1"], ["EN4", "flytt tail"]),
      text: wrap ? "Tail står på siste plass, så den hopper tilbake til plass 1." : "Tail står ikke på siste plass." });
    tail = wrap ? 1 : tail + 1;
    add(wrap ? { line: "EN3", x, heading: "Q.tail = 1", text: "Køen er sirkulær: etter siste plass kommer plass 1 igjen." }
      : { line: "EN4", x, heading: `Q.tail = Q.tail + 1 = [[vptr:${tail}]]`, text: `Tail flyttes ett hakk til høyre, til plass ${tail}.` });
  };
  const dequeue = () => {
    const x = cells[head - 1]!, box = `[[sqo:${x}]]`;
    add({ line: "DE1", x, heading: `x = Q[Q.head] = ${box}`, text: `Head peker på ${box}, som er først i køen. Det er den som tas ut.` }, { [head - 1]: "out" });
    const wrap = head === SIZE;
    add({ line: "DE2", x, heading: "if Q.head == Q.size", ...branch(wrap, ["DE3", "hopp til plass 1"], ["DE4", "flytt head"]),
      text: wrap ? "Head står på siste plass, så den hopper tilbake til plass 1." : "Head står ikke på siste plass." });
    cells[head - 1] = null;
    rows.push(cellsOf(cells));
    head = wrap ? 1 : head + 1;
    add({ line: wrap ? "DE3" : "DE4", x, heading: wrap ? "Q.head = 1" : `Q.head = Q.head + 1 = [[vptr:${head}]]`, text: `Plassen til ${box} er nå ledig.` });
    add({ line: "DE5", x, returned: x, heading: "return x", text: `${box} returneres og er ute av køen.` });
  };

  add({ heading: "head = tail = 1", text: "Køen har fire plasser, og alle er tomme. Vi bruker tabellen sirkulært." });
  for (const operation of operations) {
    count++;
    if (operation === "dequeue") dequeue(); else enqueue(operation);
  }
  return steps;
}
