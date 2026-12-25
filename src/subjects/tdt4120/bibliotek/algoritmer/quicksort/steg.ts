import { exchange, partition } from "../../sortering/partition";
import type { Variable } from "../../sortering/Variabelpanel";

/** What a cell is right now: the last small one, the one compared, the pivot, or in its final place. */
export type CellRole = "i" | "j" | "x" | "done";
/** The parts of a row during PARTITION: ≤ x, > x and not seen yet. */
export type Band = "small" | "big" | "unseen";
type Range = [from: number, to: number] | null;
/** One row in the tree: the input, a subarray that is partitioned, or the result. `start` is the position of the first cell in A. */
export type Row = {
  id: string; kind: "input" | "part" | "result"; parent: string | null; level: number;
  /** The middle of the row, where 0 is the middle of the tree and ±1 its edges. */
  centre: number;
  start: number; cells: { value: number; role: CellRole | null }[]; bands: Partial<Record<Band, Range>>;
};
/** A pointer over a cell. Position start − 1 is the place to the left of the row. */
type Mark = { name: "i" | "j" | "x" | "q"; position: number };
/** A value that moves in a swap. */
type Move = { from: number; to: number; value: number; role: "i" | "j" | "x" | "big" | "other" };
export type QuicksortStep = {
  rows: Record<string, Row>; focus: string | null;
  /** The rows that are not dimmed. */
  active: string[];
  marks: Mark[]; moves: Move[]; vars: Variable[]; lines: string[]; heading: string; text: string; counters: [string, number][];
};

/** A range is null when it is empty. */
const range = (from: number, to: number): Range => (from <= to ? [from, to] : null);

