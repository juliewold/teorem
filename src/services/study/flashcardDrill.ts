// Builds practice sessions where all running times for one algorithm are answered together.
// Grouping is only a view: card IDs, database rows and progress stay as they are.
import type { PracticeLength, PracticeOrder } from "./flashcardPracticeOrder";
import { gradeRuntimeAnswer, isAsymptoticAnswer } from "./runtimeAnswerGrading.ts";

export type DrillCategory = "mixed" | "runtime" | "theory";
export type DrillMode = "flip" | "choice" | "typed";

export type DrillCard = {
  id: string;
  slug: string;
  question: string;
  answer: string;
  multipleChoice: boolean;
  distractors: string[];
};

export type DrillUnit<Card extends DrillCard = DrillCard> =
  | { kind: "runtime"; key: string; title: string; items: { label: string; card: Card }[] }
  | { kind: "theory"; key: string; card: Card };

// Cards whose slug alone does not tell which algorithm they belong to: slug -> [group, label].
const grouped: Record<string, [string, string]> = {
  "bfs-list": ["bfs", "Nabolister, verste tilfelle"],
  "bfs-list-best": ["bfs", "Nabolister, beste tilfelle"],
  "bfs-matrix": ["bfs", "Nabomatrise, verste tilfelle"],
  "dfs-list": ["dfs", "Nabolister"],
  "dfs-matrix": ["dfs", "Nabomatrise"],
  "dfs-visit": ["dfs", "DFS-Visit"],
  "dfs-stack": ["dfs", "Med eksplisitt stakk"],
  "dijkstra-array": ["dijkstra", "Tabell med lineært søk"],
  "dijkstra-binary": ["dijkstra", "Binær haug"],
  "dijkstra-binary-reachable": ["dijkstra", "Binær haug, alle noder nås"],
  "dijkstra-fibonacci": ["dijkstra", "Fibonacci-haug"],
  "prim-binary": ["prim", "Binær haug"],
  "prim-fibonacci": ["prim", "Fibonacci-haug"],
  "prim-matrix": ["prim", "Nabomatrise"],
  "ford-fulkerson": ["ford-fulkerson", "Heltallskapasiteter"],
  "ford-fulkerson-rational": ["ford-fulkerson", "Rasjonale kapasiteter"],
  "cut-rod": ["cut-rod", "Cut-Rod uten memoisering"],
  "memoized-cut-rod": ["cut-rod", "Memoized-Cut-Rod"],
  "bottom-up-cut-rod": ["cut-rod", "Bottom-Up-Cut-Rod"],
  "extended-bottom-up-cut-rod": ["cut-rod", "Extended-Bottom-Up-Cut-Rod"],
  "print-cut-rod-solution": ["cut-rod", "Beregning og utskrift"],
  "rod-reconstruction": ["cut-rod", "Bare utskriften"],
  "knapsack-recursive": ["knapsack", "Uten memoisering"],
  "knapsack-memoized": ["knapsack", "Memoisert"],
  "knapsack-bottom-up": ["knapsack", "Bottom-up (Knapsack′)"],
  "knapsack-reconstruct": ["knapsack", "Hente ut løsningen"],
  "lcs-length": ["lcs", "LCS-Length"],
  "print-lcs": ["lcs", "Print-LCS"],
  "tree-search-best": ["tree-search", "Beste tilfelle"],
  "tree-search-worst": ["tree-search", "Verste tilfelle"],
  "iterative-tree-search": ["tree-search", "Iterativ, høyde h"],
  "random-bst-search": ["tree-search", "Forventet, tilfeldig tre"],
  "bst-height-search": ["tree-search", "Forventet dyreste søk"],
  "tree-minimum": ["tree-queries", "Tree-Minimum"],
  "tree-maximum": ["tree-queries", "Tree-Maximum"],
  "tree-successor": ["tree-queries", "Tree-Successor"],
  "tree-predecessor": ["tree-queries", "Tree-Predecessor"],
  "tree-insert": ["tree-insert", "Verste tilfelle"],
  "tree-insert-expected": ["tree-insert", "Forventet"],
  "transplant": ["tree-delete", "Transplant"],
  "tree-delete": ["tree-delete", "Tree-Delete"],
  "parent": ["heap-index", "Parent"],
  "left": ["heap-index", "Left"],
  "right": ["heap-index", "Right"],
  "max-heapify-best": ["heapify", "Max-Heapify, beste tilfelle"],
  "max-heapify-worst": ["heapify", "Max-Heapify, verste tilfelle"],
  "min-heapify": ["heapify", "Min-Heapify, verste tilfelle"],
  "build-max-heap": ["build-heap", "Build-Max-Heap"],
  "build-min-heap": ["build-heap", "Build-Min-Heap"],
  "max-heap-maximum": ["max-heap", "Maximum"],
  "max-heap-insert": ["max-heap", "Insert"],
  "max-heap-extract": ["max-heap", "Extract-Max"],
  "max-heap-increase": ["max-heap", "Increase-Key"],
  "min-heap-minimum": ["min-heap", "Minimum"],
  "min-heap-insert": ["min-heap", "Insert"],
  "min-heap-extract": ["min-heap", "Extract-Min"],
  "min-heap-decrease": ["min-heap", "Decrease-Key"],
  "partition": ["partition", "Partition"],
  "randomized-partition": ["partition", "Randomized-Partition"],
  "partition-around": ["partition", "Partition-Around"],
  "select": ["select", "Verste tilfelle"],
  "select-smallest": ["select", "De k minste elementene"],
  "make-set": ["disjoint-sets", "Make-Set"],
  "link": ["disjoint-sets", "Link"],
  "find-set-worst": ["disjoint-sets", "Find-Set, ett kall"],
  "find-set-amortized": ["disjoint-sets", "Find-Set, amortisert"],
  "union-amortized": ["disjoint-sets", "Union, amortisert"],
  "same-component": ["components", "Same-Component"],
  "connected-components": ["components", "Connected-Components"],
  "recursive-activity-selector": ["activity", "Rekursiv, ferdig sortert"],
  "greedy-activity-selector": ["activity", "Iterativ, ferdig sortert"],
  "activity-sort": ["activity", "Inkludert sortering"],
  "adjacency-list-edge": ["edge-lookup", "Naboliste"],
  "adjacency-matrix-edge": ["edge-lookup", "Nabomatrise"],
  "init-single-source": ["relaxation", "Initialize-Single-Source"],
  "relax": ["relaxation", "Relax"],
  "verify-short-path": ["verify-path", "Verify-Short-Path"],
  "verify-long-path": ["verify-path", "Verify-Long-Path"],
  "find-shortest-path": ["threshold-search", "Uvektet (Find-Shortest-Path)"],
  "weighted-threshold-search": ["threshold-search", "Vektet, antall terskelsøk"],
};

