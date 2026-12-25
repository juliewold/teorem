import type { ComponentType } from "react";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { BELLMAN_FORD_FACTS } from "./bellman-ford/fakta";
import { BELLMAN_FORD_CODE } from "./bellman-ford/pseudokode";
import { BellmanFordSimulation } from "./bellman-ford/Simulering";
import { BISECT_FACTS } from "./binary-search/fakta";
import { BISECT_CODE } from "./binary-search/pseudokode";
import { BinarySearchSimulation } from "./binary-search/Simulering";
import { BIPARTITE_MATCHING_FACTS } from "./bipartite-matching/fakta";
import { BipartiteMatchingSimulation } from "./bipartite-matching/Simulering";
import { BUCKET_SORT_FACTS } from "./bucket-sort/fakta";
import { BUCKET_SORT_CODE } from "./bucket-sort/pseudokode";
import { BucketSortSimulation } from "./bucket-sort/Simulering";
import { BUILD_MAX_HEAP_FACTS } from "./build-max-heap/fakta";
import { BUILD_MAX_HEAP_CODE } from "./build-max-heap/pseudokode";
import { BuildMaxHeapSimulation } from "./build-max-heap/Simulering";
import { COUNTING_SORT_FACTS } from "./counting-sort/fakta";
import { COUNTING_SORT_CODE } from "./counting-sort/pseudokode";
import { CountingSortSimulation } from "./counting-sort/Simulering";
import { DAG_FACTS } from "./dag-shortest-paths/fakta";
import { DAG_CODE } from "./dag-shortest-paths/pseudokode";
import { DagSimulation } from "./dag-shortest-paths/Simulering";
import { DIJKSTRA_FACTS } from "./dijkstra/fakta";
import { DIJKSTRA_CODE } from "./dijkstra/pseudokode";
import { DijkstraSimulation } from "./dijkstra/Simulering";
import { EDMONDS_KARP_FACTS } from "./edmonds-karp/fakta";
import { EdmondsKarpSimulation } from "./edmonds-karp/Simulering";
import type { AlgorithmFacts } from "./fakta";
import { FLOYD_FACTS } from "./floyd-warshall/fakta";
import { FLOYD_CODE } from "./floyd-warshall/pseudokode";
import { FloydSimulation } from "./floyd-warshall/Simulering";
import { FORD_FULKERSON_FACTS } from "./ford-fulkerson/fakta";
import { FORD_FULKERSON_CODE } from "./ford-fulkerson/pseudokode";
import { FordFulkersonSimulation } from "./ford-fulkerson/Simulering";
import { PRIORITY_QUEUE_FACTS } from "./heap-priority-queue/fakta";
import { PRIORITY_QUEUE_CODE } from "./heap-priority-queue/pseudokode";
import { PriorityQueueSimulation } from "./heap-priority-queue/Simulering";
import { HEAPSORT_FACTS } from "./heapsort/fakta";
import { HEAPSORT_CODE } from "./heapsort/pseudokode";
import { HeapsortSimulation } from "./heapsort/Simulering";
import { INITIALIZE_FACTS } from "./initialize-single-source/fakta";
import { INITIALIZE_CODE } from "./initialize-single-source/pseudokode";
import { INORDER_FACTS } from "./inorder-tree-walk/fakta";
import { INORDER_CODE } from "./inorder-tree-walk/pseudokode";
import { InorderSimulation } from "./inorder-tree-walk/Simulering";
import { INSERTION_SORT_FACTS } from "./insertion-sort/fakta";
import { INSERTION_SORT_CODE } from "./insertion-sort/pseudokode";
import { InsertionSortSimulation } from "./insertion-sort/Simulering";
import { MAX_HEAPIFY_FACTS } from "./max-heapify/fakta";
import { MAX_HEAPIFY_CODE } from "./max-heapify/pseudokode";
import { MaxHeapifySimulation } from "./max-heapify/Simulering";
import { MERGE_SORT_FACTS } from "./merge-sort/fakta";
import { MERGE_SORT_CODE } from "./merge-sort/pseudokode";
import { MergeSortSimulation } from "./merge-sort/Simulering";
import { MINIMUM_CUT_FACTS } from "./minimum-cut/fakta";
import { MinimumCutSimulation } from "./minimum-cut/Simulering";
import { PRINT_ALL_PAIRS_FACTS } from "./print-all-pairs/fakta";
import { PRINT_ALL_PAIRS_CODE } from "./print-all-pairs/pseudokode";
import { PrintAllPairsSimulation } from "./print-all-pairs/Simulering";
import { PRINT_PATH_FACTS } from "./print-path/fakta";
import { PRINT_PATH_CODE } from "./print-path/pseudokode";
import { PrintPathSimulation } from "./print-path/Simulering";
import { QUICKSORT_FACTS } from "./quicksort/fakta";
import { QUICKSORT_CODE } from "./quicksort/pseudokode";
import { QuicksortSimulation } from "./quicksort/Simulering";
import { RADIX_SORT_FACTS } from "./radix-sort/fakta";
import { RADIX_SORT_CODE } from "./radix-sort/pseudokode";
import { RadixSortSimulation } from "./radix-sort/Simulering";
import { RANDOMIZED_QUICKSORT_FACTS } from "./randomized-quicksort/fakta";
import { RANDOMIZED_QUICKSORT_CODE } from "./randomized-quicksort/pseudokode";
import { RandomizedQuicksortSimulation } from "./randomized-quicksort/Simulering";
import { RANDOMIZED_SELECT_FACTS } from "./randomized-select/fakta";
import { RANDOMIZED_SELECT_CODE } from "./randomized-select/pseudokode";
import { RandomizedSelectSimulation } from "./randomized-select/Simulering";
import { RELAX_FACTS } from "./relax/fakta";
import { RELAX_CODE } from "./relax/pseudokode";
import { RelaxSimulation } from "./relax/Simulering";
import { RESIDUAL_NETWORK_FACTS } from "./residual-network/fakta";
import { ResidualNetworkSimulation } from "./residual-network/Simulering";
import { ROOTED_TREES_FACTS } from "./rooted-trees/fakta";
import { FirstChildNextSibling } from "./rooted-trees/Figur";
import { SELECT_FACTS } from "./select/fakta";
import { SELECT_CODE } from "./select/pseudokode";
import { TRANSITIVE_FACTS } from "./transitive-closure/fakta";
import { TRANSITIVE_CODE } from "./transitive-closure/pseudokode";
import { TransitiveSimulation } from "./transitive-closure/Simulering";
import { TREE_DELETE_FACTS } from "./tree-delete/fakta";
import { TREE_DELETE_CODE } from "./tree-delete/pseudokode";
import { TREE_INSERT_FACTS } from "./tree-insert/fakta";
import { TREE_INSERT_CODE } from "./tree-insert/pseudokode";
import { TreeInsertSimulation } from "./tree-insert/Simulering";
import { TREE_NEIGHBOURS_FACTS } from "./tree-neighbours/fakta";
import { TREE_NEIGHBOURS_CODE } from "./tree-neighbours/pseudokode";
import { TreeNeighboursSimulation } from "./tree-neighbours/Simulering";
import { TREE_SEARCH_FACTS } from "./tree-search/fakta";
import { ITERATIVE_TREE_SEARCH_CODE } from "./tree-search/pseudokode";
import { TreeSearchSimulation } from "./tree-search/Simulering";

