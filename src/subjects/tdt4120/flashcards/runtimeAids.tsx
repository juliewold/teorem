import type { ComponentType } from "react";
import type { FlashcardLearningAids } from "../../../components/flashcards/FlashcardLearningAids/FlashcardLearningAids";
import { ALG_BANK, pseudoOf, simOf } from "../lectures/algoritmebank/algoritmebanken";
import { ALGORITHMS } from "../bibliotek/algoritmer/register";
import { DisjointSetsSimulation } from "../bibliotek/algoritmer/disjoint-sets/Simulering";
import { HeapsortSimulation } from "../bibliotek/algoritmer/heapsort/Simulering";
import { MaxHeapifySimulation } from "../bibliotek/algoritmer/max-heapify/Simulering";
import { FirstChildNextSibling } from "../bibliotek/algoritmer/rooted-trees/Figur";
import { TreeNeighboursSimulation } from "../bibliotek/algoritmer/tree-neighbours/Simulering";
import { InsertionSortCode } from "../bibliotek/algoritmer/insertion-sort/Kodevindu";
import { InsertionSortSimulation } from "../bibliotek/algoritmer/insertion-sort/Simulering";
import { PseudocodeWindow } from "../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { IS_SORTED_LINES, SORTS_LINES } from "../lectures/forelesning-02b/lec2b";
import { BISECT_ITERATIVE_CODE } from "../bibliotek/algoritmer/binary-search/pseudokode";
import { BinarySearchSimulation } from "../bibliotek/algoritmer/binary-search/Simulering";
import { BucketSortSimulation } from "../bibliotek/algoritmer/bucket-sort/Simulering";
import { PartitionCode } from "../bibliotek/algoritmer/quicksort/Kodevindu";
import { QUICKSORT_CODE } from "../bibliotek/algoritmer/quicksort/pseudokode";
import { PartitionSimulation, QuicksortSimulation } from "../bibliotek/algoritmer/quicksort/Simulering";
import { RANDOMIZED_QUICKSORT_CODE } from "../bibliotek/algoritmer/randomized-quicksort/pseudokode";
import { RandomizedPartitionSimulation, RandomizedQuicksortSimulation } from "../bibliotek/algoritmer/randomized-quicksort/Simulering";
import { RandomizedSelectSimulation } from "../bibliotek/algoritmer/randomized-select/Simulering";
import { SELECT_CODE } from "../bibliotek/algoritmer/select/pseudokode";
import { RANDOMIZED_PARTITION_CODE } from "../bibliotek/sortering/partition";
import { REC_ACT_CODE } from "../lectures/forelesning-07/lec7";
import { SimRodMemo, SimRodRecursion } from "../lectures/forelesning-06/lec6-rod";
import { N13VerifySim, N13_VERIFY_LONG } from "../lectures/forelesning-13/lec13";
import { SimulationPresentation } from "../../../components/lesson/StepPlayer/simulationPresentation";

type Line = { t: string; n?: string | number; ln?: number; hdr?: boolean };
type Aids = Omit<FlashcardLearningAids, "explanation"> & { analysisLabel?: string };
type Simulation = NonNullable<Aids["Simulation"]>;

const aids = new Map<string, Aids>();
const bank = ALG_BANK.flatMap<{ n: string }>(({ items }) => items);

function codeWindow(lines: readonly Line[], title = lines[0].t) {
  return function RuntimeCode({ active }: { active: string[] }) {
    return <PseudocodeWindow lines={lines} active={active} title={title} maxHeight={340} fontSize={13} lineHeight={1.5} />;
  };
}

function slideCode(title: string, lines: readonly string[]): Line[] {
  return [{ hdr: true, t: title }, ...lines.map((t, i) => ({ n: String(i + 1), ln: i + 1, t }))];
}

/** The code and the simulation of an algorithm. They come from the library, or from the bank until the algorithm has moved. */
function algorithm(name: string): { code?: readonly Line[]; Simulation?: ComponentType } {
  const moved = ALGORITHMS[name];
  if (moved) return moved;
  const item = bank.find(entry => entry.n === name);
  if (!item) throw new Error(`Unknown algorithm ${name}`);
  return { code: pseudoOf(item), Simulation: simOf(item) };
}

/** Reuse a named procedure from the algorithm, without copying or editing its lines. */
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

function set(slugs: string, value: Aids) {
  for (const slug of slugs.split(" ")) aids.set(`runtime-${slug}`, value);
}

