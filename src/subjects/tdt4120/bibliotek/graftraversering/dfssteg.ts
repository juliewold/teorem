import { depthFirstSearch, initializeDfs, newDfs, type DfsEdge, type DfsRun } from "./dfs";
import { edgeKey, type Adjacency } from "./graf";
import { isFalse, isTrue, value, type Phase, type TraversalStep, type Variable } from "./steg";

/** A finished tree in the forest, with its number. */
export type Component = { number: number; members: string[] };
export type DfsView = Omit<DfsRun, "time" | "trees"> & {
  u: string | null; v: string | null;
  /** The edge we are looking at. */
  edge: string | null;
  /** The place of the active root in the order. */
  at: number | null;
  components: Component[];
  /** The tree that is not finished. */
  open: Component | null;
  /** The edges are turned around. */
  reversed: boolean;
  order?: readonly string[];
  /** The finishing times from the first DFS, when this is the second. */
  firstFinish?: Record<string, number>;
  /** The number of the component that was finished in this step. */
  treeDone?: number;
  mapping?: string[];
};
export type DfsStep = TraversalStep<DfsView>;
type Focus = Partial<Pick<DfsView, "u" | "v" | "edge" | "at">>;
type Words = { line: readonly string[]; heading: string; text: string };

const EDGE_NAME = { back: "bakoverkant", fwd: "forover-kant", cross: "kryss-kant" };

export type DfsOptions = {
  adjacency: Adjacency; nodes: readonly string[]; phase?: Phase;
  /** The line that stands for the initialization, and for a node in the outer loop that is white or black. */
  lines: { init: readonly string[]; root: readonly string[]; skip: readonly string[] };
  /** Added to every view. */
  view?: Partial<Pick<DfsView, "reversed" | "order" | "firstFinish">>;
  root?: (u: string, number: number) => Pick<Words, "heading" | "text">;
  skipText?: string;
  finish?: (u: string, f: number) => Words;
  /** A step for each finished tree. Then the view also shows the trees as components. */
  treeDone?: (u: string, members: readonly string[], number: number) => Words;
};

/** Writes the steps of a DFS. The texts about a visit are the same in DFS, Topological-Sort and Strongly-Connected-Components. */
export function dfsWriter({ adjacency, nodes, phase, lines, view: always, root, skipText = "Den er allerede besøkt.", finish, treeDone }: DfsOptions) {
  const run = newDfs(), steps: DfsStep[] = [];

  function viewOf({ u = null, v = null, edge = null, at = null }: Focus): DfsView {
    const { state, d, f, pi, edges, stack, finished } = structuredClone(run);
    const trees = !treeDone ? [] : run.trees.map((members, index): Component => ({ number: index + 1, members: nodes.filter(x => members.includes(x)) })).filter(({ members }) => members.length);
    const isDone = ({ members }: Component) => members.every(x => run.state[x] === "b");
    return { state, d, f, pi, edges, stack, finished, components: trees.filter(isDone), open: trees.find(tree => !isDone(tree)) ?? null, reversed: false, u, v, edge, at, ...always };
  }
  const push = ({ line, heading, text }: Words, focus: Focus = {}, more: { final?: boolean; vars?: readonly Variable[]; phase?: Phase } = {}) => {
    steps.push({ line, heading, text, phase, vars: [["time", run.time], ["u", focus.u || "–"], ["v", focus.v || "–"]], view: viewOf(focus), ...more });
  };

  function edgeWords(u: string, v: string, edge: DfsEdge): Words {
    const V = value("v", v), U = value("u", u);
    if (edge === "tree") {
      return { line: ["V4", "V5", "V6", "V7"], heading: `v = ${V} er hvit: ${isTrue("sant")}, så π[${v}] = ${value("pi", u)}`, text: `Vi går til ${V} med DFS-Visit(${V}). ${U} venter til ${V} er ferdig.` };
    }
    const compare = (sign: string) => `d[${v}] = ${value("d", run.d[v])} ${sign} d[${u}] = ${value("d", run.d[u])}: ${V}`;
    const why = {
      back: `${V} ligger fortsatt på kallstakken, så kanten lager en sykel.`,
      fwd: `${compare(">")} er en ferdig etterkommer.`,
      cross: `${compare("<")} ble ferdig i en annen gren.`,
    }[edge];
    return { line: ["V4", "V5"], heading: `v = ${V} er ${isFalse("ikke hvit")}: [[${edge}:${EDGE_NAME[edge]}]]`, text: `${V} er ${run.state[v] === "g" ? "grå" : "svart"}. ${why}` };
  }

  /** Lines 1 to 4: every node is white. */
  function initialize() {
    initializeDfs(run, nodes);
    push({ line: lines.init, heading: `Alle noder er hvite, og ${value("time", "time")} = ${value("time", 0)}`, text: "Hvit betyr ikke oppdaget. Klokken går opp ved hver start ([[d:d]]) og hver slutt ([[f:f]])." });
  }

  function search(order: readonly string[]) {
    let at: number | null = null;
    /** Black nodes after each other in the outer loop share one step. */
    let skipped: string[] = [];
    for (const event of depthFirstSearch(adjacency, run, order)) {
      const { kind, u } = event, U = value("u", u);
      if (kind === "skip" && skipped.length) {
        skipped.push(u);
        const last = steps[steps.length - 1];
        last.heading = `${skipped.map(x => value("t", x)).join(" ")}: svarte, hopp over`;
        last.vars = [["time", run.time], ["u", u], ["v", "–"]];
        last.view.u = u;
        continue;
      }
      skipped = kind === "skip" ? [u] : [];
      switch (kind) {
        case "skip":
          at = event.at;
          push({ line: lines.skip, heading: `${U} er svart: hopp over`, text: skipText }, { u, at });
          break;
        case "root":
          at = event.at;
          push({ line: lines.root, ...(root?.(u, run.trees.length) ?? { heading: `${U} er hvit: DFS-Visit(${U})`, text: "Ny DFS-Visit fra en hvit node." }) }, { u, at });
          break;
        case "discover":
          push({ line: ["V1", "V2", "V3"], heading: `time = ${value("time", run.time)}, d[${u}] = ${value("d", run.time)}`, text: `${U} blir grå: oppdaget, men ikke ferdig.` }, { u, at });
          break;
        case "edge":
          push(edgeWords(u, event.v, event.edge), { u, v: event.v, edge: edgeKey(u, event.v), at });
          break;
        case "finish":
          push(finish?.(u, run.time) ?? { line: ["V8", "V9", "V10"], heading: `${U} er ferdig: f[${u}] = ${value("f", run.time)}`, text: `Svart betyr ferdig. Alle naboene til ${U} er sjekket.` }, { u, at });
          break;
        case "tree": {
          if (!treeDone) break;
          const number = run.trees.length;
          push(treeDone(u, nodes.filter(x => run.trees[number - 1].includes(x)), number), { at });
          steps[steps.length - 1].view.treeDone = number;
        }
      }
    }
  }
  return { run, steps, push, initialize, search };
}
