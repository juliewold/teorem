import type { Variable } from "../../sortering/Variabelpanel";
import { buildTree, halves, idOf, type Fill, type Side, type Tree, type TreeNode } from "./tre";

/** The copies L and R during MERGE. A fill for every value, or none while they are copied. */
export type Copies = Record<Side, { values: number[]; fills?: Fill[] }>;
/** A pointer over a cell in a node of the tree, or in one of the copies. */
type Mark = { on: string; index: number; name: string };
export type MergeSortStep = {
  nodes: Record<string, TreeNode>; focus: string | null; children: string[]; copies: Copies | null;
  /** The value that was just written to the array. */
  move: { from: Side; index: number; to: number } | null;
  marks: Mark[]; vars: Variable[]; lines: string[]; heading: string; text: string; note: string; counters: [string, number][];
};

/** The array from the lecture. */
export const MERGE_SORT_EXAMPLE = [38, 27, 43, 10];

/** Runs Merge-Sort. The number of elements must be a power of two, so that the tree is full. */
export function mergeSortSteps(values: readonly number[]): { steps: MergeSortStep[]; tree: Tree } {
  const tree = buildTree(values), steps: MergeSortStep[] = [], nodes = structuredClone(tree.nodes), A = [...values];
  let comparisons = 0, written = 0;
  let focus: string | null = null, children: string[] = [], copies: Copies | null = null, marks: Mark[] = [], vars: Variable[] = [];

  const push = (lines: string[], heading: string, text: string, note = "", move: MergeSortStep["move"] = null) => steps.push({
    nodes: structuredClone(nodes), focus, children, copies, move, marks, vars, lines, heading, text, note,
    counters: [["Sammenligninger", comparisons], ["Flytt", written]],
  });
  const fill = (id: string, fillOf: Fill | ((index: number) => Fill)) =>
    nodes[id].cells.forEach((cell, index) => { cell.fill = typeof fillOf === "function" ? fillOf(index) : fillOf; });
  const markRange = (on: string, p: number, q: number, r: number) => {
    marks = [{ on, index: 0, name: "p" }, { on, index: q - p, name: "q" }, { on, index: r - p, name: "r" }];
    vars = [["p", p], ["q", q], ["r", r]];
  };

  function merge(p: number, q: number, r: number) {
    const id = idOf(tree, "merge", p, r);
    // One element is never merged, so it is the leaf that the arrow comes from.
    const sources = halves(p, r).map(([from, to]) => idOf(tree, from === to ? "split" : "merge", from, to));
    const L = A.slice(p - 1, q), R = A.slice(q, r);
    nodes[id].started = true;
    focus = id; children = sources; copies = { L: { values: L }, R: { values: R } };
    fill(sources[0], "L"); fill(sources[1], "R");
    markRange(id, p, q, r);
    push(["6", "M1"], "Kopier halvdelene", `L = [[bL:${L.join("]] [[bL:")}]]   R = [[bR:${R.join("]] [[bR:")}]]`, "Vi trenger kopiene, fordi vi skriver over A.");
    for (const source of sources) fill(source, "idle");
    children = [];

    let i = 0, j = 0;
    for (let k = p; k <= r; k++) {
      const left = L[i] ?? Infinity, right = R[j] ?? Infinity, takesLeft = left <= right;
      comparisons++;
      copies = {
        L: { values: L, fills: L.map((_, index) => (index < i ? "used" : index === i ? "i" : "L")) },
        R: { values: R, fills: R.map((_, index) => (index < j ? "used" : index === j ? "j" : "R")) },
      };
      marks = [];
      if (i < L.length) marks.push({ on: "L", index: i, name: "i" });
      if (j < R.length) marks.push({ on: "R", index: j, name: "j" });
      marks.push({ on: id, index: k - p, name: "k" });
      vars = [["p", p], ["q", q], ["r", r], ["k", k], ["i", i + 1], ["j", j + 1], ["L", L.slice(i).join(" ") || "∅"], ["R", R.slice(j).join(" ") || "∅"]];

      const value = Math.min(left, right), index = takesLeft ? i++ : j++;
      A[k - 1] = value; written++;
      nodes[id].cells[k - p] = { value, fill: "placed" };
      const shown = (number: number) => (number === Infinity ? "∞" : number);
      const from = takesLeft ? "L" : "R", pointer = takesLeft ? "i" : "j";
      push(takesLeft ? ["M2", "M3", "M4", "M5"] : ["M2", "M3", "M6", "M7"], "[[L:L]][[[i:i]]] ≤ [[R:R]][[[j:j]]]?",
        `[[bi:${shown(left)}]] ≤ [[bj:${shown(right)}]]   ${takesLeft ? "Ja" : "Nei"}`,
        `Flytt [[b${from}:${value}]] til plass [[ik:${k}]] i A. Pekeren [[${pointer}:${pointer}]] går fra [[i${pointer}:${index + 1}]] til [[i${pointer}:${index + 2}]].`,
        { from, index, to: k - p });
    }
    fill(id, "done");
    focus = null; copies = null; marks = []; vars = [];
  }

  function sort(p: number, r: number) {
    if (p >= r) return;
    const id = idOf(tree, "split", p, r), [[, q]] = halves(p, r);
    const [leftId, rightId] = halves(p, r).map(([from, to]) => idOf(tree, "split", from, to));
    focus = id; children = [leftId, rightId];
    fill(id, index => (index <= q - p ? "L" : "R"));
    markRange(id, p, q, r);
    push(["1", "3"], "Del delarrayet", `[[p:p]] ≥ [[r:r]]?  [[ip:${p}]] ≥ [[ir:${r}]]  Nei.   [[q:q]] = [[iq:${q}]]`,
      `Venstre: plass [[ip:${p}]] til [[iq:${q}]]. Høyre: [[iq:${q + 1}]] til [[ir:${r}]].`);
    if (r - p === 1) {
      // Two calls with one element each, shown in one step.
      fill(leftId, "L"); fill(rightId, "R");
      marks = [leftId, rightId].flatMap(on => ["p", "r"].map(name => ({ on, index: 0, name })));
      vars = [["p", p, "venstre"], ["r", q, "venstre"], ["p", q + 1, "høyre"], ["r", r, "høyre"]];
      push(["1", "2"], "Ett element i hvert kall", `Venstre: [[ip:${p}]] ≥ [[ir:${q}]] Ja.   Høyre: [[ip:${q + 1}]] ≥ [[ir:${r}]] Ja.`,
        "Begge kall returnerer, fordi delarrayet har ett element.");
      for (const shown of [id, leftId, rightId]) fill(shown, "idle");
    } else {
      fill(id, "idle");
      sort(p, q);
      sort(q + 1, r);
    }
    merge(p, q, r);
  }

  push([], "Start", "Del til enkeltelementer, og flett sammen oppover.");
  sort(1, values.length);
  children = [];
  push([], "Ferdig", `A = [[bg:${A.join("]] [[bg:")}]]`, "Hvert grønne element står på sin endelige plass.");
  return { steps, tree };
}