const titles: Record<string, string> = {
  "insertion": "Insertion-Sort",
  "bfs": "BFS",
  "dfs": "DFS",
  "dijkstra": "Dijkstra",
  "prim": "MST-Prim",
  "kruskal": "MST-Kruskal",
  "cut-rod": "Stavkapping",
  "knapsack": "0-1-ryggsekk",
  "lcs": "LCS",
  "tree-search": "Søk i binært søketre",
  "tree-queries": "Spørringer i binært søketre",
  "tree-insert": "Tree-Insert",
  "tree-delete": "Sletting i binært søketre",
  "heap-index": "Haugindekser",
  "heapify": "Heapify",
  "build-heap": "Bygge haug",
  "max-heap": "Maks-prioritetskø",
  "min-heap": "Min-prioritetskø",
  "heap-sort": "Heapsort",
  "quicksort": "Quicksort",
  "partition": "Partisjonering",
  "bisect-prime": "Bisect′",
  "comparison-sort-lower": "Sammenligningssortering (nedre grense)",
  "disjoint-sets": "Disjunkte mengder",
  "components": "Sammenhengende komponenter",
  "activity": "Aktivitetsutvelgelse",
  "huffman": "Huffman",
  "decode-pfc": "Decode-PFC",
  "edge-lookup": "Kantoppslag i graf",
  "relaxation": "Initialisering og relaksering",
  "verify-path": "Verifisering av sti",
  "threshold-search": "Terskelsøk",
  "lcs-length": "LCS-Length",
  "print-all-pairs": "Print-All-Pairs-Shortest-Path",
  "all-pairs-bfs": "BFS fra alle noder",
  "bipartite-matching": "Bipartitt matching",
  "residual-network": "Restnettverk",
  "augmenting-path": "Forøkende sti",
  "min-cut": "Minimalt snitt",
  "subset-sum-table": "Subset-Sum med tabell",
};

