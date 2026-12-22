import type { ComponentType } from "react";
import type { FlashcardLearningAids } from "../../../components/flashcards/FlashcardLearningAids/FlashcardLearningAids";
import { ALG_BANK, pseudoOf, simOf } from "../../../data/tdt4120-forelesninger/algoritmebank/algoritmebanken";
import { InsertionCode, SimInsertion } from "../../../data/tdt4120-forelesninger/forelesning-01/lec1-insertion-sim";
import { MacKode } from "../../../data/tdt4120-forelesninger/forelesning-01/lec1-mac-kode";
import { IS_SORTED_LINES, SORTS_LINES } from "../../../data/tdt4120-forelesninger/forelesning-02b/lec2b";
import { SimBinary } from "../../../data/tdt4120-forelesninger/forelesning-03/lec3-bsok";
import { SimMergeNew } from "../../../data/tdt4120-forelesninger/forelesning-03/lec3-msort";
import { PartitionCode, RANDOM_PART_CODE, SimPartition, SimQuickExample } from "../../../data/tdt4120-forelesninger/forelesning-03/lec3-qsort";
import { BISECT_ITERATIVE_LINES } from "../../../data/tdt4120-forelesninger/forelesning-03/lec3-splitt-og-hersk";
import { SELECT_LINES } from "../../../data/tdt4120-forelesninger/forelesning-04/lec4";
import { SimBucket, SimRandSelect } from "../../../data/tdt4120-forelesninger/forelesning-04/lec4-simuleringer";
import { REC_ACT_CODE } from "../../../data/tdt4120-forelesninger/forelesning-07/lec7";
import { FirstChildNextSibling } from "../../../data/tdt4120-forelesninger/forelesning-05/lec5-trebegreper";
import { SimTreeSucc } from "../../../data/tdt4120-forelesninger/forelesning-05/lec5-gjennomgang-sim";
import { SimHeapsort, SimMaxHeapify } from "../../../data/tdt4120-forelesninger/forelesning-05/lec5-simuleringer";
import { SimRodMemo, SimRodRecursion } from "../../../data/tdt4120-forelesninger/forelesning-06/lec6-rod";
import { SimDisjoint } from "../../../data/tdt4120-forelesninger/forelesning-09/lec9-sim";
import { N13VerifySim, N13_VERIFY_LONG } from "../../../data/tdt4120-forelesninger/forelesning-13/lec13";
import { SimulationPresentation } from "../../../data/tdt4120-forelesninger/shared/simulationPresentation";

type Line = { t: string; n?: string | number; ln?: number; hdr?: boolean };
type Aids = Omit<FlashcardLearningAids, "explanation"> & { analysisLabel?: string };
type Simulation = NonNullable<Aids["Simulation"]>;

const aids = new Map<string, Aids>();
const bank = ALG_BANK.flatMap<{ n: string }>(({ items }) => items);

function codeWindow(lines: readonly Line[], title = lines[0].t) {
  return function RuntimeCode({ active }: { active: string[] }) {
    return <MacKode lines={lines} active={active} next={[]} title={title} maxH={340}
      varColors={undefined} winVars={undefined} codeFont={13} lineH={1.5} />;
  };
}

function slideCode(title: string, lines: readonly string[]): Line[] {
  return [{ hdr: true, t: title }, ...lines.map((t, i) => ({ n: String(i + 1), ln: i + 1, t }))];
}

/** Reuse a named procedure from the lecture, without copying or editing its lines. */
function procedure(lines: readonly Line[], name?: string) {
  if (!name) return lines;
  const start = lines.findIndex(line => line.hdr && line.t.toLowerCase().startsWith(name.toLowerCase() + "("));
  if (start < 0) throw new Error(`Unknown procedure ${name}`);
  const end = lines.findIndex((line, index) => index > start && line.hdr);
  return lines.slice(start, end === -1 ? undefined : end);
}

function simulation(Component: ComponentType, note?: string): Simulation {
  return function EmbeddedLectureSimulation({ showCode }) {
    return <SimulationPresentation.Provider value={{ showCode, showExplanation: false }}>
      <div className="fl-root">{note && <p>{note}</p>}<Component /></div>
    </SimulationPresentation.Provider>;
  };
}

function embedded(Component: Simulation): Simulation {
  return function EmbeddedSimulation({ showCode }) {
    return <div className="fl-root"><Component showCode={showCode} /></div>;
  };
}

function set(slugs: string, value: Aids) {
  for (const slug of slugs.split(" ")) aids.set(`runtime-${slug}`, value);
}

