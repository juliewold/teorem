// Figurene og simuleringene som vises under et læringsmål i pensumoppsummeringen. Gjenbruker eksisterende komponenter
// fra forelesningene (ingen nye figurer). Hvert figur vises bare én gang, under det målet der det hører hjemme.
// Figuren lastes først når læringsmålet åpnes. Mål uten egen figur har formler, tabeller eller eksempler i forklaringen.
import * as React from "react";
import { InsertionSortSimulation } from "../bibliotek/algoritmer/insertion-sort/Simulering";
import { ChainedHashSimulation } from "../bibliotek/algoritmer/chained-hash/Simulering";
import { ListDeleteSimulation } from "../bibliotek/algoritmer/list-delete/Simulering";
import { StackSimulation } from "../bibliotek/algoritmer/stack/Simulering";
import { TableInsertSimulation } from "../bibliotek/algoritmer/table-insert/Simulering";
import { SimReduction } from "./forelesning-02b/lec2b-reduksjon-sim";
import { MergeSortSimulation } from "../bibliotek/algoritmer/merge-sort/Simulering";
import { QuicksortSimulation } from "../bibliotek/algoritmer/quicksort/Simulering";
import { BinarySearchSimulation } from "../bibliotek/algoritmer/binary-search/Simulering";
import { SelectFigure } from "../bibliotek/algoritmer/select/Figur";
import { StableSortFigure } from "../bibliotek/sortering/StabilFigur";
import { BucketSortSimulation } from "../bibliotek/algoritmer/bucket-sort/Simulering";
import { CountingSortSimulation } from "../bibliotek/algoritmer/counting-sort/Simulering";
import { RadixSortSimulation } from "../bibliotek/algoritmer/radix-sort/Simulering";
import { RandomizedSelectSimulation } from "../bibliotek/algoritmer/randomized-select/Simulering";
import { HeapsortSimulation } from "../bibliotek/algoritmer/heapsort/Simulering";
import { MaxHeapifySimulation } from "../bibliotek/algoritmer/max-heapify/Simulering";
import { TreeInsertSimulation } from "../bibliotek/algoritmer/tree-insert/Simulering";
import { TreeConcepts } from "../bibliotek/trestrukturer/Begrepsfigurer";
import { HeightSimulation } from "../bibliotek/trestrukturer/HoydeSimulering";
import { ActivitySelectorSimulation } from "../bibliotek/algoritmer/activity-selector/Simulering";
import { BottomUpCutRodSimulation } from "../bibliotek/algoritmer/bottom-up-cut-rod/Simulering";
import { HuffmanSimulation } from "../bibliotek/algoritmer/huffman/Simulering";
import { KnapsackSimulation } from "../bibliotek/algoritmer/knapsack/Simulering";
import { LcsLengthSimulation } from "../bibliotek/algoritmer/lcs-length/Simulering";
import { CutRodComparison } from "../bibliotek/algoritmer/memoized-cut-rod/Sammenligning";
import { PrintCutRodSimulation } from "../bibliotek/algoritmer/print-cut-rod-solution/Simulering";
import { LongestPathCounterexample, OverlappingCalls, SubproblemGraph } from "../bibliotek/dynamisk-programmering/Begrepsfigurer";
import { BfsSimulation } from "../bibliotek/algoritmer/bfs/Simulering";
import { DfsSimulation } from "../bibliotek/algoritmer/dfs/Simulering";
import { DisjointSetsSimulation } from "../bibliotek/algoritmer/disjoint-sets/Simulering";
import { GenericMstSimulation } from "../bibliotek/algoritmer/generic-mst/Simulering";
import { KruskalSimulation } from "../bibliotek/algoritmer/kruskal/Simulering";
import { PrimSimulation } from "../bibliotek/algoritmer/prim/Simulering";
import { PriorityTraversalSimulation } from "../bibliotek/algoritmer/priority-traversal/Simulering";
import { SccSimulation } from "../bibliotek/algoritmer/strongly-connected-components/Simulering";
import { TopologicalSortSimulation } from "../bibliotek/algoritmer/topological-sort/Simulering";
import { SpanningTreeExamples } from "../bibliotek/spenntraer/Begrepsfigurer";
import { FastestWayFigure, MinimumFigure, NegativeCyclesFigure, ShortestPathTreeFigure } from "../bibliotek/korteste-vei/Begrepsfigurer";
import { BellmanFordSimulation } from "../bibliotek/algoritmer/bellman-ford/Simulering";
import { DagSimulation } from "../bibliotek/algoritmer/dag-shortest-paths/Simulering";
import { DijkstraSimulation } from "../bibliotek/algoritmer/dijkstra/Simulering";
import { FloydSimulation } from "../bibliotek/algoritmer/floyd-warshall/Simulering";
import { PrintAllPairsSimulation } from "../bibliotek/algoritmer/print-all-pairs/Simulering";
import { RelaxSimulation } from "../bibliotek/algoritmer/relax/Simulering";
import { TransitiveSimulation } from "../bibliotek/algoritmer/transitive-closure/Simulering";
import { BipartiteMatchingSimulation } from "../bibliotek/algoritmer/bipartite-matching/Simulering";
import { EdmondsKarpSimulation } from "../bibliotek/algoritmer/edmonds-karp/Simulering";
import { FordFulkersonSimulation } from "../bibliotek/algoritmer/ford-fulkerson/Simulering";
import { MinimumCutSimulation } from "../bibliotek/algoritmer/minimum-cut/Simulering";
import { ResidualNetworkSimulation } from "../bibliotek/algoritmer/residual-network/Simulering";
import { FlowSimulation } from "../bibliotek/maksimal-flyt/FlytSimulering";
import { N13BevisFig, N13BitsFig, N13CertFig, N13CircuitFig, N13EncodingFig, N13RetningFig, N13TypesFig, N13KlasseFig } from "./forelesning-13/lec13-figurer";
import { N14ChainFig, N14CycleCompareFig, N14DomFig, N14SubsetTable, N14ThreeCnfFig } from "./forelesning-14/lec14-figurer";