const titleCase = (slug: string) =>
  slug.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("-");

const caseLabel = (question: string) =>
  /beste tilfelle/i.test(question) ? "Beste tilfelle"
    : /verste tilfelle/i.test(question) ? "Verste tilfelle"
      : /gjennomsnitt/i.test(question) ? "Gjennomsnitt"
        : /amortisert/i.test(question) ? "Amortisert"
          : /forvent/i.test(question) ? "Forventet"
            : "Kjøretid";

// Forms that equal the answer under the assumptions in the question, for example lg E = Θ(lg V)
// in a connected simple graph.
const equivalentAnswers: Record<string, string[]> = {
  "runtime-kruskal": ["O(E lg E)"],
  "runtime-prim-binary": ["O(E lg E)", "O((V+E) lg V)"],
  "runtime-dijkstra-binary-reachable": ["O((V+E) lg V)"],
};

export const gradeCardAnswer = (input: string, card: Pick<DrillCard, "slug" | "answer">) =>
  gradeRuntimeAnswer(input, card.answer, equivalentAnswers[card.slug]);

export const isRuntimeDrillCard = (card: DrillCard) =>
  card.slug.startsWith("runtime-") && isAsymptoticAnswer(card.answer);

export const runtimeGroupOf = (card: DrillCard) => {
  const name = card.slug.replace(/^runtime-/, "");
  const [key, label] = grouped[name]
    ?? [name.replace(/-(best|worst|average|expected|amortized)$/, ""), caseLabel(card.question)];
  return { key, label, title: titles[key] ?? titleCase(key) };
};

export const shuffled = <Value>(values: readonly Value[]) => {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
};

const levelRank = { red: 0, yellow: 2, green: 3 };

/** One unit per algorithm or theory card. Order and length apply to units, so groups are never split. */
export const buildDrillUnits = <Card extends DrillCard>(
  cards: readonly Card[],
  options: {
    category: DrillCategory;
    order: PracticeOrder;
    length: PracticeLength;
    progress: ReadonlyMap<string, { level: "red" | "yellow" | "green" }>;
    curriculumRank: (card: Card) => number;
  },
): DrillUnit<Card>[] => {
  const { category, order, length, progress, curriculumRank } = options;
  const sorted = [...new Map(cards.map((card) => [card.id, card])).values()]
    .sort((first, second) => curriculumRank(first) - curriculumRank(second));
  const units: DrillUnit<Card>[] = [];
  const groups = new Map<string, Extract<DrillUnit<Card>, { kind: "runtime" }>>();

  for (const card of sorted) {
    if (isRuntimeDrillCard(card)) {
      if (category === "theory") continue;
      const { key, label, title } = runtimeGroupOf(card);
      let group = groups.get(key);
      if (!group) {
        group = { kind: "runtime", key, title, items: [] };
        groups.set(key, group);
        units.push(group);
      }
      group.items.push({ label, card });
    } else if (category !== "runtime") {
      units.push({ kind: "theory", key: card.id, card });
    }
  }

  let result = units;
  if (order !== "curriculum") {
    result = shuffled(units);
    if (order === "practice") {
      const rank = (unit: DrillUnit<Card>) =>
        Math.min(...cardsOfUnit(unit).map((card) => {
          const level = progress.get(card.id)?.level;
          return level ? levelRank[level] : 1;
        }));
      result.sort((first, second) => rank(first) - rank(second));
    }
  }
  return length === "all" ? result : result.slice(0, length);
};