function setAlgorithm(slugs: string, name: string, options: {
  procedure?: string;
  showSimulation?: boolean;
  simulationNote?: string;
  example?: ComponentType;
  active?: string[];
} = {}) {
  const { code, Simulation: OwnSimulation } = algorithm(name);
  const Component = options.example ?? (options.showSimulation ? OwnSimulation : undefined);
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

function insertion(values?: readonly number[]): Simulation {
  return simulation(() => <InsertionSortSimulation values={values} />);
}

// 1 · Analysere algoritmer
set("insertion-best", { Pseudocode: InsertionSortCode, Simulation: insertion([1, 2, 3, 4]), analysisLines: ["1", "4"] });
set("insertion-average", { Pseudocode: InsertionSortCode, Simulation: insertion(), analysisLines: ["4", "5", "6"] });
set("insertion-worst", { Pseudocode: InsertionSortCode, Simulation: insertion([4, 3, 2, 1]), analysisLines: ["4", "5", "6"] });

// 2a og 2b · Datastrukturer og reduksjoner
const stack = "Stakk: PUSH og POP";
setAlgorithm("push", stack, { procedure: "PUSH", showSimulation: true });
setAlgorithm("pop", stack, { procedure: "POP", showSimulation: true });
setAlgorithm("stack-empty", stack, { procedure: "STACK-EMPTY" });
const queue = "Kø: ENQUEUE og DEQUEUE";
setAlgorithm("enqueue", queue, { procedure: "ENQUEUE", showSimulation: true });
setAlgorithm("dequeue", queue, { procedure: "DEQUEUE", showSimulation: true });
const listInsert = "Lenket liste: LIST-PREPEND og LIST-INSERT";
setAlgorithm("list-prepend", listInsert, { procedure: "LIST-PREPEND", showSimulation: true });
setAlgorithm("list-insert", listInsert, { procedure: "LIST-INSERT", showSimulation: true });
const listDelete = "Lenket liste: LIST-SEARCH og LIST-DELETE";
setAlgorithm("list-search", listDelete, { procedure: "LIST-SEARCH" });
setAlgorithm("list-delete-double", listDelete, { procedure: "LIST-DELETE", showSimulation: true });
for (const operation of ["search", "insert", "delete"]) {
  setAlgorithm(`direct-address-${operation}`, "Direkte adressering", { procedure: `DIRECT-ADDRESS-${operation}` });
}
const chainedHash = "Hashtabell med kjeding: CHAINED-HASH-INSERT";
setAlgorithm("hash-insert", chainedHash, { procedure: "CHAINED-HASH-INSERT", showSimulation: true });
setAlgorithm("hash-search-expected hash-search-worst", chainedHash, { procedure: "CHAINED-HASH-SEARCH" });
setAlgorithm("hash-delete", chainedHash, { procedure: "CHAINED-HASH-DELETE" });
setAlgorithm("table-insert-amortized table-insert-worst", "Tabelldobling: TABLE-INSERT", { showSimulation: true });
setAlgorithm("multipop stack-amortized", "MULTIPOP (aggregert analyse)");
set("is-sorted-best is-sorted-worst", { Pseudocode: codeWindow(slideCode("IS-SORTED(A, n)", IS_SORTED_LINES)), analysisLines: ["1", "2"] });
set("sorts", { Pseudocode: codeWindow(slideCode("SORTS(A, π, n)", SORTS_LINES)), analysisLines: ["1", "2"] });

// 3 · Splitt og hersk
const bisect = "Binærsøk (Bisect)";
setAlgorithm("bisect", bisect, { example: () => <BinarySearchSimulation find="last" />, active: ["3", "6", "7"] });
setAlgorithm("bisect-best", bisect, { example: () => <BinarySearchSimulation find="first" />, active: ["3", "4", "5"] });
set("bisect-prime bisect-prime-best", { Pseudocode: codeWindow(BISECT_ITERATIVE_CODE), analysisLines: ["1", "2", "3"] });
setAlgorithm("merge", "Merge-Sort", { procedure: "MERGE", active: ["M1", "M2"] });
setAlgorithm("merge-sort", "Merge-Sort", { showSimulation: true, active: ["4", "5", "6", "M2"] });
set("partition", { Pseudocode: PartitionCode, Simulation: simulation(PartitionSimulation), analysisLines: ["P3", "P4", "P7"] });
for (const example of ["best", "average", "worst"] as const) {
  set(`quicksort-${example}`, { Pseudocode: codeWindow(QUICKSORT_CODE), Simulation: simulation(() => <QuicksortSimulation example={example} />), analysisLines: ["QS2", "QS3", "QS4", "P3"] });
}
for (const example of ["expected", "worst"] as const) {
  set(`randomized-quicksort-${example}`, { Pseudocode: codeWindow(RANDOMIZED_QUICKSORT_CODE), Simulation: simulation(() => <RandomizedQuicksortSimulation example={example} />), analysisLines: ["R2", "RP1", "P3"] });
}
set("randomized-partition", { Pseudocode: codeWindow(RANDOMIZED_PARTITION_CODE), Simulation: simulation(RandomizedPartitionSimulation), analysisLines: ["RP1", "RP2", "RP3", "P3"] });

// 4 · Rangering i lineær tid
setAlgorithm("counting-sort", "Counting-Sort", { showSimulation: true, active: ["1", "3", "5", "7"] });
setAlgorithm("radix-sort", "Radix-Sort", { showSimulation: true, active: ["1", "2"] });
setAlgorithm("bucket-sort-average", "Bucket-Sort", { showSimulation: true });
setAlgorithm("bucket-sort-worst", "Bucket-Sort", { example: () => <BucketSortSimulation example="worst" /> });
setAlgorithm("randomized-select-expected", "Randomized-Select", { showSimulation: true });
setAlgorithm("randomized-select-worst", "Randomized-Select", { example: () => <RandomizedSelectSimulation example="worst" /> });
set("select", { Pseudocode: codeWindow(SELECT_CODE), analysisLines: ["10", "12", "13", "18", "19"] });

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
setAlgorithm("max-heapify-best", "MAX-HEAPIFY", { example: () => <MaxHeapifySimulation example="best" /> });
setAlgorithm("max-heapify-worst", "MAX-HEAPIFY", { showSimulation: true });
setAlgorithm("build-max-heap", "BUILD-MAX-HEAP", { showSimulation: true });
setAlgorithm("heap-sort-best", "Heapsort", { example: () => <HeapsortSimulation example="best" /> });
setAlgorithm("heap-sort-average", "Heapsort", { showSimulation: true });
setAlgorithm("heap-sort-worst", "Heapsort");
const heapQueue = "Prioritetskø: Max-Heap-Insert og Max-Heap-Extract-Max";
setAlgorithm("max-heap-insert", heapQueue, { procedure: "MAX-HEAP-INSERT" });
setAlgorithm("max-heap-extract", heapQueue, { procedure: "MAX-HEAP-EXTRACT-MAX" });
setAlgorithm("max-heap-increase", heapQueue, { procedure: "MAX-HEAP-INCREASE-KEY" });
setAlgorithm("inorder-tree-walk", "INORDER-TREE-WALK", { showSimulation: true });
setAlgorithm("iterative-tree-search", "Tree-Search (iterativ og rekursiv)");
const treeNeighbors = "Tree-Minimum, Tree-Maximum, Tree-Successor og Tree-Predecessor";
setAlgorithm("tree-minimum", treeNeighbors, { procedure: "TREE-MINIMUM", example: () => <TreeNeighboursSimulation example="minimum" /> });
setAlgorithm("tree-maximum", treeNeighbors, { procedure: "TREE-MAXIMUM" });
setAlgorithm("tree-successor", treeNeighbors, { procedure: "TREE-SUCCESSOR", example: () => <TreeNeighboursSimulation example="successor" /> });
setAlgorithm("tree-insert tree-insert-expected", "Tree-Insert");
setAlgorithm("transplant", "Tree-Delete og Transplant", { procedure: "TRANSPLANT" });
setAlgorithm("tree-delete", "Tree-Delete og Transplant", { procedure: "TREE-DELETE" });

// 6 og 7 · Dynamisk programmering og grådighet
setAlgorithm("cut-rod", "Stavkapping, rekursiv (CUT-ROD)", { example: () => <SimRodRecursion fixed /> });
setAlgorithm("memoized-cut-rod", "Stavkapping med memoisering (CUT-ROD′)", { example: () => <SimRodMemo fixed /> });
setAlgorithm("bottom-up-cut-rod", "Stavkapping (Rod-Cutting)", { showSimulation: true });
setAlgorithm("print-cut-rod-solution rod-reconstruction", "Hent ut oppdelingen (PRINT-CUT-ROD-SOLUTION)");
setAlgorithm("lcs-length", "LCS-Length (lengste felles delsekvens)", { showSimulation: true });
setAlgorithm("print-lcs", "PRINT-LCS", { showSimulation: true });
setAlgorithm("knapsack-recursive", "Knapsack(n, W), rekursiv");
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
setAlgorithm("knapsack-bottom-up", "0-1 ryggsekk (Knapsack′)", { showSimulation: true });
setAlgorithm("subset-sum-table", "0-1 ryggsekk (Knapsack′)", {
  showSimulation: true,
  simulationNote: "For SUBSET-SUM bruker du samme tabellalgoritme med vekt lik verdi for hvert tall og kapasitet lik målet.",
});
setAlgorithm("knapsack-reconstruct", "Hent ut gjenstandene (HENT-UT)", {
  showSimulation: true,
  active: ["t2", "t3", "t6"],
});
setAlgorithm("greedy-activity-selector", "Aktivitetsutvelgelse", { showSimulation: true });
setAlgorithm("activity-sort", "Aktivitetsutvelgelse");
set("recursive-activity-selector", { Pseudocode: codeWindow(REC_ACT_CODE), analysisLines: ["1", "2", "5"] });
setAlgorithm("huffman", "Huffman-koding", { showSimulation: true });
setAlgorithm("decode-pfc", "Decode-PFC", { showSimulation: true });

setAlgorithm("bst-height-search", "Tree-Search (iterativ og rekursiv)", {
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
setAlgorithm("bfs-list", bfs, { showSimulation: true });
setAlgorithm("bfs-list-best", bfs);
setAlgorithm("all-pairs-bfs", bfs, {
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
setAlgorithm("dfs-list", dfs, { showSimulation: true });
setAlgorithm("dfs-visit", dfs, { procedure: "DFS-Visit", showSimulation: true });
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
setAlgorithm("print-path", "PRINT-PATH (sti fra π)", { showSimulation: true });
setAlgorithm("topological-sort", "Topological-Sort", { showSimulation: true });
setAlgorithm("strongly-connected-components", "Strongly-Connected-Components", { showSimulation: true });
const unionFind = "Disjunkte mengder: Make-Set, Find-Set og Union";
for (const [slugs, name] of [
  ["make-set", "Make-Set"], ["link", "Link"], ["find-set-amortized find-set-worst", "Find-Set"],
  ["union-amortized", "Union"], ["same-component", "Same-Component"],
]) {
  setAlgorithm(slugs, unionFind, { procedure: name, example: name === "Same-Component" || slugs.includes("worst") ? undefined : DisjointSetsSimulation });
}
setAlgorithm("connected-components", "Connected-Components og Same-Component", { showSimulation: true });
setAlgorithm("kruskal", "MST-Kruskal", { showSimulation: true });
setAlgorithm("prim-binary", "MST-Prim", { showSimulation: true });
setAlgorithm("prim-fibonacci", "MST-Prim");
setAlgorithm("relax", "RELAX", { showSimulation: true });
setAlgorithm("bellman-ford", "Bellman-Ford", { showSimulation: true });
setAlgorithm("dag-shortest-paths", "DAG-Shortest-Paths", { showSimulation: true });
setAlgorithm("dijkstra-binary dijkstra-binary-reachable", "Dijkstra", {
  showSimulation: true,
  simulationNote: "Eksemplet viser uttaksrekkefølgen og relaksjonene. Køen er vist i sortert rekkefølge uten haugsteg.",
});
setAlgorithm("dijkstra-fibonacci", "Dijkstra");

// 11 og 12 · Matrisealgoritmer og maks-flyt
setAlgorithm("floyd-warshall", "Floyd-Warshall", { showSimulation: true });
setAlgorithm("transitive-closure", "Transitive-Closure", { showSimulation: true });
setAlgorithm("print-all-pairs", "PRINT-ALL-PAIRS-SHORTEST-PATH", { showSimulation: true });
setAlgorithm("residual-network", "Restnett og forøkende sti", { showSimulation: true });
setAlgorithm("ford-fulkerson", "Ford-Fulkerson-Method og Ford-Fulkerson", { showSimulation: true });
setAlgorithm("ford-fulkerson-rational", "Ford-Fulkerson-Method og Ford-Fulkerson");
setAlgorithm("edmonds-karp", "Edmonds-Karp", { showSimulation: true });
setAlgorithm("augmenting-path", bfs, {
  simulationNote: "Simuleringen viser BFS. For å finne én forøkende sti kjøres det på restkantene med positiv restkapasitet.",
  showSimulation: true,
});
setAlgorithm("min-cut", "Minimalt snitt (maks-flyt/min-snitt)", { showSimulation: true });
setAlgorithm("bipartite-matching", "Bipartitt matching med maks-flyt", { showSimulation: true });

// 13 og 14 · Verifikasjon og terskelsøk
setAlgorithm("verify-short-path", "VERIFY-SHORT-PATH", { example: () => <N13VerifySim validOnly />, active: ["5", "6"] });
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
setAlgorithm("find-shortest-path", "Søk vha. beslutning (FIND-PATH)", { procedure: "FIND-SHORTEST-PATH", active: ["1", "2"] });
setAlgorithm("weighted-threshold-search", "Søk vha. beslutning (FIND-PATH)", { procedure: "FIND-SHORTEST-WEIGHTED-PATH" });

export function runtimeLearningAids(slug: string): Aids | undefined {
  return aids.get(slug);
}
