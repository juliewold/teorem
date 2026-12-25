// Figurene og simuleringene som vises under et læringsmål i pensumoppsummeringen. Gjenbruker eksisterende komponenter
// fra forelesningene (ingen nye figurer). Hvert figur vises bare én gang, under det målet der det hører hjemme.
// Figuren lastes først når læringsmålet åpnes. Mål uten egen figur har formler, tabeller eller eksempler i forklaringen.
import * as React from "react";
import { InsertionSortSimulation } from "../bibliotek/algoritmer/insertion-sort/Simulering";
import { SimDynV, SimHashV, SimListV, SimStackV } from "./forelesning-02a/lec2a-sim";
import { SimReduction } from "./forelesning-02b/lec2b-reduksjon-sim";
import { SimMergeNew } from "./forelesning-03/lec3-msort";
import { SimQuick } from "./forelesning-03/lec3-qsort";
import { SimBinary } from "./forelesning-03/lec3-bsok";
import { SelectFig, StabilFig } from "./forelesning-04/lec4-figurer";
import { SimBucket, SimCounting, SimRadix, SimRandSelect } from "./forelesning-04/lec4-simuleringer";
import { SimBSTInsert, SimHeapsort, SimHeight, SimMaxHeapify } from "./forelesning-05/lec5-simuleringer";
import { TreeConcepts } from "./forelesning-05/lec5-trebegreper";
import { DelinstansFig, OptDelFig } from "./forelesning-06/lec6-figurer";
import { OverlappTre } from "./forelesning-06/lec6-intro";
import { SimLCSLength } from "./forelesning-06/lec6-lcs";
import { SimRodBottomUp, SimRodMemo, SimRodPrint } from "./forelesning-06/lec6-rod";
import { SimKnapsackFill } from "./forelesning-06/lec6-ryggsekk";
import { SimActivitySelector, SimHuffman } from "./forelesning-07/lec7-slide-sim";
import { SimBFS, SimDFS, SimH9, SimSCC, SimTopo } from "./forelesning-08/lec8-slide-sim";
import { SimDisjoint, SimGeneric, SimKruskal, SimPrim, SpenntreFig } from "./forelesning-09/lec9-sim";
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
  "B1": SimStackV,
  "B2": SimListV,
  "B3": SimHashV,
  "B5": SimDynV,
  "B7": SimReduction,
  "C3": SimBinary,
  "C4": SimMergeNew,
  "C5": SimQuick,
  "D2": StabilFig,
  "D3": SimCounting,
  "D4": SimRadix,
  "D5": SimBucket,
  "D6": SimRandSelect,
  "D7": SelectFig,
  "E1": SimMaxHeapify,
  "E2": SimHeapsort,
  "E3": TreeConcepts,
  "E4": SimBSTInsert,
  "E5": SimHeight,
  "F1": DelinstansFig,
  "F2": OptDelFig,
  "F3": SimRodMemo,
  "F4": SimRodBottomUp,
  "F5": SimRodPrint,
  "F7": OverlappTre,
  "F8": SimLCSLength,
  "F9": SimKnapsackFill,
  "G3": SimActivitySelector,
  "G4": SimHuffman,
  "H2": SimBFS,
  "H3": SimDFS,
  "H5": SimTopo,
  "H6": SimSCC,
  "H9": SimH9,
  "I1": SimDisjoint,
  "I2": SpenntreFig,
  "I3": SimGeneric,
  "I5": SimKruskal,
  "I6": SimPrim,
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