export const cardsOfUnit = <Card extends DrillCard>(unit: DrillUnit<Card>): Card[] =>
  unit.kind === "runtime" ? unit.items.map(({ card }) => card) : [unit.card];

/**
 * One card on screen. A grouped algorithm gives one step per running time, in its own order, so the
 * learner moves between running times with Forrige and Neste. A theory card is one step.
 * The units themselves are unchanged, so grouping, counts and repetition still work on units.
 */
export type DrillStep<Card extends DrillCard = DrillCard> = {
  key: string;
  unit: DrillUnit<Card>;
  /** Index of the unit in the session. */
  unitIndex: number;
  item: { label: string; card: Card };
  /** Position inside the unit, starting at 1, and the number of items in the unit. */
  position: number;
  size: number;
};

export const drillStepsOf = <Card extends DrillCard>(units: readonly DrillUnit<Card>[]): DrillStep<Card>[] =>
  units.flatMap((unit, unitIndex) => {
    const items = unit.kind === "runtime" ? unit.items : [{ label: "", card: unit.card }];
    return items.map((item, index) => ({
      key: `${unit.key}:${item.card.id}`,
      unit,
      unitIndex,
      item,
      position: index + 1,
      size: items.length,
    }));
  });

/**
 * Units worth another round. A checked answer counts when it was wrong, whatever the mastery level.
 * A card that was only flipped counts when the learner rated it red or yellow in this session.
 */
export const unitsToRepeat = <Card extends DrillCard>(
  units: readonly DrillUnit<Card>[],
  graded: ReadonlyMap<string, boolean>,
  rated: ReadonlySet<string>,
  levelOf: (cardId: string) => "red" | "yellow" | "green" | undefined,
): DrillUnit<Card>[] =>
  units.filter((unit) =>
    cardsOfUnit(unit).some((card) => {
      if (graded.has(card.id)) return !graded.get(card.id);
      const level = rated.has(card.id) ? levelOf(card.id) : undefined;
      return level === "red" || level === "yellow";
    }),
  );

const fallbackRunningTimes = ["1", "\\lg n", "n", "n\\lg n", "n^2", "n^3", "V+E", "V^2", "E\\lg V", "VE"];

// Four older theory cards were saved without answer choices. Choices saved in admin win over these.
const fallbackDistractors: Record<string, string[]> = {
  "runtime-np-reduction-direction": [
    "Fra $B$ til et kjent NP-hardt problem $A$: $B \\leq_P A$.",
    "Fra $B$ til et problem i P: $B$ må kunne løses raskt.",
    "Retningen spiller ingen rolle så lenge reduksjonen er polynomisk.",
  ],
  "runtime-np-complete-definition": [
    "Det må være NP-hardt, men trenger ikke være i NP.",
    "Det må være i NP, men ikke i P.",
    "Det må være både i NP og i co-NP.",
  ],
  "runtime-p-equals-np-consequence": [
    "Bare det problemet havner i P.",
    "NP og co-NP må da være ulike.",
    "Ingenting, siden reduksjoner bare går én vei.",
  ],
  "runtime-cook-levin-idea": [
    "Fordi CIRCUIT-SAT kan reduseres til SAT i polynomisk tid.",
    "Fordi en krets kan evalueres i polynomisk tid for en gitt input.",
    "Fordi CLIQUE kan reduseres til CIRCUIT-SAT, og CLIQUE ligger i P.",
  ],
};

/** Four shuffled choices, or an empty list when the card can only be flipped. */
export const choicesFor = (card: DrillCard): string[] => {
  const saved = card.distractors.length === 3 ? card.distractors : fallbackDistractors[card.slug];
  if (saved) return shuffled([card.answer, ...saved]);
  if (!isRuntimeDrillCard(card)) return [];
  const notation = /\\Theta|Θ/.test(card.answer) ? "\\Theta" : /\\Omega|Ω/.test(card.answer) ? "\\Omega" : "O";
  const wrong = shuffled(fallbackRunningTimes.map((body) => `$${notation}(${body})$`))
    .filter((option) => !gradeCardAnswer(option, card).correct);
  return shuffled([card.answer, ...wrong.slice(0, 3)]);
};
