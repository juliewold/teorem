import type { ComponentType } from "react";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { BELLMAN_FORD_FACTS } from "./bellman-ford/fakta";
import { BELLMAN_FORD_CODE } from "./bellman-ford/pseudokode";
import { BellmanFordSimulation } from "./bellman-ford/Simulering";
import { BIPARTITE_MATCHING_FACTS } from "./bipartite-matching/fakta";
import { BipartiteMatchingSimulation } from "./bipartite-matching/Simulering";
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
import { INITIALIZE_FACTS } from "./initialize-single-source/fakta";
import { INITIALIZE_CODE } from "./initialize-single-source/pseudokode";
import { INSERTION_SORT_FACTS } from "./insertion-sort/fakta";
import { INSERTION_SORT_CODE } from "./insertion-sort/pseudokode";
import { InsertionSortSimulation } from "./insertion-sort/Simulering";
import { MINIMUM_CUT_FACTS } from "./minimum-cut/fakta";
import { MinimumCutSimulation } from "./minimum-cut/Simulering";
import { PRINT_ALL_PAIRS_FACTS } from "./print-all-pairs/fakta";
import { PRINT_ALL_PAIRS_CODE } from "./print-all-pairs/pseudokode";
import { PrintAllPairsSimulation } from "./print-all-pairs/Simulering";
import { PRINT_PATH_FACTS } from "./print-path/fakta";
import { PRINT_PATH_CODE } from "./print-path/pseudokode";
import { PrintPathSimulation } from "./print-path/Simulering";
import { RELAX_FACTS } from "./relax/fakta";
import { RELAX_CODE } from "./relax/pseudokode";
import { RelaxSimulation } from "./relax/Simulering";
import { RESIDUAL_NETWORK_FACTS } from "./residual-network/fakta";
import { ResidualNetworkSimulation } from "./residual-network/Simulering";
import { TRANSITIVE_FACTS } from "./transitive-closure/fakta";
import { TRANSITIVE_CODE } from "./transitive-closure/pseudokode";
import { TransitiveSimulation } from "./transitive-closure/Simulering";

/** What the library knows about an algorithm. Some have no simulation, and some have no code of their own. */
export type LibraryAlgorithm = { facts: AlgorithmFacts; code?: readonly CodeLine[]; Simulation?: ComponentType };

/** Every algorithm in the library, by its name in the algorithm bank. The bank and the flashcards look algorithms up here. */
export const ALGORITHMS: Readonly<Record<string, LibraryAlgorithm | undefined>> = {
  "Insertion-Sort": { facts: INSERTION_SORT_FACTS, code: INSERTION_SORT_CODE, Simulation: InsertionSortSimulation },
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
