// Migrert fra TDT4120-artifacten (23-algoritmebanken.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { LVL } from "./levels";
import * as React from "react";
import { BS_CODE, MS_CODE, QS_CODE, RQ_CODE, SimBare } from "../shared/felles-simuleringer-clrs";
import { SimBisect, SimMerge } from "../forelesning-03/lec3-sim";
import { DY_CODE_V, HA_CODE_V, LI_CODE_V, LI_INS_CODE_V, QU_CODE_V, SimDynV, SimHashV, SimListInsV, SimListV, SimQueueV, SimStackV, ST_CODE_V } from "../forelesning-02a/lec2a-sim";
import { IN_CODE, SimInsertion } from "../forelesning-01/lec1-insertion-sim";
import { QsRandSim, QsTreeSim } from "../forelesning-03/lec3-splitt-og-hersk";
import { BUILD_CODE, HEAPIFY_CODE, HEAPSORT_CODE, PQ_CODE, SimBSTInsert, SimBSTSearch, SimBuildHeap, SimHeapsort, SimMaxHeapify, SimPriorityQueue, TI_CODE, TS_CODE } from "../forelesning-05/lec5-simuleringer";
import { BK_CODE, CS_CODE, RS_CODE, RX_CODE, SimBucket, SimCounting, SimRadix, SimRandSelect } from "../forelesning-04/lec4-simuleringer";
import { DS_CODE, KR_CODE, PR_CODE, SimCutLight, SimForestDS, SimKruskal, SimPrim } from "../forelesning-09/lec9-sim";
import { BFS_CODE, DFS_CODE, SCC_CODE, SimBFS, SimDFS, SimSCC, SimTopo, TOPO_CODE } from "../forelesning-08/lec8-slide-sim";
import { VCODE8 } from "../forelesning-08/lec8-farger";
import { colorWin } from "../forelesning-01/lec1-mac-kode";
import { BF_CODE, DAG_CODE, DJ_CODE, PATH_CODE, SimBellmanFord, SimDag, SimDijkstra, SimPathRebuild } from "../forelesning-10/lec10-sim";
import { RELAX_CODE, SimRelax } from "../forelesning-10/lec10-relax-sim";
import { FW_CODE, PRINT_CODE, SimFloyd, SimFwPath, SimTransClosure, TCP_CODE } from "../forelesning-11/lec11-sim";
import { FF_CODE, SimBipMatch, SimEdmondsKarp, SimFF, SimMinCut, SimResidual } from "../forelesning-12/lec12-sim";
import { BU_CODE, MEMO_CODE as ROD_MEMO_CODE, PRINT_CODE as ROD_PRINT_CODE, REC_CODE as ROD_RC_CODE, SimRodBottomUp, SimRodMemo, SimRodPrint, SimRodRecursion } from "../forelesning-06/lec6-rod";
import { LCS_CODE, LCS_PRINT_CODE, SimLCSLength, SimPrintLCS } from "../forelesning-06/lec6-lcs";
import { KN_CODE, SimKnapsackFill } from "../forelesning-06/lec6-ryggsekk";
import { ACT_CODE, HUFF_CODE, SimActivitySelector, SimHuffman } from "../forelesning-07/lec7-slide-sim";
import { SimReduction } from "../forelesning-02b/lec2b-reduksjon-sim";
import { SimFraksjonell } from "../forelesning-07/lec7-simuleringer";
import { SimDecode } from "../forelesning-07/lec7-decode";
import { N13_FIND_PATH_K, N13_FIND_PATH_REC, N13_FIND_SHORTEST, N13_FIND_WEIGHTED, N13_HAM_REDUCTION, N13_HAS_SHORT, N13_VERIFY_SHORT } from "../forelesning-13/lec13";
import { ExamCard, colorPseudo, rt } from "../shared/felles-komponenter";
import { FL_BASE } from "../routes";
import { getExamCards } from "../registry";

// ---------- Algoritmebanken: alle algoritmene i pensumheftet 2026, kategorisert ----------
// Hver algoritme har en egen side (#/alg/<navn>). Algoritmer som er ferdig undervist har simulering,
// pseudokode, kjøretid og korrekthet. De andre viser beskrivelse og når de kommer.
// Gale–Shapley står ikke i pensumheftet 2026.