function fromBank(slugs: string, name: string, options: {
  procedure?: string;
  showSimulation?: boolean;
  simulationNote?: string;
  example?: ComponentType;
  active?: string[];
} = {}) {
  const item = bank.find(algorithm => algorithm.n === name);
  if (!item) throw new Error(`Unknown lecture reference ${name}`);
  const code: Line[] | undefined = pseudoOf(item);
  const Component: ComponentType | undefined = options.example ?? (options.showSimulation ? simOf(item) : undefined);
  const selected = code && procedure(code, options.procedure);
  const numbered = selected?.filter(line => line.n !== undefined && !line.hdr) ?? [];
  const active = options.active ?? (numbered.length <= 4
    ? numbered
    : numbered.filter(line => /^\s*(?:for |while |repeat |.*(?:Heapify|Extract-Min|Find-Set|Relax)\()/i.test(line.t)).slice(0, 4)
  ).map(line => String(line.n));
  const lineNumbers = [...new Set(numbered.filter(line => active.includes(String(line.n))).map(line => line.ln ?? line.n))];

  set(slugs, {
    Pseudocode: selected?.length ? codeWindow(selected) : undefined,
    Simulation: Component ? simulation(Component, options.simulationNote) : undefined,
    analysisLines: active,
    analysisLabel: lineNumbers.length ? `Linje ${lineNumbers.join(", ")}` : undefined,
  });
}

function insertion(order?: "ascending" | "descending"): Simulation {
  return embedded(({ showCode }) => <SimInsertion order={order} showCode={showCode} showExplanation={false} />);
}

function quick(example: Parameters<typeof SimQuickExample>[0]["example"]): Simulation {
  return embedded(({ showCode }) => <SimQuickExample example={example} showCode={showCode} showExplanation={false} />);
}

// 1 · Analysere algoritmer
set("insertion-best", { Pseudocode: InsertionCode, Simulation: insertion("ascending"), analysisLines: ["1", "4"] });
set("insertion-average", { Pseudocode: InsertionCode, Simulation: insertion(), analysisLines: ["4", "5", "6"] });
set("insertion-worst", { Pseudocode: InsertionCode, Simulation: insertion("descending"), analysisLines: ["4", "5", "6"] });

// 2a og 2b · Datastrukturer og reduksjoner
const stack = "Stakk: PUSH og POP";
fromBank("push", stack, { procedure: "PUSH", showSimulation: true });
fromBank("pop", stack, { procedure: "POP", showSimulation: true });
fromBank("stack-empty", stack, { procedure: "STACK-EMPTY" });
const queue = "Kø: ENQUEUE og DEQUEUE";
fromBank("enqueue", queue, { procedure: "ENQUEUE", showSimulation: true });
fromBank("dequeue", queue, { procedure: "DEQUEUE", showSimulation: true });
const listInsert = "Lenket liste: LIST-PREPEND og LIST-INSERT";
fromBank("list-prepend", listInsert, { procedure: "LIST-PREPEND", showSimulation: true });
fromBank("list-insert", listInsert, { procedure: "LIST-INSERT", showSimulation: true });
const listDelete = "Lenket liste: LIST-SEARCH og LIST-DELETE";
fromBank("list-search", listDelete, { procedure: "LIST-SEARCH" });
fromBank("list-delete-double", listDelete, { procedure: "LIST-DELETE", showSimulation: true });
for (const operation of ["search", "insert", "delete"]) {
  fromBank(`direct-address-${operation}`, "Direkte adressering", { procedure: `DIRECT-ADDRESS-${operation}` });
}
const chainedHash = "Hashtabell med kjeding: CHAINED-HASH-INSERT";
fromBank("hash-insert", chainedHash, { procedure: "CHAINED-HASH-INSERT", showSimulation: true });
fromBank("hash-search-expected hash-search-worst", chainedHash, { procedure: "CHAINED-HASH-SEARCH" });
fromBank("hash-delete", chainedHash, { procedure: "CHAINED-HASH-DELETE" });
fromBank("table-insert-amortized table-insert-worst", "Tabelldobling: TABLE-INSERT", { showSimulation: true });
fromBank("multipop stack-amortized", "MULTIPOP (aggregert analyse)");
set("is-sorted-best is-sorted-worst", { Pseudocode: codeWindow(slideCode("IS-SORTED(A, n)", IS_SORTED_LINES)), analysisLines: ["1", "2"] });
set("sorts", { Pseudocode: codeWindow(slideCode("SORTS(A, π, n)", SORTS_LINES)), analysisLines: ["1", "2"] });

// 3 · Splitt og hersk
const bisect = "Binærsøk (Bisect)";
fromBank("bisect", bisect, { example: () => <SimBinary example="last" />, active: ["3", "6", "7"] });
fromBank("bisect-best", bisect, { example: () => <SimBinary example="first" />, active: ["3", "4", "5"] });
set("bisect-prime bisect-prime-best", { Pseudocode: codeWindow(slideCode(BISECT_ITERATIVE_LINES[0], BISECT_ITERATIVE_LINES.slice(1))), analysisLines: ["1", "2", "3"] });
fromBank("merge", "Merge-Sort", { procedure: "MERGE", active: ["M1", "M2"] });
fromBank("merge-sort", "Merge-Sort", { example: SimMergeNew, active: ["4", "5", "6", "M2"] });
set("partition", { Pseudocode: PartitionCode, Simulation: embedded(({ showCode }) => <SimPartition showCode={showCode} showExplanation={false} />), analysisLines: ["P3", "P4", "P7"] });
for (const example of ["best", "average", "worst"] as const) {
  const item = bank.find(entry => entry.n === "Quicksort");
  if (!item) throw new Error("Unknown Quicksort reference");
  set(`quicksort-${example}`, { Pseudocode: codeWindow(pseudoOf(item)), Simulation: quick(example), analysisLines: ["QS2", "QS3", "QS4", "P3"] });
}
for (const example of ["expected", "worst"] as const) {
  const item = bank.find(entry => entry.n === "Randomized-Quicksort");
  if (!item) throw new Error("Unknown Randomized-Quicksort reference");
  set(`randomized-quicksort-${example}`, { Pseudocode: codeWindow(pseudoOf(item)), Simulation: quick(`random-${example}`), analysisLines: ["R2", "RP1", "P3"] });
}
set("randomized-partition", { Pseudocode: codeWindow(RANDOM_PART_CODE), Simulation: quick("random-partition"), analysisLines: ["RP1", "RP2", "RP3", "P3"] });

// 4 · Rangering i lineær tid
fromBank("counting-sort", "Counting-Sort", { showSimulation: true, active: ["1", "3", "5", "7"] });
fromBank("radix-sort", "Radix-Sort", { showSimulation: true, active: ["1", "2"] });
fromBank("bucket-sort-average", "Bucket-Sort", { showSimulation: true });
fromBank("bucket-sort-worst", "Bucket-Sort", { example: () => <SimBucket worst /> });
fromBank("randomized-select-expected", "Randomized-Select", { showSimulation: true });
fromBank("randomized-select-worst", "Randomized-Select", { example: () => <SimRandSelect worst /> });
set("select", { Pseudocode: codeWindow(slideCode("Select(A, p, r, i)", SELECT_LINES)), analysisLines: ["10", "12", "13", "18", "19"] });

set("select-smallest", {
  Pseudocode: codeWindow(slideCode("K-SMALLEST(A, n, k)", [
    "t = Select(A, 1, n, k)",
    "for i = 1 to n",
    "  if A[i] ≤ t",
    "    output A[i]",
  ])),
  analysisLines: ["1", "2"],
});

// 5 · Rotfaste trestrukturer
fromBank("max-heapify-best", "MAX-HEAPIFY", { example: () => <SimMaxHeapify best /> });
fromBank("max-heapify-worst", "MAX-HEAPIFY", { showSimulation: true });
fromBank("build-max-heap", "BUILD-MAX-HEAP", { showSimulation: true });
fromBank("heap-sort-best", "Heapsort", { example: () => <SimHeapsort best /> });
fromBank("heap-sort-average", "Heapsort", { showSimulation: true });
fromBank("heap-sort-worst", "Heapsort");
const heapQueue = "Prioritetskø: Max-Heap-Insert og Max-Heap-Extract-Max";
fromBank("max-heap-insert", heapQueue, { procedure: "MAX-HEAP-INSERT" });
fromBank("max-heap-extract", heapQueue, { procedure: "MAX-HEAP-EXTRACT-MAX" });
fromBank("max-heap-increase", heapQueue, { procedure: "MAX-HEAP-INCREASE-KEY" });
fromBank("inorder-tree-walk", "INORDER-TREE-WALK", { showSimulation: true });
fromBank("iterative-tree-search", "Tree-Search (iterativ og rekursiv)");
const treeNeighbors = "Tree-Minimum, Tree-Maximum, Tree-Successor og Tree-Predecessor";
fromBank("tree-minimum", treeNeighbors, { procedure: "TREE-MINIMUM", example: () => <SimTreeSucc example="min" /> });
fromBank("tree-maximum", treeNeighbors, { procedure: "TREE-MAXIMUM" });
fromBank("tree-successor", treeNeighbors, { procedure: "TREE-SUCCESSOR", example: () => <SimTreeSucc example="suc" /> });
fromBank("tree-insert tree-insert-expected", "Tree-Insert");
fromBank("transplant", "Tree-Delete og Transplant", { procedure: "TRANSPLANT" });
fromBank("tree-delete", "Tree-Delete og Transplant", { procedure: "TREE-DELETE" });

// 6 og 7 · Dynamisk programmering og grådighet
fromBank("cut-rod", "Stavkapping, rekursiv (CUT-ROD)", { example: () => <SimRodRecursion fixed /> });
fromBank("memoized-cut-rod", "Stavkapping med memoisering (CUT-ROD′)", { example: () => <SimRodMemo fixed /> });
fromBank("bottom-up-cut-rod", "Stavkapping (Rod-Cutting)", { showSimulation: true });
fromBank("print-cut-rod-solution rod-reconstruction", "Hent ut oppdelingen (PRINT-CUT-ROD-SOLUTION)");
fromBank("lcs-length", "LCS-Length (lengste felles delsekvens)", { showSimulation: true });
fromBank("print-lcs", "PRINT-LCS", { showSimulation: true });
fromBank("knapsack-recursive", "Knapsack(n, W), rekursiv");
set("knapsack-memoized", {
  Pseudocode: codeWindow(slideCode("MEMO-KNAPSACK(i, j)", [
    "if (i, j) in cache",
    "  return cache[i, j]",
    "if i == 0",
    "  result = 0",
    "else",
    "  result = Memo-Knapsack(i − 1, j)",
    "  if w[i] ≤ j",
    "    result = max(result, Memo-Knapsack(i − 1, j − w[i]) + v[i])",
    "cache[i, j] = result",
    "return result",
  ])),
  analysisLines: ["1", "9"],
});
fromBank("knapsack-bottom-up", "0-1 ryggsekk (Knapsack′)", { showSimulation: true });
fromBank("subset-sum-table", "0-1 ryggsekk (Knapsack′)", {
  showSimulation: true,
  simulationNote: "For SUBSET-SUM bruker du samme tabellalgoritme med vekt lik verdi for hvert tall og kapasitet lik målet.",
});
fromBank("knapsack-reconstruct", "Hent ut gjenstandene (HENT-UT)", {
  showSimulation: true,
  active: ["t2", "t3", "t6"],
});
fromBank("greedy-activity-selector", "Aktivitetsutvelgelse", { showSimulation: true });
fromBank("activity-sort", "Aktivitetsutvelgelse");
set("recursive-activity-selector", { Pseudocode: codeWindow(REC_ACT_CODE), analysisLines: ["1", "2", "5"] });
fromBank("huffman", "Huffman-koding", { showSimulation: true });
fromBank("decode-pfc", "Decode-PFC", { showSimulation: true });

fromBank("bst-height-search", "Tree-Search (iterativ og rekursiv)", {
  procedure: "ITERATIVE-TREE-SEARCH",
  showSimulation: true,
  simulationNote: "Simuleringen viser ett søk. Forventningen i analysen gjelder høyden over tilfeldig bygde trær.",
});
set("rooted-tree-children", {
  Pseudocode: codeWindow(slideCode("Visit-Children(u)", [
    "v = u.left-child",
    "while v ≠ NIL",
    "    besøk v",
    "    v = v.right-sibling",
  ])),
  Simulation: simulation(FirstChildNextSibling),
  analysisLines: ["1", "2", "4"],
});

// 8, 9 og 10 · Traversering, spenntrær og korteste veier
const bfs = "BFS (bredde-først-søk)";
fromBank("bfs-list", bfs, { showSimulation: true });
fromBank("bfs-list-best", bfs);
fromBank("all-pairs-bfs", bfs, {
  showSimulation: true,
  simulationNote: "Simuleringen viser ett BFS-kall. Algoritmen kjører dette én gang fra hver node.",
});
set("all-pairs-bfs", {
  ...aids.get("runtime-all-pairs-bfs"),
  Pseudocode: codeWindow(slideCode("All-Pairs-BFS(G)", [
    "for hver node s ∈ G.V",
    "    kjør BFS(G, s) og lagre avstandene fra s",
  ])),
  analysisLines: ["1", "2"],
  analysisLabel: "Linje 1–2",
});
const dfs = "DFS og DFS-Visit (dybde-først-søk)";
fromBank("dfs-list", dfs, { showSimulation: true });
fromBank("dfs-visit", dfs, { procedure: "DFS-Visit", showSimulation: true });
set("dfs-stack", {
  Pseudocode: codeWindow(slideCode("DFS-Stack(G)", [
    "marker alle noder som ubesøkt",
    "for hver fortsatt ubesøkt node s",
    "    marker s og legg (s, første nabo) på stakken",
    "    while stakken ikke er tom",
    "        les rammen øverst",
    "        if rammen har en nabo v igjen",
    "            flytt rammens peker til neste nabo",
    "            if v er ubesøkt",
    "                marker v og legg (v, første nabo) på stakken",
    "        else fjern rammen fra stakken",
  ])),
  analysisLines: ["2", "7", "9", "10"],
});
fromBank("print-path", "PRINT-PATH (sti fra π)", { showSimulation: true });
fromBank("topological-sort", "Topological-Sort", { showSimulation: true });
fromBank("strongly-connected-components", "Strongly-Connected-Components", { showSimulation: true });
const unionFind = "Disjunkte mengder: Make-Set, Find-Set og Union";
for (const [slugs, name] of [
  ["make-set", "Make-Set"], ["link", "Link"], ["find-set-amortized find-set-worst", "Find-Set"],
  ["union-amortized", "Union"], ["same-component", "Same-Component"],
]) {
  fromBank(slugs, unionFind, { procedure: name, example: name === "Same-Component" || slugs.includes("worst") ? undefined : SimDisjoint });
}
fromBank("connected-components", "Connected-Components og Same-Component", { showSimulation: true });
fromBank("kruskal", "MST-Kruskal", { showSimulation: true });
fromBank("prim-binary", "MST-Prim", { showSimulation: true });
fromBank("prim-fibonacci", "MST-Prim");
fromBank("relax", "RELAX", { showSimulation: true });
fromBank("bellman-ford", "Bellman-Ford", { showSimulation: true });
fromBank("dag-shortest-paths", "DAG-Shortest-Paths", { showSimulation: true });
fromBank("dijkstra-binary dijkstra-binary-reachable", "Dijkstra", {
  showSimulation: true,
  simulationNote: "Eksemplet viser uttaksrekkefølgen og relaksjonene. Køen er vist i sortert rekkefølge uten haugsteg.",
});
fromBank("dijkstra-fibonacci", "Dijkstra");

// 11 og 12 · Matrisealgoritmer og maks-flyt
fromBank("floyd-warshall", "Floyd-Warshall", { showSimulation: true });
fromBank("transitive-closure", "Transitive-Closure", { showSimulation: true });
fromBank("print-all-pairs", "PRINT-ALL-PAIRS-SHORTEST-PATH", { showSimulation: true });
fromBank("residual-network", "Restnett og forøkende sti", { showSimulation: true });
fromBank("ford-fulkerson", "Ford-Fulkerson-Method og Ford-Fulkerson", { showSimulation: true });
fromBank("ford-fulkerson-rational", "Ford-Fulkerson-Method og Ford-Fulkerson");
fromBank("edmonds-karp", "Edmonds-Karp", { showSimulation: true });
fromBank("augmenting-path", bfs, {
  simulationNote: "Simuleringen viser BFS. For å finne én forøkende sti kjøres det på restkantene med positiv restkapasitet.",
  showSimulation: true,
});
fromBank("min-cut", "Minimalt snitt (maks-flyt/min-snitt)", { showSimulation: true });
fromBank("bipartite-matching", "Bipartitt matching med maks-flyt", { showSimulation: true });

// 13 og 14 · Verifikasjon og terskelsøk
fromBank("verify-short-path", "VERIFY-SHORT-PATH", { example: () => <N13VerifySim validOnly />, active: ["5", "6"] });
set("verify-long-path", {
  Pseudocode: codeWindow([
    ...slideCode("VERIFY-LONG-PATH(G, u, v, k; p, n)", N13_VERIFY_LONG),
    { hdr: true, t: "Tillegg for enkel sti: kjør denne sjekken før lysarkkoden" },
    { n: "S1", t: "seen = ∅" },
    { n: "S2", t: "for i = 1 to n" },
    { n: "S3", t: "  if p[i] in seen: return FALSE" },
    { n: "S4", t: "  add p[i] to seen" },
  ]),
  analysisLines: ["5", "6", "S2", "S3"],
});
fromBank("find-shortest-path", "Søk vha. beslutning (FIND-PATH)", { procedure: "FIND-SHORTEST-PATH", active: ["1", "2"] });
fromBank("weighted-threshold-search", "Søk vha. beslutning (FIND-PATH)", { procedure: "FIND-SHORTEST-WEIGHTED-PATH" });

export function runtimeLearningAids(slug: string): Aids | undefined {
  return aids.get(slug);
}