/** Records PARTITION on the whole array, or all of Quicksort. With `picks`, the pivots are the positions RANDOM gives, in order. */
function record(input: readonly number[], picks: readonly number[] | undefined, onlyPartition: boolean): QuicksortStep[] {
  const steps: QuicksortStep[] = [], rows: Record<string, Row> = {}, A = [...input], n = A.length;
  let comparisons = 0, swaps = 0, picked = 0;
  let focus: string | null = null, children: string[] = [], marks: Mark[] = [], moves: Move[] = [], vars: Variable[] = [];

  const push = (lines: string[], heading: string, text: string) => steps.push({
    rows: structuredClone(rows), focus, active: focus ? [focus, rows[focus].parent, ...children].filter(id => id !== null) : [],
    marks, moves, vars, lines, heading, text, counters: [["Sammenligninger", comparisons], ["Bytt", swaps]],
  });
  const addRow = (id: string, row: Pick<Row, "kind" | "parent" | "level" | "centre" | "start">, length: number, role: CellRole | null = null) => {
    rows[id] = { id, ...row, cells: A.slice(row.start - 1, row.start - 1 + length).map(value => ({ value, role })), bands: {} };
  };
  /** Reads the values from A again, and gives the cells their roles. */
  const paint = (id: string, roles: Record<number, CellRole>) => {
    const row = rows[id];
    row.cells = row.cells.map((_, index) => ({ value: A[row.start - 1 + index], role: roles[row.start + index] ?? null }));
  };

  function runPartition(id: string, p: number, r: number, firstLines: string[]) {
    const row = rows[id], x = A[r - 1];
    let q = r;
    focus = id; children = [];
    for (const event of partition(A, p, r)) {
      moves = [];
      if (event.kind === "start") {
        const { i } = event;
        paint(id, { [r]: "x" });
        row.bands = { unseen: [p, r - 1] };
        marks = [{ name: "x", position: r }, { name: "i", position: i }];
        vars = [["p", p], ["r", r], ["x", x], ["i", i]];
        push(firstLines, `[[x:x]] = A[[[r:r]]] = [[bx:${x}]]`,
          `Pivot er siste element. [[i:i]] = [[p:p]] − 1 = [[ii:${i}]], så ingen elementer er ≤ [[x:x]] ennå.`);
      } else if (event.kind === "compared") {
        q = event.q;
        paint(id, { [r]: "x" });
        row.bands = { small: range(p, q - 1), big: range(q, r - 1) };
        marks = [{ name: "x", position: r }];
        vars = [["p", p], ["q", q], ["r", r], ["x", x]];
        if (q === r) continue;
        moves = [{ from: q, to: r, value: A[q - 1], role: "big" }, { from: r, to: q, value: x, role: "x" }];
        push(["P7"], `Før bytt: A[[[iq:${q}]]] og A[[[r:r]]]`, `Pivot [[bx:${x}]] flyttes til plass [[iq:${q}]]. [[bb:${A[q - 1]}]] flyttes bakerst.`);
        swaps++;
      } else if (event.kind === "placed") {
        paint(id, { [q]: "done" });
        row.bands = { small: range(p, q - 1), big: range(q + 1, r) };
        marks = [{ name: "q", position: q }];
        vars = [["p", p], ["q", q], ["r", r]];
        push(["P8"], `Pivot [[bg:${x}]] står på plass [[iq:${q}]]`,
          q === r ? "Pivot står allerede på sin plass. Ingen bytt." : "Alt til venstre er ≤ x, og alt til høyre er > x.");
      } else {
        const { i, j } = event;
        marks = [{ name: "x", position: r }, { name: "i", position: i }, { name: "j", position: j }];
        vars = [["p", p], ["r", r], ["x", x], ["i", i], ["j", j]];
        if (event.kind === "compare") {
          comparisons++;
          paint(id, { [r]: "x", ...(i >= p && { [i]: "i" }), [j]: "j" });
          row.bands = { small: range(p, i), big: range(i + 1, j - 1), unseen: [j, r - 1] };
          push(["P3", "P4"], `A[[[j:j]]] = [[bj:${A[j - 1]}]] ≤ [[bx:${x}]]?   ${event.isSmall ? "Ja" : "Nei"}`, event.isSmall
            ? `[[bj:${A[j - 1]}]] er ≤ [[x:x]], og hører til den lille delen.`
            : `[[bj:${A[j - 1]}]] er større enn [[x:x]], og blir i den store delen.`);
        } else if (event.kind === "swapped") {
          swaps++;
          paint(id, { [r]: "x", [i]: "i" });
          row.bands = { small: [p, i], big: [i + 1, j], unseen: range(j + 1, r - 1) };
          push(["P6"], `Etter bytt: A[[[ii:${i}]]] og A[[[ij:${j}]]]`,
            `[[bi:${A[i - 1]}]] står nå i den lille delen. [[bb:${A[j - 1]}]] står på plass [[ij:${j}]], i den store delen.`);
        } else if (i === j) {
          paint(id, { [r]: "x", [i]: "i" });
          row.bands = { small: [p, i], unseen: range(j + 1, r - 1) };
          push(["P5"], `[[i:i]] = [[i:i]] + 1 = [[ii:${i}]] = [[j:j]]`, "[[i:i]] og [[j:j]] er på samme plass. Ingen bytt.");
        } else {
          const large = A[i - 1], small = A[j - 1];
          paint(id, { [r]: "x", [i]: "i", [j]: "j" });
          row.bands = { small: range(p, i - 1), big: [i, j - 1], unseen: [j, r - 1] };
          moves = [{ from: i, to: j, value: large, role: "i" }, { from: j, to: i, value: small, role: "j" }];
          push(["P5", "P6"], `Før bytt: A[[[ii:${i}]]] og A[[[ij:${j}]]]`,
            `[[bi:${large}]] er > [[x:x]], og flyttes til plass [[ij:${j}]]. [[bj:${small}]] er ≤ [[x:x]], og flyttes til plass [[ii:${i}]].`);
        }
      }
    }
    return q;
  }

  /** The first two lines of RANDOMIZED-PARTITION. */
  function choosePivot(id: string, p: number, r: number) {
    const pick = picks![picked++];
    focus = id; children = []; moves = [];
    paint(id, { [pick]: "i" });
    rows[id].bands = {};
    marks = [{ name: "i", position: pick }];
    vars = [["p", p], ["r", r], ["i", pick]];
    push(onlyPartition ? ["RP1"] : ["R2", "RP1"], `[[i:i]] = Random([[p:p]], [[r:r]]) = [[ii:${pick}]]`, `Tilfeldig indeks mellom [[ip:${p}]] og [[ir:${r}]]. Elementet der blir pivot.`);
    const pivot = A[pick - 1], last = A[r - 1];
    if (pick === r) {
      paint(id, { [r]: "x" });
      push(["RP2"], "[[i:i]] = [[r:r]]", `Pivot [[bx:${pivot}]] står allerede bakerst. Ingen bytt.`);
      return;
    }
    moves = [{ from: pick, to: r, value: pivot, role: "x" }, { from: r, to: pick, value: last, role: "other" }];
    push(["RP2"], "Før bytt: exchange A[[[r:r]]] and A[[[i:i]]]", `[[bx:${pivot}]] flyttes bakerst og blir pivot. [[bn:${last}]] flyttes til plass [[ii:${pick}]].`);
    exchange(A, pick, r); swaps++;
    moves = [];
    paint(id, { [r]: "x" });
    push(["RP3"], `Etter bytt: pivot [[bx:${pivot}]] er bakerst`, "Nå partisjoneres delarrayet med pivot bakerst, som i Quicksort.");
  }

  /** The row for A[p : r] is already in the tree. */
  function sort(id: string, p: number, r: number) {
    focus = id; children = []; marks = []; moves = [];
    vars = [["p", p], ["r", r]];
    push([picks ? "R1" : "QS1"], `[[p:p]] < [[r:r]]?   [[ip:${p}]] < [[ir:${r}]]  Ja`, `Delarrayet har ${r - p + 1} elementer. Vi partisjonerer det.`);
    if (picks) choosePivot(id, p, r);
    const q = runPartition(id, p, r, picks ? ["RP3", "P1", "P2"] : ["QS2", "P1", "P2"]);

    const { level, centre } = rows[id];
    const sides = [
      { id: id + "L", name: "Venstre", tag: "venstre", from: p, to: q - 1, centre: centre - 2 ** -level },
      { id: id + "R", name: "Høyre", tag: "høyre", from: q + 1, to: r, centre: centre + 2 ** -level },
    ];
    // Zero or one element is already sorted.
    const calls = sides.filter(({ from, to }) => from < to);
    for (const side of calls) addRow(side.id, { kind: "part", parent: id, level: level + 1, centre: side.centre, start: side.from }, side.to - side.from + 1);
    children = calls.map(side => side.id); marks = [];
    vars = [["q", q], ...sides.filter(({ from, to }) => from <= to).flatMap(({ from, to, tag }): Variable[] => [["p", from, tag], ["r", to, tag]])];
    push(picks ? ["R3", "R4"] : ["QS3", "QS4"], `[[q:q]] = [[iq:${q}]]`, sides.map(({ name, from, to }) =>
      from < to ? `${name} del, plass ${from} til ${to}, sorteres under.` : from === to ? `${name}: [[bg:${A[from - 1]}]] er ferdig.` : `${name} del er tom.`).join(" "));
    for (const side of calls) sort(side.id, side.from, side.to);
  }

  addRow("input", { kind: "input", parent: null, level: 0, centre: 0, start: 1 }, n);
  if (!onlyPartition) push([], `${picks ? "Randomized-Quicksort" : "Quicksort"} på [${input.join(", ")}]`, picks
    ? "Pivot velges tilfeldig og flyttes bakerst. Partisjonen kjøres deretter som i Quicksort."
    : "Pivot er siste element. Vi deler i små og store, og sorterer hver del.");
  addRow("all", { kind: "part", parent: "input", level: 1, centre: 0, start: 1 }, n);
  if (onlyPartition) {
    if (picks) choosePivot("all", 1, n);
    runPartition("all", 1, n, picks ? ["RP3", "P1", "P2"] : ["P1", "P2"]);
    return steps;
  }
  sort("all", 1, n);
  const levels = Object.values(rows).map(row => row.level);
  addRow("result", { kind: "result", parent: null, level: Math.max(...levels) + 1, centre: 0, start: 1 }, n, "done");
  focus = null; children = []; marks = []; moves = []; vars = [];
  push([], "Sortert resultat", `A = [[bg:${A.join("]] [[bg:")}]]`);
  return steps;
}

/** Quicksort, or Randomized-Quicksort when `picks` is given. The array must have at least two elements. */
export const quicksortSteps = (input: readonly number[], picks?: readonly number[]) => record(input, picks, false);
/** PARTITION on the whole array, or RANDOMIZED-PARTITION when `picks` is given. */
export const partitionSteps = (input: readonly number[], picks?: readonly number[]) => record(input, picks, true);
