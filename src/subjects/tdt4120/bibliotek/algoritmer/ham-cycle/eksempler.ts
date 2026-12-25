import type { Edge } from "../../np-kompletthet/grafkanter";

/** The graph in the slides about HAM-CYCLE and TSP, and its Hamiltonian cycle 3–4–6–2–5–1–3. */
export const HAM_GRAPH: Edge[] = [["4", "5"], ["4", "3"], ["4", "1"], ["4", "6"], ["5", "2"], ["5", "1"], ["3", "1"], ["6", "2"], ["6", "1"]];
export const HAM_CYCLE = ["3|4", "4|6", "2|6", "2|5", "1|5", "1|3"];
