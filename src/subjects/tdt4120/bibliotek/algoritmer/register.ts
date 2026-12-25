import type { ComponentType } from "react";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { ACTIVITY_SELECTOR_FACTS } from "./activity-selector/fakta";
import { ACTIVITY_SELECTOR_CODE } from "./activity-selector/pseudokode";
import { ActivitySelectorSimulation } from "./activity-selector/Simulering";
import { ARRAY_ADDRESSING_FACTS } from "./array-addressing/fakta";
import { BELLMAN_FORD_FACTS } from "./bellman-ford/fakta";
import { BELLMAN_FORD_CODE } from "./bellman-ford/pseudokode";
import { BellmanFordSimulation } from "./bellman-ford/Simulering";
import { BFS_PRINT_PATH_FACTS } from "./bfs-print-path/fakta";
import { BFS_PRINT_PATH_CODE } from "./bfs-print-path/pseudokode";
import { BfsPrintPathSimulation } from "./bfs-print-path/Simulering";
import { BFS_FACTS } from "./bfs/fakta";
import { BFS_CODE } from "./bfs/pseudokode";
import { BfsSimulation } from "./bfs/Simulering";
import { BISECT_FACTS } from "./binary-search/fakta";
import { BISECT_CODE } from "./binary-search/pseudokode";
import { BinarySearchSimulation } from "./binary-search/Simulering";
import { BIPARTITE_MATCHING_FACTS } from "./bipartite-matching/fakta";
import { BipartiteMatchingSimulation } from "./bipartite-matching/Simulering";
import { BOTTOM_UP_CUT_ROD_FACTS } from "./bottom-up-cut-rod/fakta";
import { BOTTOM_UP_CUT_ROD_CODE } from "./bottom-up-cut-rod/pseudokode";
import { BottomUpCutRodSimulation } from "./bottom-up-cut-rod/Simulering";
import { BUCKET_SORT_FACTS } from "./bucket-sort/fakta";
import { BUCKET_SORT_CODE } from "./bucket-sort/pseudokode";
import { BucketSortSimulation } from "./bucket-sort/Simulering";
import { BUILD_MAX_HEAP_FACTS } from "./build-max-heap/fakta";
import { BUILD_MAX_HEAP_CODE } from "./build-max-heap/pseudokode";
import { BuildMaxHeapSimulation } from "./build-max-heap/Simulering";
import { CHAINED_HASH_FACTS } from "./chained-hash/fakta";
import { CHAINED_HASH_CODE } from "./chained-hash/pseudokode";
import { ChainedHashSimulation } from "./chained-hash/Simulering";
import { CIRCUIT_SAT_FACTS } from "./circuit-sat/fakta";
import { CLIQUE_FACTS } from "./clique/fakta";
import { CONNECTED_COMPONENTS_FACTS } from "./connected-components/fakta";
import { CONNECTED_COMPONENTS_CODE } from "./connected-components/pseudokode";
import { ConnectedComponentsSimulation } from "./connected-components/Simulering";
import { COUNTING_SORT_FACTS } from "./counting-sort/fakta";
import { COUNTING_SORT_CODE } from "./counting-sort/pseudokode";
import { CountingSortSimulation } from "./counting-sort/Simulering";
import { CUT_ROD_FACTS } from "./cut-rod/fakta";
import { CUT_ROD_CODE } from "./cut-rod/pseudokode";
import { CutRodSimulation } from "./cut-rod/Simulering";
import { DAG_FACTS } from "./dag-shortest-paths/fakta";
import { DAG_CODE } from "./dag-shortest-paths/pseudokode";
import { DagSimulation } from "./dag-shortest-paths/Simulering";
import { DECODE_PFC_FACTS } from "./decode-pfc/fakta";
import { DECODE_PFC_CODE } from "./decode-pfc/pseudokode";
import { DecodePfcSimulation } from "./decode-pfc/Simulering";
import { DFS_FACTS } from "./dfs/fakta";
import { DFS_CODE } from "./dfs/pseudokode";
import { DfsSimulation } from "./dfs/Simulering";
import { DIJKSTRA_FACTS } from "./dijkstra/fakta";
import { DIJKSTRA_CODE } from "./dijkstra/pseudokode";
import { DijkstraSimulation } from "./dijkstra/Simulering";
import { DIRECT_ADDRESS_FACTS } from "./direct-address/fakta";
import { DIRECT_ADDRESS_CODE } from "./direct-address/pseudokode";
import { DISJOINT_SETS_FACTS } from "./disjoint-sets/fakta";
import { DISJOINT_SETS_CODE } from "./disjoint-sets/pseudokode";
import { DisjointSetsSimulation } from "./disjoint-sets/Simulering";
import { EDMONDS_KARP_FACTS } from "./edmonds-karp/fakta";
import { EdmondsKarpSimulation } from "./edmonds-karp/Simulering";
import type { AlgorithmFacts } from "./fakta";
import { FIND_PATH_FACTS } from "./find-path/fakta";
import { FIND_PATH_CODE } from "./find-path/pseudokode";
import { FLOYD_FACTS } from "./floyd-warshall/fakta";
import { FLOYD_CODE } from "./floyd-warshall/pseudokode";
import { FloydSimulation } from "./floyd-warshall/Simulering";
import { FORD_FULKERSON_FACTS } from "./ford-fulkerson/fakta";
import { FORD_FULKERSON_CODE } from "./ford-fulkerson/pseudokode";
import { FordFulkersonSimulation } from "./ford-fulkerson/Simulering";
import { FRACTIONAL_KNAPSACK_FACTS } from "./fractional-knapsack/fakta";
import { FractionalKnapsackSimulation } from "./fractional-knapsack/Simulering";
import { GENERIC_MST_FACTS } from "./generic-mst/fakta";
import { GENERIC_MST_CODE } from "./generic-mst/pseudokode";
import { GenericMstSimulation } from "./generic-mst/Simulering";
import { GRAPH_REPRESENTATIONS_FACTS } from "./graph-representations/fakta";
import { GraphRepresentations } from "./graph-representations/Figur";
import { HAM_CYCLE_FACTS } from "./ham-cycle/fakta";
import { PRIORITY_QUEUE_FACTS } from "./heap-priority-queue/fakta";
import { PRIORITY_QUEUE_CODE } from "./heap-priority-queue/pseudokode";
import { PriorityQueueSimulation } from "./heap-priority-queue/Simulering";
import { HEAPSORT_FACTS } from "./heapsort/fakta";
import { HEAPSORT_CODE } from "./heapsort/pseudokode";
import { HeapsortSimulation } from "./heapsort/Simulering";
import { HUFFMAN_FACTS } from "./huffman/fakta";
import { HUFFMAN_CODE } from "./huffman/pseudokode";
import { HuffmanSimulation } from "./huffman/Simulering";
import { INITIALIZE_FACTS } from "./initialize-single-source/fakta";
import { INITIALIZE_CODE } from "./initialize-single-source/pseudokode";
import { INORDER_FACTS } from "./inorder-tree-walk/fakta";
import { INORDER_CODE } from "./inorder-tree-walk/pseudokode";
import { InorderSimulation } from "./inorder-tree-walk/Simulering";
import { INSERTION_SORT_FACTS } from "./insertion-sort/fakta";
import { INSERTION_SORT_CODE } from "./insertion-sort/pseudokode";
import { InsertionSortSimulation } from "./insertion-sort/Simulering";
import { KNAPSACK_FACTS } from "./knapsack/fakta";
import { KNAPSACK_CODE } from "./knapsack/pseudokode";
import { KnapsackSimulation } from "./knapsack/Simulering";
import { KNAPSACK_DECISION_FACTS } from "./knapsack-decision/fakta";
import { KNAPSACK_ITEMS_FACTS } from "./knapsack-items/fakta";
import { KNAPSACK_ITEMS_CODE } from "./knapsack-items/pseudokode";
import { KnapsackItemsSimulation } from "./knapsack-items/Simulering";
import { RECURSIVE_KNAPSACK_FACTS } from "./knapsack-recursive/fakta";
import { RECURSIVE_KNAPSACK_CODE } from "./knapsack-recursive/pseudokode";
import { KRUSKAL_FACTS } from "./kruskal/fakta";
import { KRUSKAL_CODE } from "./kruskal/pseudokode";
import { KruskalSimulation } from "./kruskal/Simulering";
import { LCS_LENGTH_FACTS } from "./lcs-length/fakta";
import { LCS_LENGTH_CODE } from "./lcs-length/pseudokode";
import { LcsLengthSimulation } from "./lcs-length/Simulering";
import { LIST_DELETE_FACTS } from "./list-delete/fakta";
import { LIST_DELETE_CODE } from "./list-delete/pseudokode";
import { ListDeleteSimulation } from "./list-delete/Simulering";
import { LIST_INSERT_FACTS } from "./list-insert/fakta";
import { LIST_INSERT_CODE } from "./list-insert/pseudokode";
import { ListInsertSimulation } from "./list-insert/Simulering";
import { LONGEST_PATH_FACTS } from "./longest-path/fakta";
import { MAX_HEAPIFY_FACTS } from "./max-heapify/fakta";
import { MAX_HEAPIFY_CODE } from "./max-heapify/pseudokode";
import { MaxHeapifySimulation } from "./max-heapify/Simulering";
import { MEMOIZED_CUT_ROD_FACTS } from "./memoized-cut-rod/fakta";
import { MEMOIZED_CUT_ROD_CODE } from "./memoized-cut-rod/pseudokode";
import { MemoizedCutRodSimulation } from "./memoized-cut-rod/Simulering";
import { MERGE_SORT_FACTS } from "./merge-sort/fakta";
import { MERGE_SORT_CODE } from "./merge-sort/pseudokode";
import { MergeSortSimulation } from "./merge-sort/Simulering";
import { MINIMUM_CUT_FACTS } from "./minimum-cut/fakta";
import { MinimumCutSimulation } from "./minimum-cut/Simulering";
import { MULTIPOP_FACTS } from "./multipop/fakta";
import { MULTIPOP_CODE } from "./multipop/pseudokode";
import { PERFECT_HASHING_FACTS } from "./perfect-hashing/fakta";
import { PRIM_FACTS } from "./prim/fakta";
import { PRIM_CODE } from "./prim/pseudokode";
import { PrimSimulation } from "./prim/Simulering";
import { PRINT_ALL_PAIRS_FACTS } from "./print-all-pairs/fakta";
import { PRINT_ALL_PAIRS_CODE } from "./print-all-pairs/pseudokode";
import { PrintAllPairsSimulation } from "./print-all-pairs/Simulering";
import { PRINT_CUT_ROD_FACTS } from "./print-cut-rod-solution/fakta";
import { PRINT_CUT_ROD_CODE } from "./print-cut-rod-solution/pseudokode";
import { PrintCutRodSimulation } from "./print-cut-rod-solution/Simulering";
import { PRINT_LCS_FACTS } from "./print-lcs/fakta";
import { PRINT_LCS_CODE } from "./print-lcs/pseudokode";
import { PrintLcsSimulation } from "./print-lcs/Simulering";
import { PRINT_PATH_FACTS } from "./print-path/fakta";
import { PRINT_PATH_CODE } from "./print-path/pseudokode";
import { PrintPathSimulation } from "./print-path/Simulering";
import { PRIORITY_TRAVERSAL_FACTS } from "./priority-traversal/fakta";
import { PRIORITY_TRAVERSAL_CODE } from "./priority-traversal/pseudokode";
import { PriorityTraversalSimulation } from "./priority-traversal/Simulering";
import { QUEUE_FACTS } from "./queue/fakta";
import { QUEUE_CODE } from "./queue/pseudokode";
import { QueueSimulation } from "./queue/Simulering";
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
import { RECURSIVE_ACTIVITY_SELECTOR_FACTS } from "./recursive-activity-selector/fakta";
import { RECURSIVE_ACTIVITY_SELECTOR_CODE } from "./recursive-activity-selector/pseudokode";
import { REDUCTIONS_FACTS } from "./reductions/fakta";
import { ReductionSimulation } from "./reductions/Simulering";
import { RELAX_FACTS } from "./relax/fakta";
import { RELAX_CODE } from "./relax/pseudokode";
import { RelaxSimulation } from "./relax/Simulering";
import { RESIDUAL_NETWORK_FACTS } from "./residual-network/fakta";
import { ResidualNetworkSimulation } from "./residual-network/Simulering";
import { ROOTED_TREES_FACTS } from "./rooted-trees/fakta";
import { FirstChildNextSibling } from "./rooted-trees/Figur";
import { SAT_FACTS } from "./sat/fakta";
import { SELECT_FACTS } from "./select/fakta";
import { SELECT_CODE } from "./select/pseudokode";
import { STACK_FACTS } from "./stack/fakta";
import { STACK_CODE } from "./stack/pseudokode";
import { StackSimulation } from "./stack/Simulering";
import { SCC_FACTS } from "./strongly-connected-components/fakta";
import { SCC_CODE } from "./strongly-connected-components/pseudokode";
import { SccSimulation } from "./strongly-connected-components/Simulering";
import { SUBSET_SUM_FACTS } from "./subset-sum/fakta";
import { TABLE_INSERT_FACTS } from "./table-insert/fakta";
import { TABLE_INSERT_CODE } from "./table-insert/pseudokode";
import { TableInsertSimulation } from "./table-insert/Simulering";
import { THREE_CNF_SAT_FACTS } from "./three-cnf-sat/fakta";
import { TOPOLOGICAL_SORT_FACTS } from "./topological-sort/fakta";
import { TOPOLOGICAL_SORT_CODE } from "./topological-sort/pseudokode";
import { TopologicalSortSimulation } from "./topological-sort/Simulering";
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
import { TSP_FACTS } from "./tsp/fakta";
import { VERIFY_LONG_PATH_FACTS } from "./verify-long-path/fakta";
import { VERIFY_LONG_PATH_CODE } from "./verify-long-path/pseudokode";
import { VERIFY_SHORT_PATH_FACTS } from "./verify-short-path/fakta";
import { VERIFY_SHORT_PATH_CODE } from "./verify-short-path/pseudokode";
import { VERTEX_COVER_FACTS } from "./vertex-cover/fakta";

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
  "Grafrepresentasjoner": { facts: GRAPH_REPRESENTATIONS_FACTS, Figure: GraphRepresentations },
  "BFS (bredde-først-søk)": { facts: BFS_FACTS, code: BFS_CODE, Simulation: BfsSimulation },
  "Print-Path (BFS)": { facts: BFS_PRINT_PATH_FACTS, code: BFS_PRINT_PATH_CODE, Simulation: BfsPrintPathSimulation },
  "DFS og DFS-Visit (dybde-først-søk)": { facts: DFS_FACTS, code: DFS_CODE, Simulation: DfsSimulation },
  "Generell graftraversering (prioritetskø)": { facts: PRIORITY_TRAVERSAL_FACTS, code: PRIORITY_TRAVERSAL_CODE, Simulation: PriorityTraversalSimulation },
  "Topological-Sort": { facts: TOPOLOGICAL_SORT_FACTS, code: TOPOLOGICAL_SORT_CODE, Simulation: TopologicalSortSimulation },
  "Strongly-Connected-Components": { facts: SCC_FACTS, code: SCC_CODE, Simulation: SccSimulation },
  "Disjunkte mengder: Make-Set, Find-Set og Union": { facts: DISJOINT_SETS_FACTS, code: DISJOINT_SETS_CODE, Simulation: DisjointSetsSimulation },
  "Connected-Components og Same-Component": { facts: CONNECTED_COMPONENTS_FACTS, code: CONNECTED_COMPONENTS_CODE, Simulation: ConnectedComponentsSimulation },
  "Generic-MST": { facts: GENERIC_MST_FACTS, code: GENERIC_MST_CODE, Simulation: GenericMstSimulation },
  "MST-Kruskal": { facts: KRUSKAL_FACTS, code: KRUSKAL_CODE, Simulation: KruskalSimulation },
  "MST-Prim": { facts: PRIM_FACTS, code: PRIM_CODE, Simulation: PrimSimulation },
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
  "Stavkapping, rekursiv (CUT-ROD)": { facts: CUT_ROD_FACTS, code: CUT_ROD_CODE, Simulation: CutRodSimulation },
  "Stavkapping med memoisering (CUT-ROD′)": { facts: MEMOIZED_CUT_ROD_FACTS, code: MEMOIZED_CUT_ROD_CODE, Simulation: MemoizedCutRodSimulation },
  "Stavkapping (Rod-Cutting)": { facts: BOTTOM_UP_CUT_ROD_FACTS, code: BOTTOM_UP_CUT_ROD_CODE, Simulation: BottomUpCutRodSimulation },
  "Hent ut oppdelingen (PRINT-CUT-ROD-SOLUTION)": { facts: PRINT_CUT_ROD_FACTS, code: PRINT_CUT_ROD_CODE, Simulation: PrintCutRodSimulation },
  "LCS-Length (lengste felles delsekvens)": { facts: LCS_LENGTH_FACTS, code: LCS_LENGTH_CODE, Simulation: LcsLengthSimulation },
  "PRINT-LCS": { facts: PRINT_LCS_FACTS, code: PRINT_LCS_CODE, Simulation: PrintLcsSimulation },
  "Knapsack(n, W), rekursiv": { facts: RECURSIVE_KNAPSACK_FACTS, code: RECURSIVE_KNAPSACK_CODE },
  "0-1 ryggsekk (Knapsack′)": { facts: KNAPSACK_FACTS, code: KNAPSACK_CODE, Simulation: KnapsackSimulation },
  "Hent ut gjenstandene (HENT-UT)": { facts: KNAPSACK_ITEMS_FACTS, code: KNAPSACK_ITEMS_CODE, Simulation: KnapsackItemsSimulation },
  "Aktivitetsutvelgelse": { facts: ACTIVITY_SELECTOR_FACTS, code: ACTIVITY_SELECTOR_CODE, Simulation: ActivitySelectorSimulation },
  "Rec-Act-Sel": { facts: RECURSIVE_ACTIVITY_SELECTOR_FACTS, code: RECURSIVE_ACTIVITY_SELECTOR_CODE },
  "Fraksjonell ryggsekk (kontinuerlig)": { facts: FRACTIONAL_KNAPSACK_FACTS, Simulation: FractionalKnapsackSimulation },
  "Huffman-koding": { facts: HUFFMAN_FACTS, code: HUFFMAN_CODE, Simulation: HuffmanSimulation },
  "Decode-PFC": { facts: DECODE_PFC_FACTS, code: DECODE_PFC_CODE, Simulation: DecodePfcSimulation },
  "Tabell og matrise: adressering": { facts: ARRAY_ADDRESSING_FACTS },
  "Direkte adressering": { facts: DIRECT_ADDRESS_FACTS, code: DIRECT_ADDRESS_CODE },
  "Stakk: PUSH og POP": { facts: STACK_FACTS, code: STACK_CODE, Simulation: StackSimulation },
  "Kø: ENQUEUE og DEQUEUE": { facts: QUEUE_FACTS, code: QUEUE_CODE, Simulation: QueueSimulation },
  "Lenket liste: LIST-PREPEND og LIST-INSERT": { facts: LIST_INSERT_FACTS, code: LIST_INSERT_CODE, Simulation: ListInsertSimulation },
  "Lenket liste: LIST-SEARCH og LIST-DELETE": { facts: LIST_DELETE_FACTS, code: LIST_DELETE_CODE, Simulation: ListDeleteSimulation },
  "Hashtabell med kjeding: CHAINED-HASH-INSERT": { facts: CHAINED_HASH_FACTS, code: CHAINED_HASH_CODE, Simulation: ChainedHashSimulation },
  "Perfekt hashing": { facts: PERFECT_HASHING_FACTS },
  "Tabelldobling: TABLE-INSERT": { facts: TABLE_INSERT_FACTS, code: TABLE_INSERT_CODE, Simulation: TableInsertSimulation },
  "MULTIPOP (aggregert analyse)": { facts: MULTIPOP_FACTS, code: MULTIPOP_CODE },
  "Reduksjoner (Karp, Cook og Levin)": { facts: REDUCTIONS_FACTS, Simulation: ReductionSimulation },
  "CIRCUIT-SAT": { facts: CIRCUIT_SAT_FACTS },
  // The lecture and the flashcards have a simulation too. The bank only shows the code.
  "VERIFY-SHORT-PATH": { facts: VERIFY_SHORT_PATH_FACTS, code: VERIFY_SHORT_PATH_CODE },
  "VERIFY-LONG-PATH": { facts: VERIFY_LONG_PATH_FACTS, code: VERIFY_LONG_PATH_CODE },
  "Søk vha. beslutning (FIND-PATH)": { facts: FIND_PATH_FACTS, code: FIND_PATH_CODE },
  "CLIQUE (klikk)": { facts: CLIQUE_FACTS },
  "SUBSET-SUM": { facts: SUBSET_SUM_FACTS },
  "VERTEX-COVER": { facts: VERTEX_COVER_FACTS },
  "HAM-CYCLE": { facts: HAM_CYCLE_FACTS },
  "SAT": { facts: SAT_FACTS },
  "3-CNF-SAT": { facts: THREE_CNF_SAT_FACTS },
  "TSP": { facts: TSP_FACTS },
  "Binært ryggsekkproblem": { facts: KNAPSACK_DECISION_FACTS },
  "Lengste enkle vei": { facts: LONGEST_PATH_FACTS },
};
