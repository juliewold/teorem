import { branch, cellsOf, type Cell, type CellKind, type DataStructureStep, type StepText } from "../../datastrukturer/steg";

/** `table` is T.table and `copy` is the new table A, when they exist. `copying` is set in the step that copies. */
export type TableInsertStep = DataStructureStep & { table?: readonly Cell[]; copy?: readonly Cell[]; copying?: boolean };

const elements = (n: number) => `${n} ${n === 1 ? "element" : "elementer"}`;

/** Inserts the values one at a time in a table that starts with no places. */
export function tableInsertSteps(values: readonly number[]) {
  const steps: TableInsertStep[] = [];
  let table: (number | null)[] | undefined, copy: (number | null)[] | undefined, size = 0, num = 0, copies = 0, cost = 0;
  const add = ({ x, ...step }: StepText & { x?: number; copying?: boolean }, marked?: Record<number, CellKind>) => steps.push({
    ...step, table: table && cellsOf(table, copy ? undefined : marked), copy: copy && cellsOf(copy, marked),
    vars: [["T.size", size, "size"], ["T.num", num, "size"], ["x", x ?? null, "key"]], counters: [["Kostnad denne innsettingen", cost], ["Kopieringer totalt", copies]],
  });

  add({ heading: "T.size = 0, T.num = 0", text: "Vi setter inn ett element om gangen. Når tabellen er full, lages en dobbel så stor." });
  for (const x of values) {
    cost = 1;
    add({ line: "TI1", x, ...branch(size === 0, ["TI2", "lag tabell med 1 plass"], ["TI4", "sjekk om full"]), heading: "if T.size == 0",
      text: size === 0 ? "Tabellen har ingen plass ennå." : "Tabellen har allerede plass." });
    if (size === 0) {
      table = [null];
      add({ line: "TI2", x, heading: "alloc T.table[1 : 1]", text: "Vi lager en tabell med én plass." });
      size = 1;
      add({ line: "TI3", x, heading: "T.size = 1", text: "Størrelsen er nå 1." });
    }
    const full = num === size;
    add({ line: "TI4", x, ...branch(full, ["TI5", "ny tabell dobbelt så stor"], ["TI10", "sett inn x"]), heading: "if T.num == T.size",
      text: `${full ? "Tabellen er full" : "Det er ledig plass"}: ${num} av ${size} plasser er brukt.` });
    const old = table ?? [];
    if (full) {
      copy = Array<number | null>(2 * size).fill(null);
      add({ line: "TI5", x, heading: "alloc A[1 : 2 · T.size]", text: `Ny tabell med ${2 * size} plasser. Den gamle står fortsatt.` });
      const larger = copy = copy.map((_, i) => old[i] ?? null), copied = Object.fromEntries(old.map((_, i) => [i, "out" as const]));
      copies += num;
      cost += num;
      add({ line: "TI6", x, copying: true, heading: "copy T.table into A", text: `${elements(num)} kopieres. Dette er den dyre delen.` }, copied);
      table = undefined;
      add({ line: "TI7", x, heading: "free T.table", text: "Den gamle tabellen er ikke i bruk lenger." }, copied);
      table = larger;
      copy = undefined;
      add({ line: "TI8", x, heading: "T.table = A", text: "T.table peker nå på den nye, større tabellen." });
      size *= 2;
      add({ line: "TI9", x, heading: `T.size = 2 · T.size = ${size}`, text: `Størrelsen er nå ${size}.` });
    }
    const place = num;
    table = (table ?? []).map((value, i) => (i === place ? x : value));
    add({ line: "TI10", x, heading: "insert x into T.table", text: `[[sqkey:${x}]] settes inn på plass ${num + 1}.` }, { [num]: "key" });
    num++;
    add({ line: "TI11", x, heading: "T.num = T.num + 1", text: `Det er nå ${elements(num)} i tabellen.` });
  }
  return steps;
}