/** What the library knows about an algorithm. Some have no simulation, and some have no code of their own. `Figure` is shown when there is neither. */
export type LibraryAlgorithm = { facts: AlgorithmFacts; code?: readonly CodeLine[]; Simulation?: ComponentType; Figure?: ComponentType };

/** Every algorithm in the library, by its name in the algorithm bank. The bank and the flashcards look algorithms up here. */
export const ALGORITHMS: Readonly<Record<string, LibraryAlgorithm | undefined>> = {
  "Insertion-Sort": { facts: INSERTION_SORT_FACTS, code: INSERTION_SORT_CODE, Simulation: InsertionSortSimulation },
  "Merge-Sort": { facts: MERGE_SORT_FACTS, code: MERGE_SORT_CODE, Simulation: MergeSortSimulation },
  "Quicksort": { facts: QUICKSORT_FACTS, code: QUICKSORT_CODE, Simulation: QuicksortSimulation },
  "Randomized-Quicksort": { facts: RANDOMIZED_QUICKSORT_FACTS, code: RANDOMIZED_QUICKSORT_CODE, Simulation: RandomizedQuicksortSimulation },
  "Counting-Sort": { facts: COUNTING_SORT_FACTS, code: COUNTING_SORT_CODE, Simulation: CountingSortSimulation },
  "Radix-Sort": { facts: RADIX_SORT_FACTS, code: RADIX_SORT_CODE, Simulation: RadixSortSimulation },
  "Bucket-Sort": { facts: BUCKET_SORT_FACTS, code: BUCKET_SORT_CODE, Simulation: BucketSortSimulation },
  "Binærsøk (Bisect)": { facts: BISECT_FACTS, code: BISECT_CODE, Simulation: BinarySearchSimulation },
  "Randomized-Select": { facts: RANDOMIZED_SELECT_FACTS, code: RANDOMIZED_SELECT_CODE, Simulation: RandomizedSelectSimulation },
  "Select": { facts: SELECT_FACTS, code: SELECT_CODE },
  "Heapsort": { facts: HEAPSORT_FACTS, code: HEAPSORT_CODE, Simulation: HeapsortSimulation },
  "MAX-HEAPIFY": { facts: MAX_HEAPIFY_FACTS, code: MAX_HEAPIFY_CODE, Simulation: MaxHeapifySimulation },
  "BUILD-MAX-HEAP": { facts: BUILD_MAX_HEAP_FACTS, code: BUILD_MAX_HEAP_CODE, Simulation: BuildMaxHeapSimulation },
  "Prioritetskø: Max-Heap-Insert og Max-Heap-Extract-Max": { facts: PRIORITY_QUEUE_FACTS, code: PRIORITY_QUEUE_CODE, Simulation: PriorityQueueSimulation },
  "Tree-Search (iterativ og rekursiv)": { facts: TREE_SEARCH_FACTS, code: ITERATIVE_TREE_SEARCH_CODE, Simulation: TreeSearchSimulation },
  "Tree-Minimum, Tree-Maximum, Tree-Successor og Tree-Predecessor": { facts: TREE_NEIGHBOURS_FACTS, code: TREE_NEIGHBOURS_CODE, Simulation: TreeNeighboursSimulation },
  "INORDER-TREE-WALK": { facts: INORDER_FACTS, code: INORDER_CODE, Simulation: InorderSimulation },
  "Tree-Insert": { facts: TREE_INSERT_FACTS, code: TREE_INSERT_CODE, Simulation: TreeInsertSimulation },
  "Tree-Delete og Transplant": { facts: TREE_DELETE_FACTS, code: TREE_DELETE_CODE },
  "Rotfestede trær": { facts: ROOTED_TREES_FACTS, Figure: FirstChildNextSibling },
  "Dijkstra": { facts: DIJKSTRA_FACTS, code: DIJKSTRA_CODE, Simulation: DijkstraSimulation },
  "Bellman-Ford": { facts: BELLMAN_FORD_FACTS, code: BELLMAN_FORD_CODE, Simulation: BellmanFordSimulation },
  "DAG-Shortest-Paths": { facts: DAG_FACTS, code: DAG_CODE, Simulation: DagSimulation },
  "Initialize-Single-Source": { facts: INITIALIZE_FACTS, code: INITIALIZE_CODE },
  "RELAX": { facts: RELAX_FACTS, code: RELAX_CODE, Simulation: RelaxSimulation },
  "PRINT-PATH (sti fra π)": { facts: PRINT_PATH_FACTS, code: PRINT_PATH_CODE, Simulation: PrintPathSimulation },
  "Floyd-Warshall": { facts: FLOYD_FACTS, code: FLOYD_CODE, Simulation: FloydSimulation },
  "PRINT-ALL-PAIRS-SHORTEST-PATH": { facts: PRINT_ALL_PAIRS_FACTS, code: PRINT_ALL_PAIRS_CODE, Simulation: PrintAllPairsSimulation },
  "Transitive-Closure": { facts: TRANSITIVE_FACTS, code: TRANSITIVE_CODE, Simulation: TransitiveSimulation },
  "Ford-Fulkerson-Method og Ford-Fulkerson": { facts: FORD_FULKERSON_FACTS, code: FORD_FULKERSON_CODE, Simulation: FordFulkersonSimulation },
  "Edmonds-Karp": { facts: EDMONDS_KARP_FACTS, Simulation: EdmondsKarpSimulation },
  "Restnett og forøkende sti": { facts: RESIDUAL_NETWORK_FACTS, Simulation: ResidualNetworkSimulation },
  "Minimalt snitt (maks-flyt/min-snitt)": { facts: MINIMUM_CUT_FACTS, Simulation: MinimumCutSimulation },
  "Bipartitt matching med maks-flyt": { facts: BIPARTITE_MATCHING_FACTS, Simulation: BipartiteMatchingSimulation },
};