export const FIGUR_FOR_MAL: Record<string, React.ComponentType> = {
  "A8": InsertionSortSimulation,
  "B1": StackSimulation,
  "B2": ListDeleteSimulation,
  "B3": ChainedHashSimulation,
  "B5": TableInsertSimulation,
  "B7": SimReduction,
  "C3": BinarySearchSimulation,
  "C4": MergeSortSimulation,
  "C5": QuicksortSimulation,
  "D2": StableSortFigure,
  "D3": CountingSortSimulation,
  "D4": RadixSortSimulation,
  "D5": BucketSortSimulation,
  "D6": RandomizedSelectSimulation,
  "D7": SelectFigure,
  "E1": MaxHeapifySimulation,
  "E2": HeapsortSimulation,
  "E3": TreeConcepts,
  "E4": TreeInsertSimulation,
  "E5": HeightSimulation,
  "F1": SubproblemGraph,
  "F2": LongestPathCounterexample,
  "F3": CutRodComparison,
  "F4": BottomUpCutRodSimulation,
  "F5": PrintCutRodSimulation,
  "F7": OverlappingCalls,
  "F8": LcsLengthSimulation,
  "F9": KnapsackSimulation,
  "G3": ActivitySelectorSimulation,
  "G4": HuffmanSimulation,
  "H2": BfsSimulation,
  "H3": DfsSimulation,
  "H5": TopologicalSortSimulation,
  "H6": SccSimulation,
  "H9": PriorityTraversalSimulation,
  "I1": DisjointSetsSimulation,
  "I2": SpanningTreeExamples,
  "I3": GenericMstSimulation,
  "I5": KruskalSimulation,
  "I6": PrimSimulation,
  "J1": FastestWayFigure,
  "J3": NegativeCyclesFigure,
  "J5": ShortestPathTreeFigure,
  "J6": RelaxSimulation,
  "J8": BellmanFordSimulation,
  "J9": DagSimulation,
  "J10": MinimumFigure,
  "J11": DijkstraSimulation,
  "K1": PrintAllPairsSimulation,
  "K2": FloydSimulation,
  "K3": TransitiveSimulation,
  "L1": FlowSimulation,
  "L3": ResidualNetworkSimulation,
  "L8": FordFulkersonSimulation,
  "L9": EdmondsKarpSimulation,
  "L10": MinimumCutSimulation,
  "L11": BipartiteMatchingSimulation,
  "M1": N13EncodingFig,
  "M2": N13BitsFig,
  "M3": N13TypesFig,
  "M5": N13CertFig,
  "M9": N13KlasseFig,
  "M6": N13RetningFig,
  "M7": N13BevisFig,
  "M12": N13CircuitFig,
  "N1": N14ChainFig,
  "N2": N14DomFig,
  "N3": N14ThreeCnfFig,
  "N4": N14SubsetTable,
  "N5": N14CycleCompareFig,
};