export function algSlug(name) {
  return name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// Simuleringer: gjenbruker de samme komponentene som forelesningene

// Pseudokode for algoritmer som ikke har egen simulering ennå. Format som i forelesningene: {n, t, m}.
export const TREE_MIN_CODE = [
  { hdr: true, t: "TREE-MINIMUM(x)" },
  { n: 1, ln: 1, t: "while x.left ≠ NIL", m: "" },
  { n: 2, ln: 2, t: "  x = x.left", m: "" },
  { n: 3, ln: 3, t: "return x", m: "" },
  { hdr: true, t: "TREE-SUCCESSOR(x)" },
  { n: 1, ln: 1, t: "if x.right ≠ NIL", m: "" },
  { n: 2, ln: 2, t: "  return TREE-MINIMUM(x.right)", m: "" },
  { n: 3, ln: 3, t: "else", m: "" },
  { n: 4, ln: 4, t: "  y = x.p", m: "" },
  { n: 5, ln: 5, t: "  while y ≠ NIL and x == y.right", m: "" },
  { n: 6, ln: 6, t: "    x = y", m: "" },
  { n: 7, ln: 7, t: "    y = y.p", m: "" },
  { n: 8, ln: 8, t: "return y", m: "" },
  { hdr: true, t: "TREE-MAXIMUM(x)" },
  { n: 1, ln: 1, t: "while x.right ≠ NIL", m: "" },
  { n: 2, ln: 2, t: "  x = x.right", m: "" },
  { n: 3, ln: 3, t: "return x", m: "" }
];
export const GENMST_CODE = [
  { hdr: true, t: "Generic-MST(G, w)" },
  { n: "1", ln: 1, t: "A = ∅", m: "Tom kantmengde. A er kantene vi har valgt så langt." },
  { n: "2", ln: 2, t: "while A does not form a spanning tree", m: "Så lenge A ikke er et spenntre." },
  { n: "3", ln: 3, t: "  find an edge (u, v) that is safe for A", m: "En trygg kant: en lett kant over et snitt som respekterer A." },
  { n: "4", ln: 4, t: "  A = A ∪ {(u, v)}", m: "Legg den til." },
  { n: "5", ln: 5, t: "return A", m: "A er et minimalt spenntre." }
];
// Pseudokode fra forelesningene (lysark, som i PseudoBlock). Tittelen er en overskrift uten linjenummer, slik som i AlgPseudo.
const slideCode = (head, lines) => [{ hdr: true, n: 0, t: head, m: "" }, ...lines.map((t, i) => ({ n: i + 1, t, m: "" }))];
// Pseudokode fra forelesning 7 (Rec-Act-Sel, lysark 90–99) og forelesning 9 (Connected-Components, CLRS 19.1).
const REC_ACT_LINES = ["m = k + 1", "while m ≤ n and s[m] < f[k]", "  m = m + 1", "if m ≤ n", "  S = Rec-Act-Sel(s, f, m, n)", "  return {a_m} ∪ S", "else return ∅"];
// Decode-PFC fra forelesning 7 (lysark 149–157). Samme linjer som PseudoBlock i temaet.
const DECODE_PFC_LINES = ["x = T.root", "for i = 1 to n", "  if C[i] == 0", "    x = x.left", "  else x = x.right", "  if x is a leaf", "    print x.key", "    x = T.root"];
const CC_LINES = ["for each vertex v ∈ G.V", "  Make-Set(v)", "for each edge (u, v) ∈ G.E", "  if Find-Set(u) ≠ Find-Set(v)", "    Union(u, v)"];
// Flere prosedyrer i samme blokk, med linjenummer per prosedyre (som i læreboka).
const multiCode = (blocks) => blocks.flatMap(([head, lines]) => [{ hdr: true, n: 0, t: head, m: "" }, ...lines.map((t, i) => ({ n: i + 1, ln: i + 1, t, m: "" }))]);
const DIRECT_CODE = multiCode([["DIRECT-ADDRESS-SEARCH(T, k)", ["return T[k]"]], ["DIRECT-ADDRESS-INSERT(T, x)", ["T[x.key] = x"]], ["DIRECT-ADDRESS-DELETE(T, x)", ["T[x.key] = NIL"]]]);
const MULTIPOP_CODE = multiCode([["MULTIPOP(S, k)", ["while not STACK-EMPTY(S) and k > 0", "  POP(S)", "  k = k − 1"]]]);
const INORDER_CODE = multiCode([["INORDER-TREE-WALK(x)", ["if x ≠ NIL", "  INORDER-TREE-WALK(x.left)", "  print x.key", "  INORDER-TREE-WALK(x.right)"]]]);
const INIT_SS_CODE = multiCode([["INITIALIZE-SINGLE-SOURCE(G, s)", ["for each vertex v ∈ G.V", "  v.d = ∞", "  v.π = NIL", "s.d = 0"]]]);
const FIND_K_CODE = slideCode("FIND-PATH(G, s, t, k)", N13_FIND_PATH_K);
const FIND_SP_CODE = slideCode("FIND-SHORTEST-PATH(G, s, t)", N13_FIND_SHORTEST);
const FIND_SW_CODE = slideCode("FIND-SHORTEST-WEIGHTED-PATH(G, w, s, t)", N13_FIND_WEIGHTED);
const FIND_REC_CODE = slideCode("FIND-PATH(G, s, t)", N13_FIND_PATH_REC);

// Noen kodekonstanter ligger i filer som lastes etter denne. Derfor slås de opp først når siden vises.
export function simOf(it) { return it.sim || (it.simRef ? it.simRef() : null); }
export function pseudoOf(it) { const p = it.pseudo; return typeof p === "function" ? p() : p; }

// Kjøretid per tilfelle: [tilfelle, kjøretid, hvorfor, farge]. Fargene brukes også i tabellen.
export const KT = {
  "FIND-MAX": [["Alle tilfeller", "$\\Theta(n)$", "n − 1 sammenligninger", "blue"]],
  "Insertion-Sort": [
    ["Beste", "$\\Theta(n)$", "allerede sortert: hvert kort sjekkes én gang", "green"],
    ["Verste", "$\\Theta(n^2)$", "omvendt sortert: hvert kort flyttes forbi alle foran", "red"],
    ["Gjennomsnitt", "$\\Theta(n^2)$", "tilfeldig rekkefølge", "purple"]],
  "Merge-Sort": [["Alle tilfeller", "$\\Theta(n \\lg n)$", "$\\lg n$ nivåer, og hvert nivå koster $\\Theta(n)$", "blue"]],
  "Quicksort": [
    ["Typisk", "$\\Theta(n \\lg n)$", "pivoten deler tabellen omtrent likt", "green"],
    ["Verste", "$\\Theta(n^2)$", "sortert input med siste element som pivot", "red"]],
  "Randomized-Quicksort": [
    ["Forventet", "$\\Theta(n \\lg n)$", "for alle input", "purple"],
    ["Verste", "$\\Theta(n^2)$", "svært lite sannsynlig", "red"]],
  "Heapsort": [
    ["Typisk og verste", "$\\Theta(n \\lg n)$", "BUILD-MAX-HEAP er $\\Theta(n)$, og $n - 1$ uttak koster $\\Theta(\\lg n)$ hver", "blue"],
    ["Beste", "$\\Theta(n)$", "alle elementene er like, så MAX-HEAPIFY bytter ingenting", "green"]],
  "Counting-Sort": [["Alle tilfeller", "$\\Theta(n + k)$", "$\\Theta(n)$ når $k$ er konstant", "blue"]],
  "Radix-Sort": [["Alle tilfeller", "$\\Theta(d(n + k))$", "$\\Theta(n)$ når $d$ og $k$ er konstanter", "blue"]],
  "Bucket-Sort": [
    ["Gjennomsnitt", "$\\Theta(n)$", "tallene er jevnt fordelt i $[0, 1)$", "purple"],
    ["Verste", "$\\Theta(n^2)$", "alle havner i samme bøtte", "red"]],
  "Binærsøk (Bisect)": [
    ["Verste og gjennomsnitt", "$\\Theta(\\lg n)$", "$T(n) = T(n/2) + 1$, området halveres", "blue"],
    ["Beste", "$\\Theta(1)$", "tallet står midt i tabellen", "green"]],
  "Randomized-Select og Select": [
    ["Randomized, forventet", "$\\Theta(n)$", "", "purple"],
    ["Randomized, verste", "$\\Theta(n^2)$", "", "red"],
    ["Select, verste", "$\\Theta(n)$", "median av medianer", "green"]],
  "Iterative-Tree-Search": [
    ["Balansert tre", "$O(\\lg n)$", "høyden $h$ er $\\lg n$", "green"],
    ["Verste (ubalansert)", "$O(n)$", "høyden $h$ er $n$", "red"]],
  "Tree-Minimum, Tree-Maximum og Tree-Successor": [
    ["Balansert tre", "$O(\\lg n)$", "høyden $h$ er $\\lg n$", "green"],
    ["Verste (ubalansert)", "$O(n)$", "høyden $h$ er $n$", "red"]],
  "Tree-Insert": [
    ["Balansert tre", "$O(\\lg n)$", "høyden $h$ er $\\lg n$", "green"],
    ["Verste (ubalansert)", "$O(n)$", "høyden $h$ er $n$", "red"]],
  "Stakk: PUSH og POP": [["Alle tilfeller", "$\\Theta(1)$", "ingen løkke, fast antall steg", "blue"]],
  "Kø: ENQUEUE og DEQUEUE": [["Alle tilfeller", "$\\Theta(1)$", "ingen løkke, fast antall steg", "blue"]],
  "Lenket liste: LIST-PREPEND, LIST-SEARCH og LIST-DELETE": [
    ["LIST-PREPEND", "$\\Theta(1)$", "setter inn først", "green"],
    ["LIST-SEARCH", "$\\Theta(n)$", "går node for node", "red"],
    ["LIST-DELETE, dobbel", "$\\Theta(1)$", "har pekeren $x$ og $x.prev$", "green"],
    ["LIST-DELETE, enkel", "$\\Theta(n)$", "må finne forrige node", "red"]],
  "Hashtabell med kjeding: CHAINED-HASH-INSERT": [
    ["Verste", "$\\Theta(n)$", "alle nøkler i samme bøtte", "red"],
    ["Gjennomsnitt", "$O(1 + \\alpha)$", "$\\alpha = n/m$, med uniform hashing", "purple"]],
  "Perfekt hashing": [["Søk, verste", "$\\Theta(1)$", "to oppslag", "green"]],
  "Tabell og matrise: adressering": [["Alle tilfeller", "$\\Theta(1)$", "én formel for adressen", "blue"]],
  "Tabelldobling: TABLE-INSERT": [
    ["Enkel innsetting", "$O(1)$", "det er plass", "green"],
    ["Innsetting som dobler", "$O(n)$", "kopierer alle elementene", "red"],
    ["Amortisert", "$O(1)$", "gjennomsnitt over mange innsettinger", "orange"]],
  "Prioritetskø: Max-Heap-Insert og Max-Heap-Extract-Max": [
    ["MAX-HEAPIFY", "$O(\\lg n)$", "", "blue"],
    ["BUILD-MAX-HEAP", "$\\Theta(n)$", "", "blue"],
    ["INSERT og EXTRACT-MAX", "$O(\\lg n)$", "", "blue"]],
  "Disjunkte mengder: Make-Set, Find-Set og Union": [
    ["Make-Set", "$O(1)$", "", "green"],
    ["Find-Set og Union", "$O(\\alpha(n))$", "amortisert, med pekerkomprimering og sammenslåing etter rang", "purple"]],
  "BFS (bredde-først-søk)": [["Alle tilfeller", "$\\Theta(V + E)$", "hver node og kant behandles én gang", "blue"]],
  "DFS og DFS-Visit (dybde-først-søk)": [["Alle tilfeller", "$\\Theta(V + E)$", "hver node og kant behandles én gang", "blue"]],
  "Topological-Sort": [["Alle tilfeller", "$\\Theta(V + E)$", "én DFS", "blue"]],
  "Strongly-Connected-Components": [["Alle tilfeller", "$\\Theta(V + E)$", "to DFS, og kantene snus", "blue"]],
  "MST-Kruskal": [["Alle tilfeller", "$O(E \\lg E)$", "sorteringen dominerer, og $\\lg E = O(\\lg V)$", "blue"]],
  "MST-Prim": [["Med binær haug", "$O(E \\lg V)$", "", "blue"], ["Med Fibonacci-haug (pensum I6)", "$O(E + V \\lg V)$", "mekanikken trengs ikke", "blue"]],
  "Dijkstra": [["Med binær haug", "$O(E \\lg V)$", "", "blue"]],
  "Bellman-Ford": [["Alle tilfeller", "$\\Theta(VE)$", "$V - 1$ runder over alle kanter, pluss én kontrollrunde", "blue"]],
  "DAG-Shortest-Paths": [["Alle tilfeller", "$\\Theta(V + E)$", "topologisk sortering og én gjennomgang", "blue"]],
  "RELAX": [["Én kant", "$\\Theta(1)$", "konstant arbeid per kant", "blue"]],
  "PRINT-PATH (sti fra π)": [["Alle tilfeller", "$O(V)$", "stien har høyst $V$ noder", "blue"]],
  "Floyd-Warshall": [["Alle tilfeller", "$\\Theta(n^3)$", "tre nøstede løkker, og plass $\\Theta(n^2)$ med to matriser", "blue"]],
  "PRINT-ALL-PAIRS-SHORTEST-PATH": [["Alle tilfeller", "$O(n)$", "høyst $n$ noder på stien", "blue"]],
  "Transitive-Closure": [["Alle tilfeller", "$\\Theta(n^3)$", "samme struktur som Floyd-Warshall", "blue"]],
  "Ford-Fulkerson-Method og Ford-Fulkerson": [["Heltallskapasiteter", "$O(E \\cdot |f^*|)$", "$f^*$ er maks-flyten", "blue"]],
  "Edmonds-Karp": [["Alle tilfeller", "$O(VE^2)$", "høyst $O(VE)$ forøkende stier, og hver BFS koster $O(E)$", "blue"]],
  "Bipartitt matching med maks-flyt": [["Alle tilfeller", "$O(VE)$", "Ford-Fulkerson med $|f^*| \\le V$ og kapasitet 1 på alle kanter", "blue"]],
  "Stavkapping (Rod-Cutting)": [["Alle tilfeller", "$\\Theta(n^2)$", "to nøstede løkker", "blue"]],
  "LCS-Length (lengste felles delsekvens)": [["Alle tilfeller", "$\\Theta(mn)$", "tabell med $m \\cdot n$ celler", "blue"]],
  "0-1 ryggsekk (Knapsack)": [["Alle tilfeller", "$\\Theta(nW)$", "ikke polynomisk når $W$ er skrevet i binær", "blue"]],
  "Aktivitetsutvelgelse": [["Alle tilfeller", "$\\Theta(n \\lg n)$", "sorteringen dominerer", "blue"]],
  "Fraksjonell ryggsekk (kontinuerlig)": [["Alle tilfeller", "$\\Theta(n \\lg n)$", "sorteringen etter kilopris", "blue"]],
  "Huffman-koding": [["Alle tilfeller", "$\\Theta(n \\lg n)$", "prioritetskø", "blue"]],
  "Reduksjoner (Karp, Cook og Levin)": [["Alle tilfeller", "polynomisk", "reduksjonen selv må være polynomisk", "blue"]],
  "CIRCUIT-SAT": [["Alle tilfeller", "$O(2^n \\cdot |C|)$", "prøver $2^n$ tilordninger", "red"]],
  "SUBSET-SUM": [["Alle tilfeller", "$O(n \\cdot 2^n)$", "$2^n$ delmengder, og summen tar $O(n)$", "red"]],
  "VERTEX-COVER": [["Alle tilfeller", "$O\\left(\\binom{n}{k} \\cdot |E|\\right)$", "prøver alle mengder med $k$ noder", "red"]],
  "HAM-CYCLE": [["Alle tilfeller", "$O(n \\cdot n!)$", "$n!$ permutasjoner, og hver sjekkes på $O(n)$", "red"]],
};

// CLRS 4. utgave, 12.3: TRANSPLANT og TREE-DELETE. Linjenumrene er CLRS sine.
export const TD_CODE = [
  { hdr: true, t: "TRANSPLANT(T, u, v)" },
  { n: "1", ln: 1, t: "if u.p == NIL", m: "" },
  { n: "2", ln: 2, t: "  T.root = v", m: "" },
  { n: "3", ln: 3, t: "elseif u == u.p.left", m: "" },
  { n: "4", ln: 4, t: "  u.p.left = v", m: "" },
  { n: "5", ln: 5, t: "else u.p.right = v", m: "" },
  { n: "6", ln: 6, t: "if v ≠ NIL", m: "" },
  { n: "7", ln: 7, t: "  v.p = u.p", m: "" },
  { hdr: true, t: "TREE-DELETE(T, z)" },
  { n: "1", ln: 1, t: "if z.left == NIL", m: "" },
  { n: "2", ln: 2, t: "  TRANSPLANT(T, z, z.right)", m: "" },
  { n: "3", ln: 3, t: "elseif z.right == NIL", m: "" },
  { n: "4", ln: 4, t: "  TRANSPLANT(T, z, z.left)", m: "" },
  { n: "5", ln: 5, t: "else y = TREE-MINIMUM(z.right)", m: "" },
  { n: "6", ln: 6, t: "  if y.p ≠ z", m: "" },
  { n: "7", ln: 7, t: "    TRANSPLANT(T, y, y.right)", m: "" },
  { n: "8", ln: 8, t: "    y.right = z.right", m: "" },
  { n: "9", ln: 9, t: "    y.right.p = y", m: "" },
  { n: "10", ln: 10, t: "  TRANSPLANT(T, z, y)", m: "" },
  { n: "11", ln: 11, t: "  y.left = z.left", m: "" },
  { n: "12", ln: 12, t: "  y.left.p = y", m: "" }
];

export const ALG_BANK = [
  { cat: "Sortering", items: [
    { n: "Insertion-Sort", l: "1", d: "Setter ett og ett tall inn på riktig plass i en sortert del til venstre.", sim: SimInsertion, pseudo: IN_CODE,
      runtime: "Beste tilfelle Θ(n) (allerede sortert). Verste tilfelle Θ(n²) (omvendt sortert). Gjennomsnitt Θ(n²).",
      correctness: "Løkkeinvariant: A[1 : i − 1] er sortert før hver runde. Initialisering: A[1 : 1] er alltid sortert. Vedlikehold: key settes inn på riktig plass, så A[1 : i] er sortert. Terminering: løkken stopper med i = n + 1, og da er hele tabellen sortert.",
      props: ["Sorterer på plass, uten ekstra tabell", "Rask for små eller nesten sorterte tabeller"] },
    { n: "Merge-Sort", l: "3", d: "Deler tabellen i to, sorterer hver halvdel og flettes sammen.", sim: SimMerge, pseudo: MS_CODE,
      runtime: "Θ(n lg n) i alle tilfeller, siden hvert av de lg n nivåene koster Θ(n). Rekurrens T(n) = 2T(n/2) + Θ(n).",
      correctness: "Induksjon over n. Grunntilfelle: ett element er sortert. Induktivt steg: begge halvdelene er sortert av hypotesen, og MERGE gir en sortert tabell fordi den alltid velger det minste hodet.",
      props: ["Ikke på plass: bruker hjelpetabellene L og R", "Stabil: like verdier beholder rekkefølgen", "Forutsigbar tid, uavhengig av input"] },
    { n: "Quicksort", l: "3", d: "Velger en pivot, deler tabellen i mindre og større tall, og sorterer hver del.", sim: QsTreeSim, pseudo: QS_CODE,
      runtime: "Typisk Θ(n lg n), når pivoten deler tabellen omtrent likt. Verste tilfelle Θ(n²), for eksempel sortert input med siste element som pivot.",
      correctness: "PARTITION plasserer pivot på sin endelige plass, med mindre elementer til venstre og større til høyre. Rekursjon på de to delene gir en sortert tabell (induksjon).",
      props: ["Sorterer på plass, med konstant ekstra minne bortsett fra rekursjonsstakken", "Ikke stabil", "Rask i praksis på typiske input"] },
    { n: "Randomized-Quicksort", l: "3", d: "Samme som Quicksort, men pivoten velges tilfeldig.", sim: QsRandSim, pseudo: RQ_CODE,
      runtime: "Forventet Θ(n lg n) for alle input, siden en tilfeldig pivot gir god deling i gjennomsnitt. Verste tilfelle er fortsatt Θ(n²), men svært lite sannsynlig.",
      correctness: "Samme argument som Quicksort: RANDOMIZED-PARTITION plasserer pivot på sin endelige plass. Det tilfeldige valget endrer ikke korrektheten, bare kjøretiden.",
      props: ["Samme korrekthet som Quicksort", "Ingen input er verst for alle kjøringer", "Samme partisjon som Quicksort"] },
    { n: "Heapsort", l: "5", d: "Bygger en maks-haug og henter ut største element gang på gang.", sim: SimHeapsort, pseudo: HEAPSORT_CODE,
      runtime: "Θ(n lg n) i verste tilfelle. BUILD-MAX-HEAP er Θ(n), og det går n − 1 uttak med MAX-HEAPIFY på O(lg n) hver. Θ(n) bare når alle elementene er like.",
      correctness: "Invariant: etter hver runde ligger de største elementene sortert i A[i : n], og heapen er A[1 : i − 1]. Ved hvert uttak er toppen størst av de gjenværende.",
      pre: ["Tabellen A[1 : n] har n tall. Ingen antakelser om rekkefølgen."],
      props: ["In-place", "Ikke stabil", "Θ(n) når alle verdiene er like"] },
    { n: "Counting-Sort", l: "4", d: "Teller forekomster av hver verdi i et lite verdiområde 0 til k.", sim: SimCounting, pseudo: CS_CODE,
      runtime: "Θ(n + k). Når k er en konstant, er det Θ(n). Sammenligner ikke elementer, så den slipper Ω(n lg n)-grensen.",
      correctness: "Stabil: B fylles baklengs, så like verdier beholder rekkefølgen fra A. Invariant: C[i] er den siste ledige plassen for verdi i.",
      props: ["Stabil", "Ikke på plass: bruker tabellene C og B", "Krever heltall i et kjent, lite område"] },
    { n: "Radix-Sort", l: "4", d: "Sorterer siffer for siffer med en stabil sortering.", sim: SimRadix, pseudo: RX_CODE,
      runtime: "Θ(d(n + k)) for tall med d siffer i base k. Når d og k er konstanter, er det Θ(n).",
      correctness: "Induksjon over siffer: etter siffer i er tabellen sortert etter de i minste sifrene. Stabiliteten gjør at sorteringen av de siste sifrene bevares.",
      props: ["Stabil, hvis subrutinen er det", "Subrutinen må være stabil, ellers feiler algoritmen", "Sorterer kun etter siffer, ikke sammenligninger"] },
    { n: "Bucket-Sort", l: "4", d: "Fordeler tall i bøtter over intervallet [0, 1) og sorterer hver bøtte.", sim: SimBucket, pseudo: BK_CODE,
      runtime: "Forventet Θ(n) når tallene er uniformt fordelt i [0, 1). Verste tilfelle Θ(n²), siden alle kan havne i samme bøtte.",
      correctness: "Hver bøtte sorteres, og bøttene leses i stigende rekkefølge. Da er hele tabellen sortert.",
      props: ["Forutsetter uniform fordeling i [0, 1)", "Stabil, hvis bøttesorteringen er det", "Bruker ekstra minne for n bøtter"] }
  ] },
  { cat: "Søk, seleksjon og binære søketrær", items: [
    { n: "Binærsøk (Bisect)", l: "3", d: "Halverer søkeområdet i en sortert tabell til tallet er funnet.", sim: SimBisect, pseudo: BS_CODE,
      runtime: "Θ(lg n). Rekurrens T(n) = T(n/2) + 1, som gir lg n + 1 runder i verste tilfelle. Hver runde halverer søkeområdet.",
      correctness: "Invariant: hvis v finnes i A, ligger den i A[p…r]. Halvering beholder invarianten, og et tomt område betyr at v ikke finnes.",
      props: ["Krever en sortert tabell", "Bruker O(1) minne i iterativ form (Bisect′)", "Halverer søkeområdet hvert kall"] },
    { n: "Randomized-Select og Select", l: "4", d: "Finner det k-te minste elementet ved å dele tabellen rundt en pivot.", sim: SimRandSelect, pseudo: RS_CODE,
      runtime: "Randomized-Select: forventet Θ(n), verste tilfelle Θ(n²). Select (median av medianer): Θ(n) i verste tilfelle.",
      correctness: "Partisjonen plasserer pivot på sin endelige plass. Vi går inn i den ene siden, og trekker fra rangen til pivot når vi går til høyre.",
      props: ["Trenger ikke å sortere hele tabellen", "Tilfeldig pivot gir forventet lineær tid", "Samme partisjon som Quicksort"] },
    { n: "Iterative-Tree-Search", l: "5", d: "Søker etter en nøkkel i et binært søketre ved å gå til venstre eller høyre.", sim: SimBSTSearch, pseudo: TS_CODE,
      runtime: "O(h): Θ(lg n) forventet for et tilfeldig tre, og Θ(n) i verste tilfelle for et ubalansert tre.",
      correctness: "Binært søketre-egenskapen gjør at alle mindre nøkler er i venstre deltre, så vi kan kutte bort det andre deltreet.",
      pre: ["Treet er et binært søketre"],
      props: ["Iterativ versjon uten kallstakk", "Følger én sti fra roten"] },
    { n: "Tree-Minimum, Tree-Maximum og Tree-Successor", l: "5", d: "Finner minste og største nøkkel, og neste nøkkel i et binært søketre.", pseudo: TREE_MIN_CODE,
      runtime: "$O(h)$ i alle tilfeller. Minimum og maksimum følger én sti ned til et blad. Successor går høyst opp til en forelder og ned til ett minimum.",
      correctness: "Tree-Minimum: alle mindre nøkler ligger i venstre deltre, så den minste er lengst til venstre. Tree-Successor: har x et høyre deltre, er etterfølgeren minimum i det. Ellers er den første forelderen y der x ligger i venstre deltre.",
      pre: ["Treet er et binært søketre"],
      props: ["Tree-Minimum og Tree-Maximum går bare nedover", "Tree-Successor kan gå opp fra en node uten høyre barn", "Gir neste nøkkel i sortert rekkefølge uten å sortere på nytt"] },
    { n: "INORDER-TREE-WALK", l: "5", d: "Skriver ut nøklene i et binært søketre i sortert rekkefølge.", pseudo: INORDER_CODE,
      runtime: "$\\Theta(n)$. Hver node besøkes én gang, og det blir ett NIL-kall for hvert tomt barn.",
      correctness: "Induksjon over treet: venstre deltre skrives ut først, så noden, så høyre deltre. Binærsøketre-egenskapen gir sortert rekkefølge.",
      pre: ["Treet er et binært søketre. Uten den egenskapen er utskriften ikke sortert."],
      props: ["Gir nøklene i sortert rekkefølge", "Pensum: CLRS 12.1"] },
    { n: "Tree-Insert", l: "5", d: "Setter inn nøkler i et binært søketre og bevarer søketre-egenskapen.", sim: SimBSTInsert, pseudo: TI_CODE,
      runtime: "O(h), altså Θ(lg n) forventet og Θ(n) i verste tilfelle.",
      correctness: "Vi følger søkeveien til en ledig plass, så binært søketre-egenskapen gjelder for den nye noden.",
      pre: ["T er et binært søketre"],
      props: ["Setter alltid inn som løvnode", "Setter forelderpekeren z.p = y"] },
    { n: "Tree-Delete og Transplant", l: "5", d: "Fjerner en node fra et binært søketre. Søketre-egenskapen bevares ved at noden erstattes av et barn, eller av etterfølgeren når den har to barn.", pseudo: TD_CODE,
      runtime: "O(h) i alle tilfeller. Det eneste som kan ta tid er TREE-MINIMUM, som går ned i treet. Alt annet er konstant.",
      correctness: "Uten venstre barn, eller uten høyre barn, tar barnet plassen. Med to barn tar etterfølgeren y plassen til z. Hvis y ikke er z.right, flyttes y sitt høyre barn opp først. Til slutt får y både venstre og høyre barn fra z.",
      props: ["Bevarer søketre-egenskapen", "TRANSPLANT bytter ut et subtre med et annet", "Kjøretid O(h), ikke O(lg n) med mindre treet er balansert"] }
  ] },
  { cat: "Datastrukturer", items: [
    { n: "Tabell og matrise: adressering", l: "2a", d: "Tabeller ligger i sammenhengende minne, så et element finnes ved å regne ut adressen: adresse(A[i]) = a + b·(i − s), der a er startadressen, b er størrelsen per element og s er startindeksen. Oppslag er O(1)." },
    { n: "Direkte adressering", l: "2a", d: "Nøkkelen er indeksen i tabellen, så søk, innsetting og sletting er ett oppslag.", pseudo: DIRECT_CODE,
      runtime: "$\\Theta(1)$ for hver operasjon.",
      correctness: "Hver nøkkel har sin egen plass, så det er ingen kollisjoner. Oppslaget er riktig fordi $T[k]$ bare inneholder elementet med nøkkel $k$.",
      props: ["Krever at nøklene er små heltall", "Stor tabell hvis nøkkelområdet er stort", "Pensum: CLRS 11.1"] },
    { n: "Stakk: PUSH og POP", l: "2a", d: "Legger inn og tar ut elementer øverst i en stakk (LIFO).", sim: SimStackV, pseudo: ST_CODE_V,
      runtime: "PUSH, POP og STACK-EMPTY tar O(1).",
      correctness: "Hver operasjon endrer bare toppen. Derfor er stakken alltid et sett av elementer i innsettingsrekkefølge, og POP gir det sist innsatte.",
      props: ["LIFO: sist inn, først ut", "Brukes til angre og til rekursjon"] },
    { n: "Kø: ENQUEUE og DEQUEUE", l: "2a", d: "Legger inn bakerst og tar ut først (FIFO), i en sirkulær tabell.", sim: SimQueueV, pseudo: QU_CODE_V,
      runtime: "ENQUEUE og DEQUEUE tar O(1).",
      correctness: "Head peker alltid på det eldste elementet og tail på neste ledige plass. Når de når slutten, hopper de til plass 1, så ingen plass blir brukt to ganger.",
      props: ["FIFO: først inn, først ut", "Sirkulær tabell med head og tail"] },
    { n: "Lenket liste: LIST-PREPEND og LIST-INSERT", l: "2a", d: "Innsetting først, eller etter en node vi allerede har en peker til. Pekerne endres i en bestemt rekkefølge.", sim: SimListInsV, pseudo: LI_INS_CODE_V,
      runtime: "LIST-PREPEND O(1). LIST-INSERT O(1) når vi har y." },
    { n: "Lenket liste: LIST-SEARCH og LIST-DELETE", l: "2a", d: "Søk etter nøkkelen, og sletting av noden vi har en peker til.", sim: SimListV, pseudo: LI_CODE_V,
      runtime: "LIST-PREPEND O(1). LIST-SEARCH O(n). LIST-DELETE O(1) i dobbel-lenket liste, O(n) i enkel-lenket liste.",
      correctness: "LIST-PREPEND setter x først og peker på gammel head. LIST-SEARCH følger pekerne til nøkkelen finnes eller listen er slutt. LIST-DELETE oppdaterer pekerne rundt x.",
      props: ["Innsetting først og sletting med peker er raskt", "Søk må gå gjennom listen"] },
    { n: "Hashtabell med kjeding: CHAINED-HASH-INSERT", l: "2a", d: "Hashfunksjon velger bøtte, og kollisjoner legges i en kjede i bøtta.", sim: SimHashV, pseudo: HA_CODE_V,
      runtime: "Verste tilfelle Θ(n), når alle nøkler havner i samme bøtte. Forventet O(1 + α) med α = n/m under antakelsen om uniform hashing.",
      correctness: "Hver nøkkel ligger i bøtta h(k). Søk må bare gå gjennom kjeden i den bøtta. Derfor finner vi nøkkelen hvis den er satt inn.",
      props: ["Kollisjon: to nøkler med samme hashverdi", "Hashfunksjonen må være deterministisk"] },
    { n: "Perfekt hashing", l: "2a", d: "To nivåer med hashing for et fast sett med nøkler, slik at søk alltid tar O(1). Pensum har ingen pseudokode for den, så forklaringen står i forelesningen." },
    { n: "Tabelldobling: TABLE-INSERT", l: "2a", d: "Dobler tabellen når den er full. Gir amortisert O(1) per innsetting.", sim: SimDynV, pseudo: DY_CODE_V,
      runtime: "Enkel innsetting O(1). Innsetting som dobler tabellen koster O(n). Amortisert O(1) per innsetting.",
      correctness: "Etter hver innsetting inneholder tabellen de innsatte elementene, og størrelsen er alltid minst antall elementer. Kopieringene er telt med i kostnaden.",
      props: ["Amortisert analyse: gjennomsnittet over en serie er lavt", "Verste tilfelle er for pessimistisk"] },
    { n: "MULTIPOP (aggregert analyse)", l: "2a", d: "Fjerner de $k$ øverste elementene fra en stakk, eller alle hvis det er færre.", pseudo: MULTIPOP_CODE,
      runtime: "$O(s)$ for én MULTIPOP, men $O(1)$ amortisert per operasjon.",
      correctness: "Hvert element kan bare fjernes én gang etter at det er lagt inn. Med $n$ operasjoner er det høyst $n$ fjerninger i alt.",
      props: ["Aggregert analyse av en følge av operasjoner", "Pensum: CLRS 16.1"] },
    { n: "Prioritetskø: Max-Heap-Insert og Max-Heap-Extract-Max", l: "5", d: "Setter inn og henter ut det største elementet i en maks-haug.", sim: SimPriorityQueue, pseudo: PQ_CODE,
      runtime: "MAX-HEAP-INSERT, MAX-HEAP-EXTRACT-MAX og MAX-HEAP-INCREASE-KEY: O(lg n).",
      correctness: "Heapegenskapen gjelder før og etter hver operasjon. MAX-HEAPIFY retter opp brudd etter Extract-Max, og MAX-HEAP-INCREASE-KEY etter Insert. Begge bytter langs én sti.",
      pre: ["Heapegenskapen gjelder før operasjonen starter"],
      props: ["Komplett binærtre lagret i tabell", "Toppen er det største elementet", "Ikke et søketre"] },
    { n: "MAX-HEAPIFY", l: "5", d: "Flytter en node nedover i heapen til heapegenskapen holder igjen.", sim: SimMaxHeapify, pseudo: HEAPIFY_CODE,
      runtime: "O(lg n) i verste tilfelle, fordi elementet kan sakke ned fra roten til et blad. O(1) når heapegenskapen allerede holder.",
      correctness: "A[i] kan være for lite, men deltrærne under er maks-heaper. Bytte med det største barnet gjenoppretter heapegenskapen, og kallet fortsetter der bytte skjedde.",
      pre: ["Venstre og høyre deltre under i er maks-heaper. A[i] kan være mindre enn barna."],
      props: ["Bruker bare plass på rekursjonsstakken", "Grunnlag for Heapsort og BUILD-MAX-HEAP"] },
    { n: "BUILD-MAX-HEAP", l: "5", d: "Gjør en vilkårlig tabell om til en maks-heap ved å kalle MAX-HEAPIFY fra midten og bakover.", sim: SimBuildHeap, pseudo: BUILD_CODE,
      runtime: "Θ(n) i alle tilfeller. Det er n/2 kall, men de fleste nodene står lavt og er billige å fikse. En grov analyse gir O(n lg n), som er for svakt.",
      correctness: "Løkkeinvariant: hver node med indeks større enn i er rot i en maks-heap før hvert kall. Bladene er heaper med ett element.",
      pre: ["Tabellen A har n elementer. Ingen antakelser om rekkefølgen."],
      props: ["In-place", "Bygger heapen i lineær tid", "Første steg i Heapsort"] },
    { n: "Disjunkte mengder: Make-Set, Find-Set og Union", l: "9", d: "Holder styr på disjunkte mengder. Brukes i Kruskal.", pseudo: () => DS_CODE, simRef: () => SimForestDS,
      pre: ["Make-Set(x) må kalles for hvert element før Find-Set eller Union bruker x."],
      runtime: "Make-Set: $\\Theta(1)$. Find-Set og Union: amortisert $O(\\alpha(n))$ med union etter rang og pekerkomprimering.",
      correctness: "Hver mengde er et tre der roten er representanten. Find-Set(u) og Find-Set(v) er like hvis og bare hvis u og v er i samme mengde.",
      props: ["Input: elementer x og y. Output: representant (Find-Set), eller sammenslått mengde (Union)", "Datastruktur: skog med foreldrepekere x.p og rang x.rank", "Minnebruk: $\\Theta(n)$ for n elementer", "Egenskap: Find-Set(u) ≠ Find-Set(v) betyr at kanten (u, v) ikke lager en sykel"] },
    { n: "Connected-Components og Same-Component", l: "9", d: "Finner komponentene i en graf: starter med én mengde per node, og slår sammen nodene i hver kant. Same-Component sjekker etterpå om to noder er i samme komponent.", pseudo: slideCode("Connected-Components(G)", CC_LINES),
      runtime: "$O(V + E \\cdot \\alpha(V))$ med union by rank og pekerkomprimering.",
      correctness: "Etter at alle kantene er behandlet, har to noder samme mengde hvis og bare hvis de ligger i samme sammenhengende komponent.",
      pre: ["Grafen kan være usammenhengende. Hver node er først en egen mengde."],
      props: ["Input: graf G. Output: mengdene, én per sammenhengende komponent", "Bruker Make-Set, Find-Set og Union", "Minnebruk: $\\Theta(V)$", "Same-Component er bare riktig etter CONNECTED-COMPONENTS", "Pensum: CLRS 19.1"] },
  ] },
  { cat: "Traversering i grafer", items: [
    { n: "BFS (bredde-først-søk)", pal: VCODE8, l: "8", d: "Besøker noder lag for lag fra startnoden. Finner korteste vei uten vekter.", pseudo: () => BFS_CODE, simRef: () => SimBFS,
      runtime: "$\\Theta(V + E)$. Hver node og kant behandles konstant mange ganger.",
      correctness: "Etter BFS er $v.d$ lik den korteste avstanden fra $s$ til $v$, målt i antall kanter, for alle noder $v$ som kan nås fra $s$.",
      props: ["Input: graf G og startnode s. Output: d og π for hver node", "Datastruktur: kø (først inn, først ut), farge og π", "Minnebruk: $\\Theta(V)$", "Forutsetning: kantene veier like mye (ingen vekter)", "Sti: Print-Path følger π bakover fra v"] },
    { n: "DFS og DFS-Visit (dybde-først-søk)", pal: VCODE8, l: "8", d: "Går så dypt som mulig før den går tilbake. Gir tidsstempler og kantklassifisering.", pseudo: () => DFS_CODE, simRef: () => SimDFS,
      runtime: "$\\Theta(V + E)$. Hver node får to tidsstempler, og hver kant sjekkes én gang.",
      correctness: "Parentesteoremet og hvit-sti-teoremet gjelder for d- og f-tidene. Hver kant klassifiseres som trekant, bakover, forover eller kryss.",
      props: ["Input: graf G. Output: d, f, π og kantklassifiseringen", "Datastruktur: kallstakk (rekursjon), eller stakk", "Minnebruk: $\\Theta(V)$ for kallstakken i verste tilfelle", "Forutsetning: ingen. Gjelder både rettede og urettede grafer"] },
    { n: "Topological-Sort", pal: VCODE8, l: "8", d: "Ordner noder i en rettet asyklisk graf slik at alle kanter peker fremover.", pseudo: TOPO_CODE, simRef: () => SimTopo,
      runtime: "$\\Theta(V + E)$: én DFS, og å sette inn hver node først i en lenket liste koster $O(1)$.",
      correctness: "Gir en topologisk rekkefølge hvis og bare hvis G er en DAG. En bakoverkant betyr at det finnes en sykel, og da finnes ingen topologisk rekkefølge.",
      props: ["Input: rettet graf G. Output: listen med nodene i topologisk rekkefølge", "Datastruktur: lenket liste, og DFS-stakk", "Minnebruk: $\\Theta(V)$", "Forutsetning: G er en DAG", "Flere gyldige rekkefølger kan finnes"] },
    { n: "Strongly-Connected-Components", pal: VCODE8, l: "8", d: "Finner grupper av noder der alle kan nå hverandre i rettet graf.", pseudo: SCC_CODE, simRef: () => SimSCC,
      runtime: "$\\Theta(V + E)$: to DFS, og å snu alle kantene koster $\\Theta(V + E)$.",
      correctness: "Hver DFS-Visit fra toppnivå i andre runde er én sterkt sammenhengende komponent, fordi noden med størst f ligger i en komponent uten innkanter fra andre komponenter.",
      props: ["Input: rettet graf G. Output: hver node merket med sin komponent", "Datastruktur: G, G^T og sluttidene f", "Minnebruk: $\\Theta(V + E)$ for G^T", "Komponentene kan sorteres topologisk"] }
  ] },
  { cat: "Minimale spenntrær", items: [
    { n: "Generic-MST", l: "9", d: "Den generelle metoden som Kruskal og Prim bygger på. Legger til trygge kanter.", pseudo: GENMST_CODE, simRef: () => SimCutLight,
      pre: ["Grafen G er sammenhengende, urettet og har vekter w."],
      runtime: "Avhenger av hvordan de trygge kantene finnes. For Kruskal og Prim: se oppføringene under.",
      correctness: "Invariant: A er alltid en del av et minimalt spenntre. En lett kant over et snitt som respekterer A er trygg, så A ∪ {(u, v)} er fortsatt del av et minimalt spenntre.",
      props: ["Input: graf G og vekter w. Output: et minimalt spenntre A", "Datastruktur: mengden A av kanter", "Minnebruk: $\\Theta(V)$ for A", "Egenskap: snittet må respektere A, ikke bare være lett"] },
    { n: "MST-Kruskal", l: "9", d: "Legger til den letteste kanten som ikke lager en sykel.", pseudo: () => KR_CODE, simRef: () => SimKruskal,
      pre: ["Grafen er sammenhengende. Ellers gir Kruskal en skog, ikke et spenntre.", "Sorteringen er sammenligningsbasert."],
      correctness: "Hver kant som legges til, er en lett kant over et snitt som respekterer A. Derfor er den trygg, og Kruskal er et Generic-MST.",
      props: ["Input: graf G og vekter w. Output: kantene A i et minimalt spenntre", "Datastruktur: kantliste sortert på vekt, og disjunkte mengder (skog)", "Minnebruk: $\\Theta(V + E)$", "Grådig: letteste kant som ikke lager sykel"] },
    { n: "MST-Prim", l: "9", d: "Vokser ett tre fra en startnode ved å legge til den letteste kanten ut av treet.", pseudo: () => PR_CODE, simRef: () => SimPrim,
      pre: ["Grafen er sammenhengende. Prim dekker bare komponenten til startnoden r."],
      correctness: "Kanten (π(u), u) som legges til, er den letteste kanten over snittet mellom treet og resten av grafen. Derfor er den trygg.",
      props: ["Input: graf G, vekter w og startnode r. Output: forgjengere π, og kantene i treet", "Datastruktur: prioritetskø Q (binær haug) med key og π", "Minnebruk: $\\Theta(V)$ for Q, key og π", "Nøkkelen er én kants vekt, ikke en korteste avstand fra r"] }
  ] },
  { cat: "Korteste vei fra én node", items: [
    { n: "Dijkstra", l: "10", d: "Korteste vei fra én node når alle kanter har ikke-negative vekter. Tar ut noden med lavest d fra Q, og relakserer kantene fra den.", pseudo: () => DJ_CODE, simRef: () => SimDijkstra,
      pre: ["Alle kantvekter er ikke-negative: w(u, v) ≥ 0. Grafen kan være rettet eller urettet."],
      correctness: "Når u tas ut av Q, er u.d = δ(s, u). Grunnen er at alle andre noder i Q har d minst like stor, og kantene er ikke-negative, så ingen senere vei kan bli kortere.",
      props: ["Input: graf G, vekter w ≥ 0 og startnode s. Output: d og π for hver node", "Datastruktur: prioritetskø Q (binær haug) med d som nøkkel, og mengden S", "Minnebruk: $\\Theta(V + E)$ for graf, Q og d", "Grådig: velger alltid den lokalt billigste noden og låser den", "Feiler med negative kanter: en node i S kan få en kortere vei senere"] },
    { n: "Bellman-Ford", l: "10", d: "Korteste vei fra én node, også med negative kantvekter. Går gjennom alle kantene |V| − 1 ganger, og sjekker en ekstra runde for negative sykler.", pseudo: () => BF_CODE, simRef: () => SimBellmanFord,
      runtime: "$\\Theta(VE)$. Linje 1 gir $\\Theta(V)$. Linje 2–4 gir $(|V| - 1) \\cdot |E|$ RELAX-kall. Linje 5–7 gir $\\Theta(E)$. Totalt $\\Theta(VE)$.",
      correctness: "Etter runde i har alle noder med korteste vei på høyst i kanter riktig d. Korteste enkle vei har høyst |V| − 1 kanter, så d er riktig etter |V| − 1 runder. Hvis kontrollrunden fortsatt kan RELAX-e en kant, finnes det en negativ sykel som kan nås fra s.",
      pre: ["Kantvektene kan være negative, men det må ikke finnes en negativ sykel som kan nås fra s."],
      props: ["Input: graf G, vekter w og startnode s. Output: d og π, eller FALSE hvis det finnes en negativ sykel som kan nås fra s", "Datastruktur: d og π for hver node, og kantlisten i fast rekkefølge", "Minnebruk: $\\Theta(V)$ for d og π", "Oppdager negative sykler som kan nås fra s", "Pensum: CLRS 22.1 (figur 22.4)"] },
    { n: "DAG-Shortest-Paths", l: "10", d: "Korteste vei i en rettet asyklisk graf, ved å gå gjennom noder i topologisk rekkefølge. Hver kant behandles bare én gang.", pseudo: () => DAG_CODE, simRef: () => SimDag,
      runtime: "$\\Theta(V + E)$: topologisk sortering $\\Theta(V + E)$, initialisering $\\Theta(V)$ og én RELAX per kant $\\Theta(E)$.",
      correctness: "Når u behandles, er alle inn-kanter til u allerede behandlet (topologisk rekkefølge). Derfor er u.d riktig når vi bruker den, og etter én gjennomgang er alle d riktige.",
      pre: ["Grafen må være en DAG. Ellers finnes ingen topologisk rekkefølge."],
      props: ["Input: rettet asyklisk graf G, vekter w og startnode s. Output: d og π", "Datastruktur: topologisk rekkefølge (en liste over nodene), d og π", "Minnebruk: $\\Theta(V)$", "Negative kantvekter er tillatt, fordi det ikke finnes sykler", "Pensum: CLRS 22.2 og lysark 137–141"] },
    { n: "RELAX", l: "10", d: "Sjekker én kant u → v, og oppdaterer d[v] og π[v] hvis det finnes en kortere vei. Alle algoritmene bruker den.", pseudo: () => RELAX_CODE, simRef: () => SimRelax,
      runtime: "$\\Theta(1)$ per kant.",
      correctness: "Hvis v.d > u.d + w(u, v), finnes det en kortere vei til v via u, så det nye estimatet er en øvre grense. v.d kan bare bli mindre, aldri større.",
      props: ["Input: kanten (u, v), vekten w(u, v) og de nåværende estimatene", "Datastruktur: d og π for u og v", "Minnebruk: $\\Theta(1)$"] },
    { n: "INITIALIZE-SINGLE-SOURCE", l: "10", d: "Setter avstanden til startnoden til 0, og alle andre til ∞, før kantene relakseres.", pseudo: INIT_SS_CODE,
      runtime: "$\\Theta(V)$.",
      correctness: "Etter initialiseringen er $s.d = 0$ og alle andre $d = \\infty$, og ingen node har forgjenger. RELAX bygger videre på dette.",
      props: ["Starter alle korteste-vei-algoritmene", "Pensum: CLRS 22.1"] },
    { n: "PRINT-PATH (sti fra π)", l: "10", d: "Skriver ut korteste vei fra s til v ved å følge forgjengerne π bakover, og snu rekkefølgen.", pseudo: () => PATH_CODE, simRef: () => SimPathRebuild,
      runtime: "$O(V)$. Stien har høyst $V$ noder.",
      correctness: "Hvis v er nådd fra s via π, skriver PRINT-PATH ut stien fra s til v, fordi den skriver ut forelderen først og v sist.",
      props: ["Input: G, startnode s og node v. Output: stien fra s til v, eller en melding om at den ikke finnes", "Datastruktur: π-pekerne fra en korteste-vei-kjøring", "Minnebruk: $O(V)$ for rekursjonen", "Pseudokoden er fra forelesning 8 (PRINT-PATH). Den står ikke på lysarkene for forelesning 10."] }
  ] },
  { cat: "Korteste vei mellom alle par", items: [
    { n: "Floyd-Warshall", l: "11", d: "Korteste vei mellom alle par med dynamisk programmering over mellomnoder. Tallene d(k)ij er korteste vei fra i til j der bare nodene 1 til k kan være mellomnoder.", pseudo: () => FW_CODE, simRef: () => SimFloyd },
    { n: "PRINT-ALL-PAIRS-SHORTEST-PATH", l: "11", d: "Skriver ut korteste vei mellom to noder ved å følge forgjengermatrisen π bakover fra j til i.", pseudo: () => PRINT_CODE, simRef: () => SimFwPath },
    { n: "Transitive-Closure", l: "11", d: "Finner om det finnes en vei mellom hvert par med noder: 1 eller 0 i matrisen, ikke lengden.", pseudo: () => TCP_CODE, simRef: () => SimTransClosure }
  ] },
  { cat: "Maksimal flyt", items: [
    { n: "Ford-Fulkerson-Method og Ford-Fulkerson", l: "12", d: "Finner maksimal flyt ved å øke flyten langs forøkende stier i restnettet. Stiene kan velges fritt.", pseudo: () => FF_CODE, simRef: () => SimFF },
    { n: "Edmonds-Karp", l: "12", d: "Ford-Fulkerson der forøkende stier velges med BFS, altså færrest kanter. Lysarkene har ingen egen pseudokode for den: den er Ford-Fulkerson, og forskjellen er hvordan stien velges.", simRef: () => SimEdmondsKarp },
    { n: "Restnett og forøkende sti", l: "12", d: "Flytnett og restnett side om side. Bakoverkanter opphever flyt.", simRef: () => SimResidual },
    { n: "Minimalt snitt (maks-flyt/min-snitt)", l: "12", d: "Snittet med minst kapasitet. Nodene som kan nås fra s i restnettet, gir snittet.", simRef: () => SimMinCut },
    { n: "Bipartitt matching med maks-flyt", l: "12", d: "Gjør en bipartitt graf om til et flytnett med kapasitet 1. Antall par er maks-flyten.", simRef: () => SimBipMatch }
  ] },
  { cat: "Dynamisk programmering", items: [
    { n: "Stavkapping, rekursiv (CUT-ROD)", l: "6", d: "Prøver alle første biter og kaller seg selv på resten. Samme delproblem regnes ut flere ganger.", sim: SimRodRecursion, pseudo: ROD_RC_CODE,
      runtime: "Θ(2ⁿ): hvert kall gjør opptil n nye kall. For n = 4 blir det 16 kall.",
      correctness: "Cut-Rod(n) prøver alle første biter. For hver bit er resten en stav av lengde n − i, og svaret er maksimum av disse.",
      props: ["Ovenfra og ned, uten lagring", "Overlappende delinstanser", "Grunnlaget for memoisering"] },
    { n: "Stavkapping med memoisering (FUNC′)", l: "6", d: "Samme rekursjon som Stavkapping, men svaret for hver lengde lagres. Et kall som er i cachen, slås opp.", sim: SimRodMemo, pseudo: ROD_MEMO_CODE,
      runtime: "$\\Theta(n^2)$. Hver av de $n$ delinstansene regnes ut én gang, og hver bruker en løkke på opptil $n$ steg.",
      correctness: "Samme argument som for Stavkapping. Cachen endrer bare hvor mange ganger vi regner, ikke svaret.",
      props: ["Ovenfra og ned med cache", "Gir samme svar som bottom-up", "Pensum: CLRS 14.3"] },
    { n: "Stavkapping (Rod-Cutting)", l: "6", d: "Deler en stav i biter for å få størst verdi. Tabellen fylles fra venstre.", sim: SimRodBottomUp, pseudo: BU_CODE,
      runtime: "Θ(n²): to nøstede løkker.",
      correctness: "r[j] er beste pris for en stav av lengde j. Den første biten i den løsningen er s[j], og r[j − s[j]] er optimal for resten.",
      props: ["Bottom-up", "Tabellen r, og valgene s", "Overlappende delinstanser"] },
    { n: "Hent ut oppdelingen (PRINT-CUT-ROD-SOLUTION)", l: "6", d: "Følger s fra n til 0, og finner den første biten i hvert steg.", sim: SimRodPrint, pseudo: ROD_PRINT_CODE,
      runtime: "O(n): hvert steg trekker minst én enhet fra n.",
      correctness: "s[n] er første bit i en optimal løsning for n. Resten, n − s[n], er optimal på samme måte.",
      props: ["Rekonstruksjon fra valgene", "Pensum: CLRS 14.1, ikke på lysarkene"] },
    { n: "LCS-Length (lengste felles delsekvens)", l: "6", d: "Finner lengden på den lengste felles delsekvensen, og lagrer pilene som trengs for å hente ut løsningen.", sim: SimLCSLength, pseudo: LCS_CODE,
      runtime: "Θ(mn) for tabellen.",
      correctness: "c[i, j] er lengden av LCS for prefiksene X[1…i] og Y[1…j]. Er tegnene like, tar vi dem med. Ellers velger vi det beste av å droppe ett tegn.",
      props: ["Bottom-up", "Pilene i b gir løsningen", "Tegnene trenger ikke ligge sammen"] },
    { n: "PRINT-LCS", l: "6", d: "Henter ut selve den lengste felles delsekvensen fra pilene b, startende nederst til høyre.", sim: SimPrintLCS, pseudo: LCS_PRINT_CODE,
      runtime: "O(m + n): hvert kall går ett steg mot øverst til venstre.",
      correctness: "Diagonal pil betyr at tegnet er med. Opp og venstre betyr at tegnet er droppet. Utskriften kommer etter rekursjonen, så tegnene kommer i rekkefølge.",
      props: ["Følger pilene b", "Gir en lengste felles delsekvens"] },
    { n: "0-1 ryggsekk (Knapsack)", l: "6", d: "Velger gjenstander med størst verdi innenfor en kapasitet, uten å dele gjenstander.", sim: SimKnapsackFill, pseudo: KN_CODE,
      runtime: "Θ(nW). Ikke polynomisk i inputstørrelsen når W er skrevet i binær.",
      correctness: "K[i, j] er beste verdi med gjenstandene 1…i og kapasitet j. Gjenstand i er med hvis verdien endret seg da den ble lagt til.",
      props: ["NP-hardt", "Bottom-up", "Rekonstruksjon fra tabellen"] }
  ] },
  { cat: "Grådige algoritmer", items: [
    { n: "Aktivitetsutvelgelse", l: "7", d: "Velger flest mulig aktiviteter som ikke overlapper, ved alltid å ta den som slutter tidligst.", sim: SimActivitySelector, pseudo: ACT_CODE,
      runtime: "Θ(n) når aktivitetene er sortert etter sluttid. Med sortering blir det Θ(n lg n).",
      correctness: "Den tidligst sluttende aktiviteten kan byttes inn i en optimal løsning, og resten er en mindre instans av samme type.",
      props: ["Grådig etter sluttid", "Ingen tabell", "Optimal"] },
    { n: "Rekursiv aktivitetsutvelgelse (Rec-Act-Sel)", l: "7", d: "Samme idé som den grådige algoritmen, men skrevet rekursivt: velg den første aktiviteten som starter etter den sist valgte, og løs resten rekursivt.", pseudo: slideCode("Rec-Act-Sel(s, f, k, n)", REC_ACT_LINES),
      runtime: "$\\Theta(n)$ når aktivitetene er sortert etter sluttid. Hver aktivitet besøkes én gang.",
      correctness: "Samme argument som for den grådige versjonen: den tidligst sluttende aktiviteten som er forenlig med de valgte, kan byttes inn i en optimal løsning.",
      props: ["Rekursiv versjon av Greedy-Activity-Selector", "Forutsetter sortering etter sluttid", "Pensum: CLRS 15.1 og lysark 90–99"] },
    { n: "Fraksjonell ryggsekk (kontinuerlig)", l: "7", d: "Tar gjenstander etter kilopris, og en brøkdel av den siste, slik at sekken fylles best mulig.", sim: SimFraksjonell, 
      runtime: "Θ(n lg n) for sorteringen, og Θ(n) for å fylle sekken.",
      correctness: "Den beste verdien per kilo kan byttes inn: en mindre verdifull kilo kan erstattes med en mer verdifull, uten å endre vekten.",
      props: ["Grådig etter kilopris", "Brøkdeler er lov", "Ikke optimal for 0-1"] },
    { n: "Huffman-koding", l: "7", d: "Bygger et binært kodetre der sjeldne tegn får lengre koder, ved å slå sammen de to minste trærne.", sim: SimHuffman, pseudo: HUFF_CODE,
      runtime: "Θ(n lg n) med en prioritetskø (min-haug).",
      correctness: "Optimal delstruktur og grådighetsegenskapen: de to minste tegnene kan ligge som søsken på dypeste nivå i en optimal kode.",
      props: ["Prefiksfri", "Grådig sammenslåing", "Kodelengde = dybde"] },
    { n: "Decode-PFC", l: "7", d: "Leser den kodede teksten bit for bit fra roten: venstre ved 0, høyre ved 1. Når vi når et blad, skriver vi ut tegnet og starter på nytt fra roten.", sim: SimDecode, pseudo: slideCode("Decode-PFC(T, C, n)", DECODE_PFC_LINES),
      runtime: "Θ(n), der n er antall bit i den kodede teksten. Hver bit leses én gang.",
      correctness: "Prefiksfri kode: ingen kode er begynnelsen på en annen. Derfor treffer vi alltid riktig blad før vi har lest for mye.",
      props: ["Prefiksfri kode", "Ingen skilletegn", "Pensum: lysark 149–157"] },
  ] },
  { cat: "NP-kompletthet og reduksjoner", items: [
    { n: "Reduksjoner (Karp, Cook og Levin)", l: "2b", d: "Oversetter en instans av ett problem til et annet, slik at svaret blir det samme. Viser retningen av vanskelighet.", sim: SimReduction,
      runtime: "Reduksjonen selv må være polynomisk i størrelsen på input. Svaret fra løseren kopieres direkte.",
      correctness: "Reduksjonen er korrekt når x ∈ X hvis og bare hvis f(x) ∈ Y. Da gir løsningen for Y svaret for X.",
      props: ["Turing: generell, kan kalle løseren flere ganger", "Cook: Turing-reduksjon i polynomisk tid", "Karp: ett kall, og svaret brukes direkte", "Levin: søk, der løsningen for Y oversettes tilbake", "Retningen av reduksjonen avgjør hva som kan konkluderes"] },
    { n: "CIRCUIT-SAT", l: "13", d: "Avgjør om en boolsk krets kan gjøres sann. Første NP-komplette problem. Lysarkene har ingen pseudokode for den, bare navnet.",
      runtime: "Ingen kjent polynomisk algoritme. Å sjekke én gitt inngang er polynomisk, men å prøve alle $2^n$ inngangene er eksponentielt.",
      correctness: "Cook-Levin: CIRCUIT-SAT er NP-komplett. Alle problemer i NP reduserer til det.",
      props: ["Første problem vist NP-komplett (Cook-Levin)", "Brukes som utgangspunkt for mange andre reduksjoner", "Ingen kjent polynomisk løser, og P = NP er åpent"] },
    { n: "HAS-SHORT-PATH", l: "13", d: "Avgjør om det finnes en sti fra u til v med høyst k kanter. BFS gir avstanden, og vi sjekker den mot k.", pseudo: slideCode("HAS-SHORT-PATH(G, u, v, k)", N13_HAS_SHORT),
      runtime: "$O(V + E)$ for BFS. Beslutningen legger bare til én sammenligning.",
      correctness: "BFS gir korteste avstand $v.d$ i en uvektet graf. Det finnes en sti med høyst $k$ kanter hvis og bare hvis $v.d \\leq k$.",
      props: ["Beslutningsproblem", "Bygger på BFS", "Polynomisk, så det er i P"] },
    { n: "VERIFY-SHORT-PATH", l: "13", d: "Sjekker et sertifikat: er p en sti fra u til v med høyst k kanter?", pseudo: slideCode("VERIFY-SHORT-PATH(G, u, v, k; p, n)", N13_VERIFY_SHORT),
      runtime: "$O(n)$ kantsjekker, der $n$ er antall noder i stien. Polynomisk.",
      correctness: "Stien er gyldig hvis og bare hvis den har høyst $k$ kanter, starter i $u$, slutter i $v$, og hvert par etter hverandre er en kant.",
      props: ["Verifikasjonsalgoritme for NP", "Sertifikatet er stien", "Lengdesjekken kommer først"] },
    { n: "HAS-HAM-CYCLE", l: "13", d: "Reduserer HAM-CYCLE til LONG-PATH: en ny node u' får de samme naboene som u.", pseudo: slideCode("HAS-HAM-CYCLE(G)", N13_HAM_REDUCTION),
      runtime: "Polynomisk: vi legger til én node og høyst $|V|$ kanter.",
      correctness: "G har en hamiltonsykel hvis og bare hvis $G'$ har en lang sti fra $u$ til $u'$ med $|G.V| - 1$ kanter. Dermed er HAM-CYCLE $\\leq_P$ LONG-PATH.",
      props: ["Reduksjon fra HAM-CYCLE", "Retning: HAM-CYCLE først, LONG-PATH etterpå", "HAS-LONG-PATH er en svart boks i lysarkene"] },
    { n: "Søk vha. beslutning: FIND-PATH med k", l: "13", d: "Finn en sti med høyst $k$ kanter, ved å bruke en sti som er kortest (lysark 173).", pseudo: FIND_K_CODE,
      runtime: "Avhenger av hvordan den korteste stien finnes. Beslutningen gjøres i tillegg.",
      correctness: "Stien returneres hvis den er kort nok. Ellers returneres NIL, altså er svaret nei.",
      props: ["Søkeproblem som bygger på en beslutning", "Pensum: appendiks B.2 og lysark 173"] },
    { n: "Søk vha. beslutning: FIND-SHORTEST-PATH", l: "13", d: "Prøver $k = 0, 1, \\ldots, |V| - 1$ til det finnes en sti med høyst $k$ kanter (lysark 174).", pseudo: FIND_SP_CODE,
      runtime: "$|V|$ kall til beslutningsproblemet, og polynomisk mange av dem er nok.",
      correctness: "Den første $k$ der en sti finnes, er den korteste stiens lengde.",
      props: ["Bygger løsningen steg for steg", "Pensum: appendiks B.2 og lysark 174"] },
    { n: "Søk vha. beslutning: FIND-SHORTEST-WEIGHTED-PATH", l: "13", d: "Binærsøk i verdiområdet for å finne den korteste veien med vekter (lysark 176).", pseudo: FIND_SW_CODE,
      runtime: "$\\lg w(p)$ kall til beslutningsproblemet, der $w(p)$ er vekten på startstien.",
      correctness: "Intervallet $[lo, hi]$ inneholder den korteste vekten. Hvert kall halverer det.",
      props: ["Binærsøk over verdier", "Pensum: appendiks B.2 og lysark 176"] },
    { n: "Søk vha. beslutning: FIND-PATH rekursivt", l: "13", d: "Bygger stien én node om gangen: velg en nabo som fortsatt kan nå $t$, og løs resten rekursivt (lysark 178).", pseudo: FIND_REC_CODE,
      runtime: "Avhenger av beslutningsproblemet. Hver nabo til hvert steg sjekkes.",
      correctness: "Hvert valg sjekkes med beslutningsproblemet, så stien som bygges kan alltid fullføres.",
      props: ["Viser at søk og beslutning er like vanskelig for NPC", "Pensum: appendiks B.2 og lysark 178"] },
    { n: "CLIQUE (klikk)", l: "14", d: "Beslutningsproblemet: har grafen en klikk med minst k noder, der alle parene er kanter? Optimeringsproblemet MAX-CLIQUE finner den største klikken.",
      runtime: "Ingen kjent polynomisk algoritme. Å sjekke et gitt sertifikat tar $\\binom{k}{2}$ kantoppslag.",
      correctness: "3-CNF-SAT ≤ CLIQUE: én node per literal, ingen kant innen et ledd eller mellom motsatte literaler, og k = antall ledd. Se forelesning 14.",
      props: ["NP-komplett (N2)", "Sertifikat: k noder", "Brukes til å vise at VERTEX-COVER er NP-komplett"] },
    { n: "SUBSET-SUM", l: "14", d: "Avgjør om noen delmengde av tallene har en gitt sum.",
      runtime: "Ingen kjent polynomisk algoritme. Å sjekke en gitt delmengde tar polynomisk tid. Tabellløsningen tar $O(nt)$, som er pseudopolynomisk.",
      correctness: "3-CNF-SAT ≤ SUBSET-SUM: hver literal får et tall, og hvert ledd får slakk slik at sifferet i målet er 4. Se forelesning 14.",
      props: ["NP-komplett (N2)", "Sertifikat: delmengden", "Gir også NP-hardhet for det binære ryggsekkproblemet"] },
    { n: "VERTEX-COVER", l: "14", d: "Avgjør om det finnes et nodedekke med høyst k noder.",
      runtime: "Ingen kjent polynomisk algoritme. Å sjekke et gitt sett med k noder tar polynomisk tid.",
      correctness: "CLIQUE ≤ VERTEX-COVER: Ḡ har et nodedekke med |V| − k noder, hvis og bare hvis G har en k-klikk.",
      props: ["NP-komplett (N2)", "Sertifikat: k noder", "I komplementgrafen er en klikk i G en uavhengig mengde, og resten av nodene er et nodedekke"] },
    { n: "HAM-CYCLE", l: "14", d: "Avgjør om grafen har en sykel som besøker alle nodene.",
      runtime: "Ingen kjent polynomisk algoritme. Å sjekke en gitt rekkefølge tar polynomisk tid.",
      correctness: "VERTEX-COVER ≤ HAM-CYCLE med widgets, nabolister og selektorer (lysark 94–119). Forelesningen viser ideen. Den fulle konstruksjonen står i CLRS 34.5.3.",
      props: ["NP-komplett (N2)", "Sertifikat: rekkefølge av nodene", "Brukes til TSP og LONG-PATH"] },
    { n: "SAT", l: "14", d: "Avgjør om en logisk formel kan gjøres sann.", runtime: "Ingen kjent polynomisk algoritme. Å sjekke en gitt tilordning tar polynomisk tid.", correctness: "CIRCUIT-SAT ≤ SAT: ett ledd per port, og utgangen krever at kretsen gir 1. Se forelesning 14.", props: ["Sertifikat: tilordning av sannhetsverdier", "Direkte oversettelse fra krets kan bli eksponentielt stor"] },
    { n: "3-CNF-SAT", l: "14", d: "SAT der hvert ledd har nøyaktig tre literaler.", runtime: "Ingen kjent polynomisk algoritme. Sertifikatet er en tilordning, og den sjekkes i polynomisk tid.", correctness: "SAT ≤ 3-CNF-SAT: delformler får nye variabler, og ledd med færre enn tre literaler utvides med nye variabler.", props: ["Hvert ledd har tre literaler", "Utgangspunkt for reduksjonen til CLIQUE"] },
    { n: "TSP", l: "14", d: "Finnes en rundtur som besøker hver node én gang, med total vekt høyst k?", runtime: "Ingen kjent polynomisk algoritme. Å sjekke en gitt rundtur tar polynomisk tid.", correctness: "HAM-CYCLE ≤ TSP: kanter fra G får vekt 0, andre kanter vekt 1, og grensen er k = 0.", props: ["Komplett vektet graf", "Vekt 0 og 1, grense 0"] },
    { n: "Binært ryggsekkproblem", l: "14", d: "Finnes et valg av hele gjenstander med verdi minst k og vekt høyst W?", runtime: "NP-hardt. Tabellløsningen har tid Θ(nW), som ikke er polynomisk når W er stort.", correctness: "SUBSET-SUM ≤ ryggsekkproblemet med v = w = a, W = t og k = t. Viser NP-hardhet.", props: ["NP-hardt (pensum)", "Pseudopolynomisk tid"] },
    { n: "Lengste enkle vei", l: "14", d: "Finnes en enkel vei med minst k kanter?", runtime: "NP-hardt. Ingen kjent polynomisk algoritme.", correctness: "HAM-CYCLE ≤ lengste enkle vei: dupliser én node med samme naboer.", props: ["NP-hardt (pensum)", "Ulik korteste vei, som er polynomisk"] }
  ] }
];

// ---------- Algoritmebanken: nivå, hvorfor på eksamen, og søkeord for eksamensoppgaver ----------
// lvl: "detalj" = må kunne i detalj, "kjenne" = må kjenne til, "stotte" = støttestoff (ikke pensum for eksamen).
export const ALG_META = {
  "Insertion-Sort": { lvl: "detalj", kw: ["Insertion-Sort"], why: "Må kunne spore den steg for steg, forklare løkkeinvarianten (A7, A8), og kjøretiden i beste og verste tilfelle (Z6)." },
  "Merge-Sort": { lvl: "detalj", kw: ["Merge-Sort"], why: "Må kunne rekursjonstreet, MERGE og rekurrensen T(n) = 2T(n/2) + Θ(n), som gir Θ(n lg n) (C4, C6)." },
  "Quicksort": { lvl: "detalj", kw: ["Quicksort"], why: "Må kunne PARTITION, beste og verste tilfelle, og hvorfor den er rask i praksis (C5, Z6)." },
  "Randomized-Quicksort": { lvl: "detalj", kw: ["Randomized-Quicksort"], why: "Må kunne hvorfor en tilfeldig pivot gir forventet Θ(n lg n) for alle input (C5, Z6)." },
  "Heapsort": { lvl: "detalj", kw: ["Heapsort"], why: "Må kunne BUILD-MAX-HEAP, uttaket av største element og kjøretiden Θ(n lg n) (E2, Z6)." },
  "Counting-Sort": { lvl: "detalj", kw: ["Counting-Sort"], why: "Må kunne telle, bygge utdata baklengs, forklare stabiliteten og kjøretiden Θ(n + k) (D2, D3)." },
  "Radix-Sort": { lvl: "detalj", kw: ["Radix-Sort"], why: "Må kunne forklare hvorfor subrutinen må være stabil, og kjøretiden Θ(d(n + k)) (D4)." },
  "Bucket-Sort": { lvl: "detalj", kw: ["Bucket-Sort"], why: "Må kunne forventet lineær tid for uniform input og hvorfor verste tilfelle er Θ(n²) (D5)." },
  "Binærsøk (Bisect)": { lvl: "detalj", kw: ["Bisect"], why: "Må kunne Bisect og Bisect′ (C3), og kjøretiden Θ(lg n) fra rekurrensen T(n) = T(n/2) + Θ(1)." },
  "Randomized-Select og Select": { lvl: "detalj", kw: ["Randomized-Select", "Select"], why: "Må kunne Randomized-Select og forventet lineær tid (D6). Select skal du bare kjenne til: at den finner de k minste i O(n) (D7)." },
  "Iterative-Tree-Search": { lvl: "detalj", kw: ["Tree-Search", "Iterative-Tree-Search"], why: "Må kunne søke i et binært søketre, og forklare at kjøretiden er O(h) (E4, E5)." },
  "Tree-Minimum, Tree-Maximum og Tree-Successor": { lvl: "detalj", kw: ["Tree-Minimum", "Tree-Successor"], why: "Må kunne finne minste nøkkel og neste nøkkel i et binært søketre (E4)." },
  "Tree-Insert": { lvl: "detalj", kw: ["Tree-Insert"], why: "Må kunne sette inn i et binært søketre med kjøretid O(h) (E4)." },
  "Tree-Delete og Transplant": { lvl: "kjenne", kw: ["Tree-Delete", "TREE-DELETE", "Transplant", "TRANSPLANT"], why: "Pensum i kapittel 12 (binære søketrær). Lysarket i forelesning 5 sier at du bare skal kjenne til Tree-Delete og Transplant. Du må vite at sletting tar O(h), og hva de to prosedyrene gjør. Du trenger ikke kunne alle fire tilfellene utenat. Derfor finnes det ingen simulering her." },
  "Tabell og matrise: adressering": { lvl: "stotte", kw: [], why: "Støttestoff. Forklarer adressering i tabeller, som brukes i Heapsort og dynamisk programmering (B1)." },
  "Stakk: PUSH og POP": { lvl: "stotte", kw: ["PUSH", "POP"], why: "Støttestoff. Stakk er datastrukturen bak DFS uten rekursjon." },
  "Kø: ENQUEUE og DEQUEUE": { lvl: "stotte", kw: ["ENQUEUE", "DEQUEUE"], why: "Støttestoff. Kø er datastrukturen bak BFS." },
  "Lenket liste: LIST-PREPEND, LIST-SEARCH og LIST-DELETE": { lvl: "stotte", kw: [], why: "Støttestoff. Viser hvordan pekere brukes i en datastruktur (B2)." },
  "Hashtabell med kjeding: CHAINED-HASH-INSERT": { lvl: "stotte", kw: [], why: "Støttestoff. Gir forståelsen av hashing (B3), som ikke er en pensumalgoritme i seg selv." },
  "Perfekt hashing": { lvl: "stotte", kw: [], why: "Støttestoff. Du må vite at søk kan være O(1) i verste tilfelle for et fast sett nøkler (B4)." },
  "Tabelldobling: TABLE-INSERT": { lvl: "stotte", kw: [], why: "Støttestoff. Viser hvordan tabelldobling fungerer (B5)." },
  "Prioritetskø: Max-Heap-Insert og Max-Heap-Extract-Max": { lvl: "detalj", kw: ["Max-Heap-Insert", "Max-Heap-Extract-Max", "HEAP-EXTRACT-MAX"], why: "Må kunne hauger som prioritetskø, og at operasjonene tar O(lg n) (E1)." },
  "MAX-HEAPIFY": { lvl: "detalj", kw: ["MAX-HEAPIFY"], why: "Må kunne flytte en node nedover til heapegenskapen holder, og kjøretiden O(lg n) (E1, E2)." },
  "BUILD-MAX-HEAP": { lvl: "detalj", kw: ["BUILD-MAX-HEAP"], why: "Må kunne bygge en heap fra midten og bakover, og forklare hvorfor den er Θ(n) og ikke Θ(n lg n) (E2)." },
  "Disjunkte mengder: Make-Set, Find-Set og Union": { lvl: "detalj", kw: ["Make-Set", "Find-Set", "Union"], why: "Må kunne skog-implementasjonen med Find-Set og Union (I1). Den brukes i Kruskal." },
  "BFS (bredde-først-søk)": { lvl: "detalj", kw: ["BFS"], why: "Må kunne BFS, og bruke den til korteste vei uten vekter." },
  "DFS og DFS-Visit (dybde-først-søk)": { lvl: "detalj", kw: ["DFS"], why: "Må kunne d- og f-tider, kantklassifiseringen og parentesteoremet." },
  "Topological-Sort": { lvl: "detalj", kw: ["Topological-Sort", "topologisk"], why: "Må kunne topologisk sortering med DFS." },
  "Strongly-Connected-Components": { lvl: "detalj", kw: ["Strongly-Connected-Components", "sterkt sammenhengende"], why: "Må kunne finne sterkt sammenhengende komponenter." },
  "Generic-MST": { lvl: "detalj", kw: ["Generic-MST"], why: "Må forstå hvorfor en lett kant over et snitt er trygg (I3, I4). Det er grunnlaget for Kruskal og Prim." },
  "MST-Kruskal": { lvl: "detalj", kw: ["Kruskal"], why: "Må kunne Kruskal med disjunkte mengder og kjøretiden (I5)." },
  "MST-Prim": { lvl: "detalj", kw: ["Prim"], why: "Må kunne Prim med haug og kjøretiden med Fibonacci-haug (I6)." },
  "Dijkstra": { lvl: "detalj", kw: ["Dijkstra"], why: "Må kunne Dijkstra og kjøretiden (J11). Må også vite hvorfor den krever ikke-negative vekter." },
  "Bellman-Ford": { lvl: "detalj", kw: ["Bellman-Ford"], why: "Må kunne Bellman-Ford, finne en negativ sykel og kjøretiden Θ(VE) (J8)." },
  "DAG-Shortest-Paths": { lvl: "detalj", kw: ["DAG-Shortest-Paths"], why: "Må kunne korteste vei i en DAG med topologisk sortering (J9, J10)." },
  "RELAX": { lvl: "detalj", kw: ["RELAX", "Relax"], why: "Må kunne RELAX, fordi alle korteste-vei-algoritmene bruker den (J6)." },
  "PRINT-PATH (sti fra π)": { lvl: "detalj", kw: ["PRINT-PATH"], why: "Må kunne lese ut en sti fra forgjengertabellen π (J5, K1)." },
  "Floyd-Warshall": { lvl: "detalj", kw: ["Floyd-Warshall", "Floyd"], why: "Må kunne Floyd-Warshall med tabellene d og π, og kjøretiden Θ(n³) (K2)." },
  "PRINT-ALL-PAIRS-SHORTEST-PATH": { lvl: "detalj", kw: ["PRINT-ALL-PAIRS"], why: "Må kunne lese ut korteste sti mellom alle par fra forgjengermatrisen (K1)." },
  "Transitive-Closure": { lvl: "detalj", kw: ["Transitive-Closure", "transitiv lukning"], why: "Må kunne transitiv lukning, som har samme struktur som Floyd-Warshall (K3)." },
  "Ford-Fulkerson-Method og Ford-Fulkerson": { lvl: "detalj", kw: ["Ford-Fulkerson"], why: "Må kunne forøkende stier og Ford-Fulkerson-metoden (L5, L8)." },
  "Edmonds-Karp": { lvl: "detalj", kw: ["Edmonds-Karp"], why: "Må kunne Edmonds-Karp med BFS og kjøretiden O(VE²) (L9)." },
  "Restnett og forøkende sti": { lvl: "detalj", kw: ["restnett", "Restnett", "forøkende"], why: "Må kunne lage restnettet til en gitt flyt (L3, L5)." },
  "Minimalt snitt (maks-flyt/min-snitt)": { lvl: "detalj", kw: ["snitt", "min-snitt"], why: "Må kunne snitt, snittkapasitet og maks-flyt/min-snitt-teoremet (L6, L7, L10)." },
  "Bipartitt matching med maks-flyt": { lvl: "detalj", kw: ["Bipartitt", "bipartitt"], why: "Må kunne lage flytnettet for bipartitt matching og bruke heltallsteoremet (L11, L12)." },
  "Stavkapping (Rod-Cutting)": { lvl: "detalj", kw: ["Rod-Cutting", "Stavkapping", "stavkapping"], why: "Må kunne DP-tabellen, bottom-up og rekonstruksjon av løsningen (F2–F5, F8)." },
  "LCS-Length (lengste felles delsekvens)": { lvl: "detalj", kw: ["LCS"], why: "Må kunne LCS-tabellen og rekonstruksjonen (F8, F5)." },
  "0-1 ryggsekk (Knapsack)": { lvl: "detalj", kw: ["0-1", "Binær ryggsekk", "binær ryggsekk", "Knapsack"], why: "Må kunne tabellen for 0-1 ryggsekk, og forklare hvorfor den ikke er polynomisk i W (F9, M2)." },
  "Stavkapping, rekursiv (CUT-ROD)": { lvl: "detalj", kw: ["CUT-ROD", "rekursiv stavkapping"], why: "Må kunne rekursjonstreet, og se hvorfor samme delproblem regnes ut flere ganger (F7)." },
  "Stavkapping med memoisering (FUNC′)": { lvl: "detalj", kw: ["memoisering", "FUNC′", "cache"], why: "Må kunne memoisering, og når et kall slås opp i stedet for å regnes ut (F3)." },
  "Hent ut oppdelingen (PRINT-CUT-ROD-SOLUTION)": { lvl: "detalj", kw: ["PRINT-CUT-ROD", "s[j]"], why: "Må kunne hente ut de optimale bitene fra s (F5)." },
  "PRINT-LCS": { lvl: "detalj", kw: ["PRINT-LCS"], why: "Må kunne følge pilene fra nederst til høyre og skrive ut tegnene (F5, F8)." },
  "Aktivitetsutvelgelse": { lvl: "detalj", kw: ["Aktivitetsutvelgelse", "aktivitetsutvelgelse"], why: "Må kunne det grådige valget (tidligste sluttid) og hvorfor det er riktig (G1–G3)." },
  "Fraksjonell ryggsekk (kontinuerlig)": { lvl: "detalj", kw: ["Fraksjonell", "fraksjonell", "Kontinuerlig ryggsekk", "kontinuerlig ryggsekk"], why: "Må kunne det grådige valget etter verdi per kilo (G2, G3)." },
  "Huffman-koding": { lvl: "detalj", kw: ["Huffman"], why: "Må kunne lage en Huffman-kode med prioritetskø, og kjøretiden Θ(n lg n) (G4)." },
  "Reduksjoner (Karp, Cook og Levin)": { lvl: "stotte", kw: [], why: "Støttestoff. Reduksjoner brukes i NP-bevisene (B7, M6). Du må forstå hva en reduksjon er, og forholdet mellom Turing, Cook, Karp og Levin." },
  "CIRCUIT-SAT": { lvl: "kjenne", kw: ["CIRCUIT-SAT"], why: "Må kjenne til at CIRCUIT-SAT er NP-komplett (M12). Du trenger ikke beviset i detalj." },
  "CLIQUE (klikk)": { lvl: "kjenne", kw: ["CLIQUE"], why: "Må kjenne problemet og at det er NP-komplett (N2). Beviset trenger du ikke i detalj." },
  "SUBSET-SUM": { lvl: "kjenne", kw: ["SUBSET-SUM"], why: "Må kjenne problemet og at det er NP-komplett (N2). Beviset trenger du ikke i detalj." },
  "VERTEX-COVER": { lvl: "kjenne", kw: ["VERTEX-COVER"], why: "Må kjenne problemet og at det er NP-komplett (N2). Beviset trenger du ikke i detalj." },
  "HAM-CYCLE": { lvl: "kjenne", kw: ["HAM-CYCLE"], why: "Må kjenne problemet og at det er NP-komplett (N2). Beviset trenger du ikke i detalj." },
  "SAT": { lvl: "kjenne", kw: ["SAT"], why: "Må kjenne problemet og at det er NP-komplett (N2). Beviset trenger du ikke i detalj." },
  "3-CNF-SAT": { lvl: "kjenne", kw: ["3-CNF-SAT"], why: "Må kjenne problemet og at det er NP-komplett (N2). Beviset trenger du ikke i detalj." },
  "TSP": { lvl: "kjenne", kw: ["TSP"], why: "Må kjenne problemet og at det er NP-komplett (N2). Beviset trenger du ikke i detalj." },
  "Binært ryggsekkproblem": { lvl: "kjenne", kw: ["Binært ryggsekkproblem"], why: "Må forstå at det er NP-hardt (N4), og hvorfor tabellløsningen ikke er polynomisk." },
  "Lengste enkle vei": { lvl: "kjenne", kw: ["Lengste enkle vei", "lengste enkle vei"], why: "Må forstå at det er NP-hardt (N5). Kortest vei er derimot polynomisk." }
};
export function metaOf(it) { return ALG_META[it.n] || { lvl: "detalj", kw: [it.n], why: "" }; }
export function LvlBadge({ lvl }) {
  const m = LVL[lvl];
  if (!m) return null;
  return <span style={{ display: "inline-block", padding: "2px 10px", borderRadius: 999, background: m.bg, color: m.fg, fontWeight: 700, fontSize: 13 }}>{m.t}</span>;
}
// Eksamenskort som handler om algoritmen: søker etter ordet som hele ord i tittel, tekst og kode.
export function examMatches(c, kws) {
  if (!kws || kws.length === 0) return false;
  const txt = [c.title || ""].concat([].concat(c.text || []), [].concat(c.code || [])).join(" \n ");
  return kws.some(k => {
    const e = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp("(^|[^A-Za-z0-9-])" + e + "($|[^A-Za-z0-9-])").test(txt);
  });
}
// Original pseudokode med linjenummer. Linjer som bare er overskrifter, får ingen nummer.
export function AlgPseudo({ it }) {
  const p = pseudoOf(it);
  if (!p || !p.length) return null;
  let n = 0;
  return (
    <>
      <h2>Pseudokode</h2>
      <div style={{ background: "var(--card)", border: "1px solid var(--line)", borderRadius: 10, padding: "8px 10px", fontFamily: "ui-monospace, monospace", fontSize: 13, lineHeight: 1.55, overflowX: "auto" }}>
        {p.map((l, k) => {
          if (l.hdr) return <div key={k} style={{ fontWeight: 700, marginTop: k ? 6 : 0 }}>{colorPseudo(l.t)}</div>;
          n += 1;
          return (
            <div key={k} style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", display: "flex" }}>
              <span style={{ color: "var(--muted)", width: 28, flex: "0 0 28px", textAlign: "right", marginRight: 10 }}>{l.ln || n}</span>
              <span>{it.pal ? colorWin(l.t, it.pal) : colorPseudo(l.t)}</span>
            </div>
          );
        })}
      </div>
      <p className="small muted">Original pseudokode fra CLRS eller pensumheftet. Linjenumrene er de samme som i læreboka.</p>
    </>
  );
}

export const ALG_ALL = ALG_BANK.flatMap(c => c.items.map(it => Object.assign({ cat: c.cat, slug: algSlug(it.n) }, it)));

export function AlgBank() {
  const [only, setOnly] = React.useState("alle");
  const shown = it => only === "alle" || simOf(it);
  const pensumCats = ALG_BANK.map(c => ({ cat: c.cat, items: c.items.filter(i => metaOf(i).lvl !== "stotte" && shown(i)) })).filter(c => c.items.length > 0);
  const support = ALG_ALL.filter(i => metaOf(i).lvl === "stotte" && shown(i));
  const pensumTotal = ALG_ALL.filter(i => metaOf(i).lvl !== "stotte").length;
  const thumbStyle = { height: 190, overflow: "hidden", fontFamily: "ui-monospace, monospace", fontSize: 12, lineHeight: 1.4, padding: "10px 12px", background: "var(--card)", borderBottom: "1px solid var(--line)" };
  const gridStyle = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 14 };
  const card = (it, q) => (
    <a key={q} href={FL_BASE + "/alg/" + algSlug(it.n)} style={{ display: "block", border: "1px solid var(--line)", borderRadius: 12, background: "var(--card)", overflow: "hidden", textDecoration: "none", color: "inherit" }}>
      {pseudoOf(it) ? <div style={thumbStyle}>{pseudoOf(it).slice(0, 9).map((l, k) => <div key={k} style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{it.pal ? colorWin(l.t, it.pal) : colorPseudo(l.t)}</div>)}</div> : <div style={{ ...thumbStyle, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--muted)", fontWeight: 700, fontSize: 14 }}>{it.n.split(" ")[0]}</div>}
      <div style={{ padding: "10px 12px" }}>
        <div style={{ fontWeight: 700, color: "var(--purple)" }}>{it.n}</div>
        <div className="small muted" style={{ marginTop: 2 }}>Forelesning {it.l}</div>
        <div style={{ marginTop: 6 }}><LvlBadge lvl={metaOf(it).lvl} /></div>
      </div>
    </a>
  );
  return (
    <div>
      <h1>Algoritmebanken</h1>
      <p className="lead">Pensumalgoritmene i pensumheftet 2026. Klikk på en algoritme for å åpne siden for den.</p>
      <p className="small muted" style={{ margin: "0 0 12px" }}><b>Må kunne i detalj:</b> du må spore den steg for steg, forklare hvorfor den er riktig og kjenne kjøretiden. <b>Må kjenne til:</b> du må vite hva problemet er og at det finnes, men ikke beviset i detalj.</p>
      <div className="row" style={{ margin: "8px 0 12px" }}>
        <span className="muted small">{pensumTotal} pensumalgoritmer</span>
        <select value={only} onChange={e => setOnly(e.target.value)} aria-label="Vis" style={{ marginLeft: "auto" }}>
          <option value="alle">Alle</option>
          <option value="sim">Med simulering</option>
        </select>
      </div>
      {pensumCats.map((c, k) => (
        <section key={k} className="card" style={{ borderLeft: "6px solid var(--purple)" }}>
          <h3 style={{ marginTop: 0 }}>{c.cat}</h3>
          <div style={gridStyle}>{c.items.map(card)}</div>
        </section>
      ))}
      {support.length > 0 && (
        <section className="card" style={{ borderLeft: "6px solid var(--muted)" }}>
          <h3 style={{ marginTop: 0 }}>Støttestoff: ikke pensum for eksamen</h3>
          <p className="small muted">Disse står ikke på lista over algoritmer du må lære til eksamen. De forklarer datastrukturene som pensumalgoritmene bruker (forelesning 2a og 2b).</p>
          <div style={gridStyle}>{support.map(card)}</div>
        </section>
      )}
    </div>
  );
}

// Egen side for én algoritme. Innhold og komponenter er de samme som i forelesningene.
export function AlgPage({ slug }) {
  const it = ALG_ALL.find(x => x.slug === slug);
  React.useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  if (!it) {
    return (
      <div>
        <p>Fant ikke algoritmen.</p>
        <a className="navbtn" href={FL_BASE + "/alg"}>◀ Algoritmebanken</a>
      </div>
    );
  }
  const meta = metaOf(it);
  const Sim = simOf(it);
  const cards = (getExamCards() || []).filter(c => examMatches(c, meta.kw));
  return (
    <div>
      <p className="muted small" style={{ margin: "8px 0 0" }}>Forelesning {it.l}{it.l === "2a" ? " (støttestoff)" : ""}</p>
      <h1>{it.n}</h1>
      <p style={{ margin: "6px 0 10px" }}><LvlBadge lvl={meta.lvl} /></p>
      <h2>Hva den gjør</h2>
      <p>{rt(it.d)}</p>
      {meta.why && (<><h2>Hvorfor den er på eksamen</h2><p>{rt(meta.why)}</p></>)}
      {Sim && (<><h2>Simulering</h2><SimBare.Provider value={true}><Sim /></SimBare.Provider></>)}
      {!Sim && <AlgPseudo it={it} />}
      {it.pre && (<><h2>Forutsetninger</h2><ul className="plain">{it.pre.map((p, k) => <li key={k}>{rt(p)}</li>)}</ul></>)}
      {(KT[it.n] || it.runtime) && (
        <>
          <h2>Kjøretid</h2>
          <table className="tab">
            <thead><tr><th>Tilfelle</th><th>Kjøretid</th><th>Hvorfor</th></tr></thead>
            <tbody>
              {(KT[it.n] || [["Kjøretid", it.runtime, "", "blue"]]).map((r, k) => (
                <tr key={k}>
                  <td className={"c-" + r[3]}><b>{r[0]}</b></td>
                  <td className={"c-" + r[3]}><b>{rt(r[1])}</b></td>
                  <td>{rt(r[2] || "")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
      {it.correctness && (<><h2>Hvorfor den er riktig</h2><p>{rt(it.correctness)}</p></>)}
      {it.props && (<><h2>Egenskaper og begrensninger</h2><ul className="plain">{it.props.map((p, k) => <li key={k}>{rt(p)}</li>)}</ul></>)}
      {cards.length > 0 && (
        <section aria-label="Eksamensoppgaver">
          <h2>Eksamensoppgaver</h2>
          <p className="muted small">Velg et svar først. Løsningen vises etterpå.</p>
          {cards.map(c => <ExamCard key={c.id} card={c} />)}
        </section>
      )}
      {cards.length === 0 && it.l !== "2a" && it.l !== "2b" && (
        <p className="small muted">Ingen eksamensoppgave er knyttet direkte til denne algoritmen ennå. Oppgaver til temaet ligger i forelesning {it.l}.</p>
      )}
      {!Sim && !it.runtime && !KT[it.n] && (
        <div className="card muted">Simulering og kjøretid legges inn når forelesning {it.l} er ferdig.</div>
      )}
    </div>
  );
}

