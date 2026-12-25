// The reduction from INDEPENDENT-SET to CLIQUE through the complement graph, with the graph and k in exercise 2b.
type Pair = readonly [number, number];
export type ReductionStep = {
  /** The nodes we try. */
  S: readonly number[];
  eq: string; txt: string;
  /** Dashed lines between the pairs without an edge in G. */
  dash?: boolean;
  /** Show the complement graph, and the arrow to it. */
  showC?: boolean; arrow?: boolean;
  /** The edge to mark in G and in the complement graph. */
  edgeG?: Pair; edgeC?: Pair;
  /** S is a clique in the complement graph. */
  clique?: boolean;
  counters?: [label: string, value: string | number, colour?: string][];
};

export const K = 2;
/** The adjacency matrix of G. */
const G = [[0, 1, 1, 0, 0], [1, 0, 1, 1, 1], [1, 1, 0, 0, 1], [0, 1, 0, 0, 1], [0, 1, 1, 1, 0]];
/** An edge where G has none, and none where G has one. */
const COMPLEMENT = G.map((row, u) => row.map((x, v) => (u === v ? 0 : 1 - x)));
const edgesOf = (matrix: readonly (readonly number[])[]) => matrix.flatMap((row, u) => row.flatMap((x, v): Pair[] => (v > u && x === 1 ? [[u, v]] : [])));
export const EDGES = edgesOf(G);
export const COMPLEMENT_EDGES = edgesOf(COMPLEMENT);

export const REDUCTION_STEPS: readonly ReductionStep[] = [
  { S: [], eq: "Gitt: en graf G og k = 2.", txt: "Spørsmål: finnes det 2 noder der ingen har kant mellom seg? Dette er INDEPENDENT-SET." },
  { S: [0, 3], eq: "Prøv S = {0, 3}.", txt: "Det er ingen kant mellom 0 og 3. Derfor er S en uavhengig mengde." },
  { S: [0, 3], dash: true, eq: "Stiplet linje: ingen kant i G.", txt: "Vi har tegnet alle par uten kant. Det er tre: 0–3, 0–4 og 2–3." },
  { S: [0, 3], dash: true, showC: true, arrow: true, eq: "Lag G′: bytt kant og ikke-kant.", txt: "Nodene og k = 2 beholdes. Der G har kant, har G′ ingen. Der G mangler kant, har G′ kant.", counters: [["Kanter i G:", EDGES.length], ["Kanter i G′:", COMPLEMENT_EDGES.length]] },
  { S: [0, 3], dash: true, showC: true, arrow: true, edgeC: [0, 3], clique: true, eq: "S er en klikk i G′.", txt: "0 og 3 har kant i G′. Dermed er S en klikk, og det er et ja på CLIQUE-spørsmålet." },
  { S: [0, 1], dash: true, showC: true, arrow: true, edgeG: [0, 1], eq: "Prøv S = {0, 1}.", txt: "I G har 0 og 1 kant, så S er ikke uavhengig. I G′ mangler kanten, så S er ikke en klikk. Begge gir samme svar." },
  { S: [0, 3], showC: true, arrow: true, edgeC: [0, 3], clique: true, eq: "Svar: ja.", txt: "CLIQUE-løseren svarer ja på (G′, 2). Da er svaret også ja for INDEPENDENT-SET i G.", counters: [["Svar fra CLIQUE:", "ja", "var(--green)"]] },
];
