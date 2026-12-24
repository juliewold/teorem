// Se docs/fag/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import { isOrdinaryExamCard } from "../../../../services/exams/examBank/examBankModel";
import { LVL } from "./levels";
import { kjoretidRader } from "./kjoretid";
import { factsOf } from "./fakta";
import { Forhandsvisning, harForhandsvisning } from "./forhandsvisning";
import * as React from "react";
import { ChevronDown } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { BS_CODE, MS_CODE, QS_CODE, RQ_CODE } from "../shared/felles-simuleringer-clrs";
import { SimBisect, SimMerge } from "../forelesning-03/lec3-sim";
import { DY_CODE_V, HA_CODE_V, LI_CODE_V, LI_INS_CODE_V, QU_CODE_V, SimDynV, SimHashV, SimListInsV, SimListV, SimQueueV, SimStackV, ST_CODE_V } from "../forelesning-02a/lec2a-sim";
import { INSERTION_SORT_CODE } from "../../bibliotek/algoritmer/insertion-sort/pseudokode";
import { InsertionSortSimulation } from "../../bibliotek/algoritmer/insertion-sort/Simulering";
import { QsRandSim, QsTreeSim } from "../forelesning-03/lec3-splitt-og-hersk";
import { BUILD_CODE, HEAPIFY_CODE, HEAPSORT_CODE, PQ_CODE, SimBSTInsert, SimBSTSearch, SimBuildHeap, SimHeapsort, SimMaxHeapify, SimPriorityQueue, TI_CODE, TS_CODE } from "../forelesning-05/lec5-simuleringer";
import { SELECT_LINES } from "../forelesning-04/lec4";
import { BK_CODE, CS_CODE, RS_CODE, RX_CODE, SimBucket, SimCounting, SimRadix, SimRandSelect } from "../forelesning-04/lec4-simuleringer";
import { FirstChildNextSibling } from "../forelesning-05/lec5-trebegreper";
import { SimInorder, SimTreeSucc } from "../forelesning-05/lec5-gjennomgang-sim";
import { CC_CODE, SimConnComp } from "../forelesning-09/lec9-conncomp-sim";
import { GEN_CODE, DS_CODE, KR_CODE, PR_CODE, SimCutLight, SimForestDS, SimKruskal, SimPrim } from "../forelesning-09/lec9-sim";
import { BFS_CODE, DFS_CODE, H9_CODE, PRINT_BFS_LINES, SimPrintPath, SCC_CODE, SimBFS, SimDFS, SimH9, SimSCC, SimTopo, TOPO_CODE } from "../forelesning-08/lec8-slide-sim";
import { GrafNabo } from "../forelesning-08/lec8-figurer";
import { VCODE8 } from "../forelesning-08/lec8-farger";
import { colorCode } from "../../../../components/lesson/PseudocodeWindow/colorCode";
import { INIT_CODE, BF_CODE, DAG_CODE, PATH_CODE, SimBellmanFord, SimDag, SimPathRebuild } from "../forelesning-10/lec10-sim";
import { DIJKSTRA_CODE } from "../../bibliotek/algoritmer/dijkstra/pseudokode";
import { DijkstraSimulation } from "../../bibliotek/algoritmer/dijkstra/Simulering";
import { RELAX_CODE, SimRelax } from "../forelesning-10/lec10-relax-sim";
import { FW_CODE, PRINT_CODE, SimFloyd, SimFwPath, SimTransClosure, TCP_CODE } from "../forelesning-11/lec11-sim";
import { FF_CODE, SimBipMatch, SimEdmondsKarp, SimFF, SimMinCut, SimResidual } from "../forelesning-12/lec12-sim";
import { BU_CODE, MEMO_CODE as ROD_MEMO_CODE, PRINT_CODE as ROD_PRINT_CODE, REC_CODE as ROD_RC_CODE, SimRodBottomUp, SimRodMemo, SimRodPrint, SimRodRecursion } from "../forelesning-06/lec6-rod";
import { LCS_CODE, LCS_PRINT_CODE, SimLCSLength, SimPrintLCS } from "../forelesning-06/lec6-lcs";
import { KN_CODE, KN_RECURSIVE_LINES, KN_TRACE_CODE, SimKnapsackFill, SimKnapsackTrace } from "../forelesning-06/lec6-ryggsekk";
import { REC_ACT_CODE } from "../forelesning-07/lec7";
import { ACT_CODE, HUFF_CODE, SimActivitySelector, SimHuffman } from "../forelesning-07/lec7-slide-sim";
import { SimReduction } from "../forelesning-02b/lec2b-reduksjon-sim";
import { SimFraksjonell } from "../forelesning-07/lec7-simuleringer";
import { SimDecode } from "../forelesning-07/lec7-decode";
import { N13_FIND_PATH_K, N13_FIND_PATH_REC, N13_FIND_SHORTEST, N13_FIND_WEIGHTED, N13_HAS_SHORT, N13_VERIFY_LONG, N13_VERIFY_SHORT } from "../forelesning-13/lec13";
import { colorPseudo, rt } from "../shared/felles-komponenter";
import { ExamCard } from "../../exams/felles-eksamen";
import { FL_BASE } from "../routes";
import { getExamCards } from "../registry";

// ---------- Algoritmebanken: alle algoritmene i pensumheftet 2026, kategorisert ----------
// Hver algoritme har en egen side (#/alg/<navn>). Algoritmer som er ferdig undervist har simulering,
// pseudokode, kjøretid og korrekthet. De andre viser beskrivelse og når de kommer.
// Gale–Shapley står ikke i pensumheftet 2026.

export function algSlug(name) {
  return name.toLowerCase().replace(/ø/g, "o").replace(/å/g, "a").replace(/æ/g, "ae").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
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
export const GENMST_CODE = [{ hdr: true, t: "Generic-MST(G, w)" }, ...GEN_CODE];
// Pseudokode fra forelesningene (lysark, som i PseudoBlock). Tittelen er en overskrift uten linjenummer, slik som i AlgPseudo.
const slideCode = (head, lines) => [{ hdr: true, n: 0, t: head, m: "" }, ...lines.map((t, i) => ({ n: i + 1, t, m: "" }))];
// Decode-PFC fra forelesning 7 (lysark 149–157). Samme linjer som PseudoBlock i temaet.
const DECODE_PFC_LINES = ["x = T.root", "for i = 1 to n", "  if C[i] == 0", "    x = x.left", "  else x = x.right", "  if x is a leaf", "    print x.key", "    x = T.root"];
// Flere prosedyrer i samme blokk, med linjenummer per prosedyre (som i læreboka).
const multiCode = (blocks) => blocks.flatMap(([head, lines]) => [{ hdr: true, n: 0, t: head, m: "" }, ...lines.map((t, i) => ({ n: i + 1, ln: i + 1, t, m: "" }))]);
const DIRECT_CODE = multiCode([["DIRECT-ADDRESS-SEARCH(T, k)", ["return T[k]"]], ["DIRECT-ADDRESS-INSERT(T, x)", ["T[x.key] = x"]], ["DIRECT-ADDRESS-DELETE(T, x)", ["T[x.key] = NIL"]]]);
const MULTIPOP_CODE = multiCode([["MULTIPOP(S, k)", ["while not STACK-EMPTY(S) and k > 0", "  POP(S)", "  k = k − 1"]]]);
const INORDER_CODE = multiCode([["INORDER-TREE-WALK(x)", ["if x ≠ NIL", "  INORDER-TREE-WALK(x.left)", "  print x.key", "  INORDER-TREE-WALK(x.right)"]]]);

// Noen kodekonstanter ligger i filer som lastes etter denne. Derfor slås de opp først når siden vises.
export function simOf(it) { return it.sim || (it.simRef ? it.simRef() : null); }
export function pseudoOf(it) { const p = it.pseudo; return typeof p === "function" ? p() : p; }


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
    { n: "Insertion-Sort", l: "1", sim: InsertionSortSimulation, pseudo: INSERTION_SORT_CODE, },
    { n: "Merge-Sort", l: "3", d: "Deler tabellen i to, sorterer hver halvdel og flettes sammen.", sim: SimMerge, pseudo: MS_CODE, },
    { n: "Quicksort", l: "3", d: "Sorterer en tabell ved å dele den rundt en pivot, og sortere de to delene hver for seg.", sim: QsTreeSim, pseudo: QS_CODE, },
    { n: "Randomized-Quicksort", l: "3", d: "Samme som Quicksort, men pivoten velges tilfeldig.", sim: QsRandSim, pseudo: RQ_CODE, },
    { n: "Heapsort", l: "5", d: "Bygger en maks-haug og henter ut største element gang på gang.", sim: SimHeapsort, pseudo: HEAPSORT_CODE, },
    { n: "Counting-Sort", l: "4", d: "Teller forekomster av hver verdi i et lite verdiområde 0 til k.", sim: SimCounting, pseudo: CS_CODE, },
    { n: "Radix-Sort", l: "4", d: "Sorterer siffer for siffer med en stabil sortering.", sim: SimRadix, pseudo: RX_CODE, },
    { n: "Bucket-Sort", l: "4", d: "Fordeler tall i bøtter over intervallet [0, 1) og sorterer hver bøtte.", sim: SimBucket, pseudo: BK_CODE, }
  ] },
  { cat: "Søk, seleksjon og binære søketrær", items: [
    { n: "Binærsøk (Bisect)", l: "3", d: "Halverer søkeområdet i en sortert tabell til tallet er funnet.", sim: SimBisect, pseudo: BS_CODE, },
    { n: "Randomized-Select", l: "4", d: "Finner det k-te minste elementet ved å dele tabellen rundt en tilfeldig pivot.", sim: SimRandSelect, pseudo: RS_CODE, },
    { n: "Select", l: "4", d: "Finner det k-te minste elementet i lineær tid i verste tilfelle.", pseudo: slideCode("Select(A, p, r, i)", SELECT_LINES), },
    { n: "Tree-Search (iterativ og rekursiv)", l: "5", d: "Søker etter en nøkkel i et binært søketre ved å gå til venstre eller høyre. Den iterative versjonen bruker en løkke, og den rekursive kaller seg selv på deltreet.", sim: SimBSTSearch, pseudo: TS_CODE, },
    { n: "Tree-Minimum, Tree-Maximum, Tree-Successor og Tree-Predecessor", l: "5", sim: SimTreeSucc, d: "Finner minste og største nøkkel, og nøkkelen som kommer rett etter (Successor) eller rett før (Predecessor) i et binært søketre.", pseudo: TREE_MIN_CODE, },
    { n: "INORDER-TREE-WALK", l: "5", d: "Skriver ut nøklene i et binært søketre i sortert rekkefølge.", sim: SimInorder, pseudo: INORDER_CODE, },
    { n: "Tree-Insert", l: "5", d: "Setter inn nøkler i et binært søketre og bevarer søketre-egenskapen.", sim: SimBSTInsert, pseudo: TI_CODE, },
    { n: "Tree-Delete og Transplant", l: "5", d: "Fjerner en node fra et binært søketre. Søketre-egenskapen bevares ved at noden erstattes av et barn, eller av etterfølgeren når den har to barn.", pseudo: TD_CODE, }
  ] },
  { cat: "Datastrukturer", items: [
    { n: "Tabell og matrise: adressering", l: "2a", d: "Tabeller ligger i sammenhengende minne, så et element finnes ved å regne ut adressen: adresse(A[i]) = a + b·(i − s), der a er startadressen, b er størrelsen per element og s er startindeksen. Oppslag er O(1)." },
    { n: "Direkte adressering", l: "2a", d: "Nøkkelen er indeksen i tabellen, så søk, innsetting og sletting er ett oppslag.", pseudo: DIRECT_CODE, },
    { n: "Stakk: PUSH og POP", l: "2a", d: "Legger inn og tar ut elementer øverst i en stakk (LIFO).", sim: SimStackV, pseudo: ST_CODE_V, },
    { n: "Kø: ENQUEUE og DEQUEUE", l: "2a", d: "Legger inn bakerst og tar ut først (FIFO), i en sirkulær tabell.", sim: SimQueueV, pseudo: QU_CODE_V, },
    { n: "Lenket liste: LIST-PREPEND og LIST-INSERT", l: "2a", d: "Innsetting først, eller etter en node vi allerede har en peker til. Pekerne endres i en bestemt rekkefølge.", sim: SimListInsV, pseudo: LI_INS_CODE_V, },
    { n: "Lenket liste: LIST-SEARCH og LIST-DELETE", l: "2a", d: "Søk etter nøkkelen, og sletting av noden vi har en peker til.", sim: SimListV, pseudo: LI_CODE_V, },
    { n: "Hashtabell med kjeding: CHAINED-HASH-INSERT", l: "2a", d: "Hashfunksjon velger bøtte, og kollisjoner legges i en kjede i bøtta.", sim: SimHashV, pseudo: HA_CODE_V, },
    { n: "Perfekt hashing", l: "2a", d: "To nivåer med hashing for et fast sett med nøkler, slik at søk alltid tar O(1) i verste tilfelle." },
    { n: "Tabelldobling: TABLE-INSERT", l: "2a", d: "Dobler tabellen når den er full. Gir amortisert O(1) per innsetting.", sim: SimDynV, pseudo: DY_CODE_V, },
    { n: "MULTIPOP (aggregert analyse)", l: "2a", d: "Fjerner de $k$ øverste elementene fra en stakk, eller alle hvis det er færre.", pseudo: MULTIPOP_CODE, },
    { n: "Rotfestede trær", l: "5", d: "Representerer foreldre, barn og søsken med pekere.", figur: FirstChildNextSibling },
    { n: "Prioritetskø: Max-Heap-Insert og Max-Heap-Extract-Max", l: "5", d: "Setter inn og henter ut det største elementet i en maks-haug. Min-haug (Build-Min-Heap, Min-Heap-Extract-Min) gjør det samme med omvendt ulikhet.", sim: SimPriorityQueue, pseudo: PQ_CODE, },
    { n: "MAX-HEAPIFY", l: "5", d: "Flytter en node nedover i heapen til heapegenskapen holder igjen.", sim: SimMaxHeapify, pseudo: HEAPIFY_CODE, },
    { n: "BUILD-MAX-HEAP", l: "5", d: "Gjør en vilkårlig tabell om til en maks-heap ved å kalle MAX-HEAPIFY fra midten og bakover.", sim: SimBuildHeap, pseudo: BUILD_CODE, },
    { n: "Disjunkte mengder: Make-Set, Find-Set og Union", l: "9", d: "Holder styr på disjunkte mengder. Brukes i Kruskal.", pseudo: () => DS_CODE, simRef: () => SimForestDS, },
    { n: "Connected-Components og Same-Component", l: "9", sim: SimConnComp, d: "Finner komponentene i en graf: starter med én mengde per node, og slår sammen mengder når en kant forbinder ulike representanter. Same-Component sjekker etterpå om to noder er i samme komponent.", pseudo: CC_CODE, },
  ] },
  { cat: "Traversering i grafer", items: [
    { n: "Grafrepresentasjoner", l: "8", d: "Samme graf lagret som nabolister og nabomatrise.", figur: GrafNabo },
    { n: "BFS (bredde-først-søk)", pal: VCODE8, l: "8", d: "Besøker noder lag for lag fra startnoden. Finner korteste vei uten vekter.", pseudo: () => BFS_CODE, simRef: () => SimBFS, },
    { n: "Print-Path (BFS)", l: "8", d: "Skriver en korteste sti i antall kanter fra BFS-treet.", pseudo: slideCode("Print-Path(G, s, v)", PRINT_BFS_LINES), simRef: () => SimPrintPath },
    { n: "DFS og DFS-Visit (dybde-først-søk)", pal: VCODE8, l: "8", d: "Går så dypt som mulig før den går tilbake. Gir tidsstempler og kantklassifisering.", pseudo: () => DFS_CODE, simRef: () => SimDFS, },
    { n: "Generell graftraversering (prioritetskø)", l: "8", d: "Besøker alle noder som kan nås fra start. Uttaksregelen bestemmer besøksrekkefølgen.", pseudo: H9_CODE, sim: SimH9, },
    { n: "Topological-Sort", pal: VCODE8, l: "8", d: "Ordner noder i en rettet asyklisk graf slik at alle kanter peker fremover.", pseudo: TOPO_CODE, simRef: () => SimTopo, },
    { n: "Strongly-Connected-Components", pal: VCODE8, l: "8", d: "Finner grupper av noder der alle kan nå hverandre i rettet graf.", pseudo: SCC_CODE, simRef: () => SimSCC, }
  ] },
  { cat: "Minimale spenntrær", items: [
    { n: "Generic-MST", l: "9", d: "Den generelle metoden som Kruskal og Prim bygger på. Legger til trygge kanter.", pseudo: GENMST_CODE, simRef: () => SimCutLight, },
    { n: "MST-Kruskal", l: "9", d: "Legger til den letteste kanten som ikke lager en sykel.", pseudo: () => KR_CODE, simRef: () => SimKruskal, },
    { n: "MST-Prim", l: "9", d: "Vokser ett tre fra en startnode ved å legge til den letteste kanten ut av treet.", pseudo: () => PR_CODE, simRef: () => SimPrim, }
  ] },
  { cat: "Korteste vei fra én node", items: [
    { n: "Dijkstra", l: "10", sim: DijkstraSimulation, pseudo: DIJKSTRA_CODE },
    { n: "Bellman-Ford", l: "10", d: "Korteste vei fra én node, også med negative kantvekter. Går gjennom alle kantene |V| − 1 ganger, og sjekker en ekstra runde for negative sykler.", pseudo: () => BF_CODE, simRef: () => SimBellmanFord, },
    { n: "DAG-Shortest-Paths", l: "10", d: "Korteste vei i en rettet asyklisk graf, ved å gå gjennom noder i topologisk rekkefølge. Hver kant behandles bare én gang.", pseudo: () => DAG_CODE, simRef: () => SimDag, },
    { n: "Initialize-Single-Source", l: "10", d: "Setter startverdiene for avstander og forgjengere.", pseudo: () => INIT_CODE },
    { n: "RELAX", l: "10", d: "Sjekker én kant u → v, og oppdaterer d[v] og π[v] hvis det finnes en kortere vei. Alle algoritmene bruker den.", pseudo: () => RELAX_CODE, simRef: () => SimRelax, },
    { n: "PRINT-PATH (sti fra π)", l: "10", d: "Skriver ut korteste vei fra s til v ved å følge forgjengerne π bakover, og snu rekkefølgen.", pseudo: () => PATH_CODE, simRef: () => SimPathRebuild, }
  ] },
  { cat: "Korteste vei mellom alle par", items: [
    { n: "Floyd-Warshall", l: "11", d: "Korteste vei mellom alle par med dynamisk programmering over mellomnoder. Tallet $d^{(k)}_{ij}$ er lengden på korteste vei fra $i$ til $j$ der bare nodene $1$ til $k$ kan være mellomnoder.", pseudo: () => FW_CODE, simRef: () => SimFloyd },
    { n: "PRINT-ALL-PAIRS-SHORTEST-PATH", l: "11", d: "Skriver ut korteste vei mellom to noder ved å følge forgjengermatrisen π bakover fra j til i.", pseudo: () => PRINT_CODE, simRef: () => SimFwPath },
    { n: "Transitive-Closure", l: "11", d: "Finner om det finnes en vei mellom hvert par med noder: 1 eller 0 i matrisen, ikke lengden.", pseudo: () => TCP_CODE, simRef: () => SimTransClosure }
  ] },
  { cat: "Maksimal flyt", items: [
    { n: "Ford-Fulkerson-Method og Ford-Fulkerson", l: "12", d: "Finner maksimal flyt ved å øke flyten langs forøkende stier i restnettet. Stiene kan velges fritt.", pseudo: () => FF_CODE, simRef: () => SimFF },
    { n: "Edmonds-Karp", l: "12", d: "Ford-Fulkerson der forøkende stier velges med BFS, altså færrest kanter. Pseudokoden er den samme som Ford-Fulkerson. Forskjellen er at stien velges med BFS.", simRef: () => SimEdmondsKarp },
    { n: "Restnett og forøkende sti", l: "12", d: "Flytnett og restnett side om side. Bakoverkanter opphever flyt.", simRef: () => SimResidual },
    { n: "Minimalt snitt (maks-flyt/min-snitt)", l: "12", d: "Snittet med minst kapasitet. Nodene som kan nås fra s i restnettet, gir snittet.", simRef: () => SimMinCut },
    { n: "Bipartitt matching med maks-flyt", l: "12", d: "Gjør en bipartitt graf om til et flytnett med kapasitet 1. Antall par er maks-flyten.", simRef: () => SimBipMatch }
  ] },
  { cat: "Dynamisk programmering", items: [
    { n: "Stavkapping, rekursiv (CUT-ROD)", l: "6", d: "Prøver alle første biter og kaller seg selv på resten. Samme delproblem regnes ut flere ganger.", sim: () => <SimRodRecursion fixed />, pseudo: ROD_RC_CODE, },
    { n: "Stavkapping med memoisering (CUT-ROD′)", l: "6", d: "Samme rekursjon som Stavkapping, men svaret for hver lengde lagres. Et kall som er i cachen, slås opp.", sim: () => <SimRodMemo fixed />, pseudo: ROD_MEMO_CODE, },
    { n: "Stavkapping (Rod-Cutting)", l: "6", d: "Deler en stav i biter for å få størst verdi. Tabellen fylles fra venstre.", sim: SimRodBottomUp, pseudo: BU_CODE, },
    { n: "Hent ut oppdelingen (PRINT-CUT-ROD-SOLUTION)", l: "6", d: "Følger s fra n til 0, og finner den første biten i hvert steg.", sim: SimRodPrint, pseudo: ROD_PRINT_CODE, },
    { n: "LCS-Length (lengste felles delsekvens)", l: "6", d: "Finner lengden på den lengste felles delsekvensen, og lagrer pilene som trengs for å hente ut løsningen.", sim: SimLCSLength, pseudo: LCS_CODE, },
    { n: "PRINT-LCS", l: "6", d: "Henter ut selve den lengste felles delsekvensen fra pilene b, startende nederst til høyre.", sim: SimPrintLCS, pseudo: LCS_PRINT_CODE, },
    { n: "Knapsack(n, W), rekursiv", l: "6", d: "Prøver med og uten den siste gjenstanden.", pseudo: slideCode("Knapsack(n, W)", KN_RECURSIVE_LINES), },
    { n: "0-1 ryggsekk (Knapsack′)", l: "6", d: "Velger gjenstander med størst verdi innenfor en kapasitet, uten å dele gjenstander.", sim: SimKnapsackFill, pseudo: KN_CODE, },
    { n: "Hent ut gjenstandene (HENT-UT)", l: "6", d: "Følger verditabellen tilbake for å finne én optimal delmengde.", sim: SimKnapsackTrace, pseudo: KN_TRACE_CODE, }
  ] },
  { cat: "Grådige algoritmer", items: [
    { n: "Aktivitetsutvelgelse", l: "7", d: "Velger flest mulig aktiviteter som ikke overlapper, ved alltid å ta den som slutter tidligst.", sim: SimActivitySelector, pseudo: ACT_CODE, },
    { n: "Rec-Act-Sel", l: "7", d: "Finner tidligste lovlige aktivitet og løser resten rekursivt.", pseudo: REC_ACT_CODE },
    { n: "Fraksjonell ryggsekk (kontinuerlig)", l: "7", d: "Tar gjenstander etter kilopris, og en brøkdel av den siste, slik at sekken fylles best mulig.", sim: SimFraksjonell, },
    { n: "Huffman-koding", l: "7", d: "Bygger et optimalt binært prefikskodetre ved å slå sammen de to letteste trærne.", sim: SimHuffman, pseudo: HUFF_CODE, },
    { n: "Decode-PFC", l: "7", d: "Leser den kodede teksten bit for bit fra roten: venstre ved 0, høyre ved 1. Når vi når et blad, skriver vi ut tegnet og starter på nytt fra roten.", sim: SimDecode, pseudo: slideCode("Decode-PFC(T, C, n)", DECODE_PFC_LINES), },
  ] },
  { cat: "NP-kompletthet og reduksjoner", items: [
    { n: "Reduksjoner (Karp, Cook og Levin)", l: "2b", d: "Oversetter en instans av ett problem til et annet, slik at svaret blir det samme. Viser retningen av vanskelighet.", sim: SimReduction, },
    { n: "CIRCUIT-SAT", l: "13", d: "Beslutningsproblemet spør om en boolsk krets har en tilordning som gir utgang 1. NP-kompletthetsbeviset tar utgangspunkt i en vilkårlig NP-verifikator.", },
    { n: "VERIFY-SHORT-PATH", l: "13", d: "Sjekker et sertifikat: er p en sti fra u til v med høyst k kanter?", pseudo: slideCode("VERIFY-SHORT-PATH(G, u, v, k; p, n)", N13_VERIFY_SHORT), },
    { n: "VERIFY-LONG-PATH", l: "13", d: "Sjekker et sertifikat: er p en enkel sti fra u til v med minst k kanter? Sjekken for enkel sti er vår utvidelse til lysark 115.", pseudo: slideCode("VERIFY-LONG-PATH(G, u, v, k; p, n)", N13_VERIFY_LONG), },
    { n: "Søk vha. beslutning (FIND-PATH)", l: "13", d: "Bruker et beslutningsproblem til å finne en sti. Stien bygges én node om gangen, eller korteste lengde finnes ved å prøve k = 0, 1, … (lysark 173–178).", pseudo: multiCode([["HAS-SHORT-PATH(G, u, v, k)", N13_HAS_SHORT], ["FIND-PATH(G, s, t, k)", N13_FIND_PATH_K], ["FIND-SHORTEST-PATH(G, s, t)", N13_FIND_SHORTEST], ["FIND-SHORTEST-WEIGHTED-PATH(G, w, s, t)", N13_FIND_WEIGHTED], ["FIND-PATH rekursivt(G, s, t)", N13_FIND_PATH_REC]]), },
    { n: "CLIQUE (klikk)", l: "14", d: "Beslutningsproblemet: har grafen en klikk med minst k noder, der alle parene er kanter? Optimeringsproblemet MAX-CLIQUE finner den største klikken.", },
    { n: "SUBSET-SUM", l: "14", d: "Avgjør om noen delmengde av tallene har en gitt sum.", },
    { n: "VERTEX-COVER", l: "14", d: "Avgjør om det finnes et nodedekke med k noder.", },
    { n: "HAM-CYCLE", l: "14", d: "Avgjør om grafen har en sykel som besøker alle nodene.", },
    { n: "SAT", l: "14", d: "Avgjør om en logisk formel kan gjøres sann.", },
    { n: "3-CNF-SAT", l: "14", d: "SAT der hvert ledd har nøyaktig tre literaler.", },
    { n: "TSP", l: "14", d: "Finnes en rundtur som besøker hver node én gang, med total vekt høyst k?", },
    { n: "Binært ryggsekkproblem", l: "14", d: "Finnes et valg av hele gjenstander med verdi minst k og vekt høyst W?", },
    { n: "Lengste enkle vei", l: "14", d: "Finnes en enkel sti mellom de oppgitte endepunktene med minst k kanter?", }
  ] }
];


// ---------- Pensumnivå og søkeord ----------
// detalj = må kunne i detalj (læringsmål som «forstå» eller «kunne», uten «det kreves ikke grundig forståelse»).
// kjenne = må kjenne til (pensumheftet: «det kreves ikke grundig forståelse», eller NP-problemene i N2/N4/N5).
// stotte = støttestoff (pensumheftet: støttelitteratur, ikke eksamenspensum).
const NIVA = {};
const sett = (lvl, navn) => navn.forEach(n => { NIVA[n] = lvl; });
sett("detalj", ["Generell graftraversering (prioritetskø)", "Insertion-Sort", "Merge-Sort", "Quicksort", "Randomized-Quicksort", "Heapsort", "Counting-Sort", "Radix-Sort", "Bucket-Sort",
  "Binærsøk (Bisect)", "Randomized-Select", "Tree-Search (iterativ og rekursiv)", "Tree-Minimum, Tree-Maximum, Tree-Successor og Tree-Predecessor", "INORDER-TREE-WALK", "Tree-Insert",
  "Prioritetskø: Max-Heap-Insert og Max-Heap-Extract-Max", "MAX-HEAPIFY", "BUILD-MAX-HEAP", "Disjunkte mengder: Make-Set, Find-Set og Union", "Connected-Components og Same-Component",
  "BFS (bredde-først-søk)", "DFS og DFS-Visit (dybde-først-søk)", "Topological-Sort", "Strongly-Connected-Components", "Generic-MST", "MST-Kruskal", "MST-Prim",
  "Dijkstra", "Bellman-Ford", "DAG-Shortest-Paths", "RELAX", "PRINT-PATH (sti fra π)", "Floyd-Warshall", "PRINT-ALL-PAIRS-SHORTEST-PATH", "Transitive-Closure",
  "Ford-Fulkerson-Method og Ford-Fulkerson", "Edmonds-Karp", "Restnett og forøkende sti", "Minimalt snitt (maks-flyt/min-snitt)", "Bipartitt matching med maks-flyt",
  "Stavkapping, rekursiv (CUT-ROD)", "Stavkapping med memoisering (CUT-ROD′)", "Stavkapping (Rod-Cutting)", "Hent ut oppdelingen (PRINT-CUT-ROD-SOLUTION)", "LCS-Length (lengste felles delsekvens)", "PRINT-LCS", "0-1 ryggsekk (Knapsack′)",
  "Aktivitetsutvelgelse", "Fraksjonell ryggsekk (kontinuerlig)", "Huffman-koding", "Decode-PFC", "Søk vha. beslutning (FIND-PATH)"]);
sett("kjenne", ["Select", "Tree-Delete og Transplant", "CIRCUIT-SAT", "VERIFY-SHORT-PATH", "VERIFY-LONG-PATH", "CLIQUE (klikk)", "SUBSET-SUM", "VERTEX-COVER",
  "HAM-CYCLE", "SAT", "3-CNF-SAT", "TSP", "Binært ryggsekkproblem", "Lengste enkle vei"]);
sett("stotte", ["Tabell og matrise: adressering", "Direkte adressering", "Stakk: PUSH og POP", "Kø: ENQUEUE og DEQUEUE", "Lenket liste: LIST-PREPEND og LIST-INSERT",
  "Lenket liste: LIST-SEARCH og LIST-DELETE", "Hashtabell med kjeding: CHAINED-HASH-INSERT", "Perfekt hashing", "Tabelldobling: TABLE-INSERT", "MULTIPOP (aggregert analyse)",
  "Reduksjoner (Karp, Cook og Levin)"]);

// Ord som finner eksamensoppgaver og søk (hele ord). Standard er navnet på oppføringen.
const SOKEORD = {
  "Binærsøk (Bisect)": ["Bisect", "Bisect′"], "Tree-Search (iterativ og rekursiv)": ["Tree-Search", "Iterative-Tree-Search"],
  "Tree-Minimum, Tree-Maximum, Tree-Successor og Tree-Predecessor": ["Tree-Minimum", "Tree-Successor", "Tree-Predecessor", "Tree-Maximum"],
  "Prioritetskø: Max-Heap-Insert og Max-Heap-Extract-Max": ["Max-Heap-Insert", "Max-Heap-Extract-Max", "HEAP-EXTRACT-MAX", "Max-Heap-Increase-Key", "Max-Heap-Maximum", "Build-Min-Heap", "Min-Heap-Extract-Min"],
  "Disjunkte mengder: Make-Set, Find-Set og Union": ["Make-Set", "Find-Set", "Union"],
  "DFS og DFS-Visit (dybde-først-søk)": ["DFS"], "BFS (bredde-først-søk)": ["BFS"],
  "Topological-Sort": ["Topological-Sort", "topologisk"],
  "Disjunkte mengder: Make-Set, Find-Set og Union": ["Make-Set", "Find-Set", "Union", "Link"],
  "Generell graftraversering (prioritetskø)": ["H9", "prioritetskø", "Generell traversering", "traversering"], "Strongly-Connected-Components": ["Strongly-Connected-Components", "sterkt sammenhengende"],
  "MST-Kruskal": ["Kruskal"], "MST-Prim": ["Prim"], "Ford-Fulkerson-Method og Ford-Fulkerson": ["Ford-Fulkerson"],
  "Restnett og forøkende sti": ["restnett", "Restnett", "forøkende"], "Minimalt snitt (maks-flyt/min-snitt)": ["snitt", "min-snitt"],
  "Bipartitt matching med maks-flyt": ["bipartitt", "Bipartitt"], "Stavkapping, rekursiv (CUT-ROD)": ["CUT-ROD"],
  "Stavkapping med memoisering (CUT-ROD′)": ["memoisering", "FUNC′"], "Stavkapping (Rod-Cutting)": ["Rod-Cutting", "Stavkapping", "stavkapping"],
  "Hent ut oppdelingen (PRINT-CUT-ROD-SOLUTION)": ["PRINT-CUT-ROD"], "LCS-Length (lengste felles delsekvens)": ["LCS"],
  "0-1 ryggsekk (Knapsack′)": ["Knapsack", "Knapsack′", "ryggsekk"], "Aktivitetsutvelgelse": ["Aktivitetsutvelgelse", "aktivitetsutvelgelse"],
  "Fraksjonell ryggsekk (kontinuerlig)": ["Fraksjonell", "fraksjonell"], "Huffman-koding": ["Huffman"], "Decode-PFC": ["Decode-PFC", "PFC"],
  "Søk vha. beslutning (FIND-PATH)": ["FIND-PATH", "FIND-SHORTEST-PATH", "FIND-SHORTEST-WEIGHTED-PATH", "HAS-SHORT-PATH", "HAS-HAM-CYCLE"], "CLIQUE (klikk)": ["CLIQUE"],
  "Binært ryggsekkproblem": ["Binært ryggsekkproblem", "ryggsekkproblem"], "Lengste enkle vei": ["Lengste enkle vei"],
  "Reduksjoner (Karp, Cook og Levin)": ["reduksjon", "Karp", "Cook", "Levin", "Turing"], "Tree-Delete og Transplant": ["Tree-Delete", "TREE-DELETE", "Transplant", "TRANSPLANT"],
  "Tabelldobling: TABLE-INSERT": ["TABLE-INSERT"], "Hashtabell med kjeding: CHAINED-HASH-INSERT": ["CHAINED-HASH-INSERT"],
  "Lenket liste: LIST-PREPEND og LIST-INSERT": ["LIST-PREPEND", "LIST-INSERT"], "Lenket liste: LIST-SEARCH og LIST-DELETE": ["LIST-SEARCH", "LIST-DELETE"],
  "Stakk: PUSH og POP": ["PUSH", "POP"], "Kø: ENQUEUE og DEQUEUE": ["ENQUEUE", "DEQUEUE"]
};

export const LEC_TITLE = {
  "1": "Algoritmer og kompleksitet", "2a": "Datastrukturer", "2b": "Problemer og reduksjoner", "3": "Splitt og hersk",
  "4": "Rangering i lineær tid", "5": "Rotfaste trestrukturer", "6": "Dynamisk programmering", "7": "Grådighet",
  "8": "Traversering av grafer", "9": "Minimale spenntrær", "10": "Korteste vei fra én node", "11": "Korteste vei mellom alle par",
  "12": "Maksimal flyt", "13": "NP-kompletthet", "14": "NP-komplette problemer"
};
// Type oppføring. Algoritme er standard. Hjelpeprosedyrer, datastrukturer, teoretiske problemer og reduksjoner
// skilles ut, så det er tydelig hva som er en algoritme med kjøretid.
const TYPE_NAVN = { algoritme: "Algoritme", hjelp: "Hjelpeprosedyre", datastruktur: "Datastruktur", problem: "Teoretisk problem", reduksjon: "Reduksjon" };
const TYPE = {};
const type = (t, navn) => navn.forEach(n => { TYPE[n] = t; });
type("hjelp", ["Initialize-Single-Source", "Print-Path (BFS)", "RELAX", "PRINT-PATH (sti fra π)", "PRINT-ALL-PAIRS-SHORTEST-PATH", "Hent ut oppdelingen (PRINT-CUT-ROD-SOLUTION)", "PRINT-LCS", "MAX-HEAPIFY", "Tree-Minimum, Tree-Maximum, Tree-Successor og Tree-Predecessor"]);
type("datastruktur", ["Grafrepresentasjoner", "Rotfestede trær", "Stakk: PUSH og POP", "Kø: ENQUEUE og DEQUEUE", "Lenket liste: LIST-PREPEND og LIST-INSERT", "Lenket liste: LIST-SEARCH og LIST-DELETE", "Hashtabell med kjeding: CHAINED-HASH-INSERT", "Perfekt hashing", "Tabell og matrise: adressering", "Direkte adressering", "Tabelldobling: TABLE-INSERT", "Prioritetskø: Max-Heap-Insert og Max-Heap-Extract-Max", "Disjunkte mengder: Make-Set, Find-Set og Union", "MULTIPOP (aggregert analyse)"]);
type("problem", ["CIRCUIT-SAT", "CLIQUE (klikk)", "SUBSET-SUM", "VERTEX-COVER", "HAM-CYCLE", "SAT", "3-CNF-SAT", "TSP", "Binært ryggsekkproblem", "Lengste enkle vei"]);
type("reduksjon", ["Reduksjoner (Karp, Cook og Levin)"]);
export function typeOf(it) { return TYPE_NAVN[TYPE[it.n] || "algoritme"]; }
const NIVA_TEKST = { detalj: "Må kunne i detalj", kjenne: "Må kjenne til", stotte: "Støttestoff" };

export function metaOf(it) {
  return { lvl: NIVA[it.n] || "detalj", kw: SOKEORD[it.n] || [it.n] };
}
export function LvlBadge({ lvl }) {
  return <span className={"alg-niva alg-niva-" + lvl}>{NIVA_TEKST[lvl] || lvl}</span>;
}
// Eksamensoppgaver om algoritmen: søker etter ordet som hele ord i tittel, tekst og kode.
export function examMatches(c, kws) {
  if (!kws || kws.length === 0) return false;
  const txt = [c.title || ""].concat([].concat(c.text || []), [].concat(c.code || [])).join(" \n ");
  return kws.some(k => {
    const e = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp("(^|[^A-Za-z0-9-])" + e + "($|[^A-Za-z0-9-])").test(txt);
  });
}
// Original pseudokode med linjenummer. Brukes bare når oppføringen ikke har simulering.
export function AlgPseudo({ it }) {
  const p = pseudoOf(it);
  if (!p || !p.length) return null;
  let n = 0;
  return (
    <div className="alg-pseudo">
      {p.map((l, k) => {
        if (l.hdr) return <div key={k} className="alg-pseudo-hdr">{colorPseudo(l.t)}</div>;
        n += 1;
        return (
          <div key={k} className="alg-pseudo-linje">
            <span className="alg-pseudo-nr">{l.ln || n}</span>
            <span>{it.pal ? colorCode(l.t, it.pal) : colorPseudo(l.t)}</span>
          </div>
        );
      })}
    </div>
  );
}

// Lenker som allerede finnes (#/alg/<slug>) beholdes når navnet endres til forelesningens notasjon.
const SLUG_BEHOLDT = {
  "Stavkapping med memoisering (CUT-ROD′)": "stavkapping-med-memoisering-func",
  "Knapsack(n, W), rekursiv": "knapsack-rekursiv",
  "Hent ut gjenstandene (HENT-UT)": "hent-ut-gjenstandene-0-1-ryggsekk",
};
export const ALG_ALL = ALG_BANK.flatMap(c => c.items.map(it => ({ ...it, cat: c.cat, slug: SLUG_BEHOLDT[it.n] ?? algSlug(it.n) })));

const STOTTE = "Støttestoff";
const ALG_GROUPS = [
  ...ALG_BANK.map(({ cat }) => ({
    cat,
    items: ALG_ALL.filter(it => it.cat === cat && metaOf(it).lvl !== "stotte"),
  })),
  { cat: STOTTE, items: ALG_ALL.filter(it => metaOf(it).lvl === "stotte") },
].filter(group => group.items.length > 0);
const ALG_NAV_ORDER = ALG_GROUPS.flatMap(group => group.items.map((it, index) => ({ it, group, index })));
const BANK_PATH = FL_BASE.slice(1) + "/alg";

function useAlgorithmRoute() {
  const { search, hash, state } = useLocation();
  const to = (slug?: string) => ({
    pathname: slug ? BANK_PATH + "/" + slug : BANK_PATH,
    search,
    hash,
  });
  return { to, state };
}

function AlgorithmStep({ item, next = false, bottom = false }) {
  const { to, state } = useAlgorithmRoute();
  const direction = next ? "Neste algoritme" : "Forrige algoritme";
  const arrow = <span aria-hidden="true">{next ? "→" : "←"}</span>;
  const className = "navbtn alg-step" + (next ? " alg-step-next" : "");
  const content = bottom ? (
    <>
      <span className="alg-step-label">{!next && arrow}{direction}{next && arrow}</span>
      {item && <strong>{item.n}</strong>}
    </>
  ) : (
    <>{!next && arrow}<span className="alg-step-name">{item?.n ?? direction}</span>{next && arrow}</>
  );

  return item ? (
    <Link to={to(item.slug)} state={state} className={className} title={item.n} aria-label={direction + ": " + item.n}>
      {content}
    </Link>
  ) : (
    <button className={className} type="button" disabled aria-label={direction}>{content}</button>
  );
}

function AlgorithmPicker({ entry }) {
  const navigate = useNavigate();
  const { to, state } = useAlgorithmRoute();
  const { it, group, index } = entry;

  return (
    <div className="alg-picker">
      <div className="alg-picker-control">
        <select aria-label="Bytt algoritme" aria-describedby="alg-position" title={it.n} value={it.slug}
          onChange={event => navigate(to(event.target.value), { state })}>
          {ALG_GROUPS.map(({ cat, items }) => (
            <optgroup key={cat} label={cat}>
              {items.map(item => <option key={item.slug} value={item.slug}>{item.n}</option>)}
            </optgroup>
          ))}
        </select>
        <ChevronDown size={15} aria-hidden="true" />
      </div>
      <div id="alg-position" className="alg-position">{group.cat} · {index + 1} av {group.items.length} algoritmer</div>
      <div className="alg-position-markers" aria-hidden="true">
        {group.items.map((item, i) => <span key={item.slug} className={i === index ? "is-current" : undefined} />)}
      </div>
    </div>
  );
}

const withLabel = ({ label, text }) => (label ? `${label}: ${text}` : text);

// Kjøretid på forsiden: de samme radene som på detaljsiden, uten forklaringen.
function KortKjoretid({ it }) {
  const rader = kjoretidRader(factsOf(it).runtimes);
  return (
    <div className="algkort-tid">
      {rader.map((r, k) => (
        <div key={k} className="algkort-rad"><span className={"c-" + r.farge}>{rt(r.tilfelle)}</span> <span className="algkort-formel">{rt(r.formel)}</span></div>
      ))}
    </div>
  );
}

function AlgKort({ it }) {
  const m = metaOf(it);
  const { to, state } = useAlgorithmRoute();
  return (
    <Link className="algkort" to={to(it.slug)} state={state} aria-label={it.n + ", forelesning " + it.l + ", " + NIVA_TEKST[m.lvl]}>
      <div className="algkort-fig"><Forhandsvisning name={it.n} /></div>
      <div className="algkort-navn">{it.n}</div>
      <KortKjoretid it={it} />
      <div className="algkort-bunn">
        <span>Forelesning {it.l} · {typeOf(it)}</span>
        <LvlBadge lvl={m.lvl} />
      </div>
    </Link>
  );
}

// Forsiden: kategoriene kan åpnes og lukkes. Søk og filtre gjelder også lukkede kategorier.
// The overview unmounts on detail routes. Keep its last view for the lifetime of this tab's app.
let bankView = { q: "", niva: "alle", lec: "alle", apne: {}, top: 0 };

export function AlgBank() {
  const [q, setQ] = React.useState(bankView.q);
  const [niva, setNiva] = React.useState(bankView.niva);
  const [lec, setLec] = React.useState(bankView.lec);
  const [apne, setApne] = React.useState(bankView.apne);
  React.useEffect(() => {
    // Restore after the app's route scroll reset and after the expanded cards are rendered.
    window.scrollTo({ top: bankView.top, behavior: "instant" });
  }, []);
  React.useLayoutEffect(() => {
    return () => {
      bankView = { q, niva, lec, apne, top: window.scrollY };
    };
  }, [q, niva, lec, apne]);
  const ql = q.trim().toLowerCase();
  const passer = it => {
    const m = metaOf(it);
    if (niva === "alle" ? m.lvl === "stotte" : m.lvl !== niva) return false;
    if (lec !== "alle" && it.l !== lec) return false;
    if (ql && !(it.n + " " + it.cat + " " + m.kw.join(" ")).toLowerCase().includes(ql)) return false;
    return true;
  };
  const visibleGroups = ALG_GROUPS.map(({ cat, items }) => ({ cat, items: items.filter(passer) }));
  const pensum = visibleGroups.filter(c => c.cat !== STOTTE && c.items.length > 0);
  const stotte = visibleGroups.find(c => c.cat === STOTTE)?.items ?? [];
  const antallPensum = ALG_ALL.length - (ALG_GROUPS.find(c => c.cat === STOTTE)?.items.length ?? 0);
  const synlige = pensum.reduce((s, c) => s + c.items.length, 0) + stotte.length;
  const erApen = key => (ql ? true : !!apne[key]);
  const veksle = key => setApne(a => ({ ...a, [key]: !a[key] }));
  const alleKeys = ALG_GROUPS.map(c => c.cat);
  return (
    <div className="algbank">
      <p className="page-label">TDT4120</p>
      <h1>Algoritmebanken</h1>
      <p className="lead">Pensumalgoritmene i pensumheftet 2026. Åpne en kategori, eller søk, og klikk på en algoritme.</p>
      <div className="alg-filter" role="search">
        <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Søk etter algoritme" aria-label="Søk etter algoritme" className="alg-sok" />
        <select value={niva} onChange={e => { setNiva(e.target.value); setLec("alle"); }} aria-label="Pensumnivå">
          <option value="alle">Ordinært pensum</option>
          <option value="detalj">Må kunne i detalj</option>
          <option value="kjenne">Må kjenne til</option>
          <option value="stotte">Støttestoff</option>
        </select>
        <select value={lec} onChange={e => setLec(e.target.value)} aria-label="Forelesning">
          <option value="alle">Alle forelesninger</option>
          {Object.keys(LEC_TITLE).filter(k => (k === "2a" || k === "2b") === (niva === "stotte")).map(k => <option key={k} value={k}>Forelesning {k}</option>)}
        </select>
        <button type="button" onClick={() => setApne(Object.fromEntries(alleKeys.map(k => [k, true])))}>Åpne alle</button>
        <button type="button" onClick={() => setApne({})}>Lukk alle</button>
      </div>
      <p className="small muted alg-teller">Viser {synlige} av {niva === "stotte" ? ALG_ALL.length - antallPensum : antallPensum} oppføringer</p>
      {pensum.map(c => (
        <section key={c.cat} className="algkat">
          <button type="button" className="algkat-hode" aria-expanded={erApen(c.cat)} onClick={() => veksle(c.cat)}>
            <span className="algkat-pil" aria-hidden="true">{erApen(c.cat) ? "▾" : "▸"}</span>
            <span className="algkat-navn">{c.cat}</span>
            <span className="algkat-antall">{c.items.length} algoritmer</span>
          </button>
          {erApen(c.cat) && <div className="algkat-rutenett">{c.items.map(it => <AlgKort key={it.n} it={it} />)}</div>}
        </section>
      ))}
      {stotte.length > 0 && (
        <section className="algkat algkat-stotte">
          <button type="button" className="algkat-hode" aria-expanded={erApen(STOTTE)} onClick={() => veksle(STOTTE)}>
            <span className="algkat-pil" aria-hidden="true">{erApen(STOTTE) ? "▾" : "▸"}</span>
            <span className="algkat-navn">Støttestoff: ikke eksamenspensum</span>
            <span className="algkat-antall">{stotte.length} algoritmer</span>
          </button>
          {erApen(STOTTE) && (
            <>
              <p className="small muted alg-merk">Støttelitteraturen i pensumheftet forklarer datastrukturene og reduksjonene som pensumalgoritmene bruker. Den testes ikke direkte.</p>
              <div className="algkat-rutenett">{stotte.map(it => <AlgKort key={it.n} it={it} />)}</div>
            </>
          )}
        </section>
      )}
      {pensum.length === 0 && stotte.length === 0 && <p className="muted">Ingen algoritmer passer til filteret.</p>}
    </div>
  );
}

// Sammenleggbar seksjon for de faglige forklaringene under simuleringen. Åpen bare der det er angitt.
function AlgSeksjon({ tittel, apen = false, children }) {
  return (
    <details className="alg-seksjon" open={apen}>
      <summary>{tittel}</summary>
      <div className="alg-seksjon-innhold">{children}</div>
    </details>
  );
}

// Egen side for én algoritme. Rekkefølge: navn og kort forklaring, simulering (eller pseudokode), kompakt kjøretid,
// og deretter de faglige forklaringene i sammenleggbare seksjoner.
export function AlgPage({ slug }) {
  const index = ALG_NAV_ORDER.findIndex(entry => entry.it.slug === slug);
  const entry = ALG_NAV_ORDER[index];
  const { to, state } = useAlgorithmRoute();
  React.useLayoutEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [slug]);
  if (!entry) {
    return (
      <div>
        <p>Fant ikke algoritmen.</p>
        <Link className="navbtn" to={to()} state={state}>◀ Algoritmebanken</Link>
      </div>
    );
  }
  const { it } = entry;
  const previous = ALG_NAV_ORDER[index - 1]?.it;
  const next = ALG_NAV_ORDER[index + 1]?.it;
  const meta = metaOf(it);
  const Sim = simOf(it);
  const Figur = it.figur;
  const pseudo = pseudoOf(it);
  const { summary, problem, idea, requirements = [], runtimes, variables, correctness, properties } = factsOf(it);
  const rader = kjoretidRader(runtimes);
  const cards = (getExamCards() || []).filter(c => (meta.lvl === "stotte" ? !isOrdinaryExamCard(c) : isOrdinaryExamCard(c)) && examMatches(c, meta.kw));
  return (
    <div className="algside">
      <nav className="alg-nav-top" aria-label="Bla i Algoritmebanken">
        <AlgorithmStep item={previous} />
        <AlgorithmPicker entry={entry} />
        <AlgorithmStep item={next} next />
      </nav>
      <p className="muted small" style={{ margin: "8px 0 0" }}>Forelesning {it.l}: {LEC_TITLE[it.l]} · {typeOf(it)} · <LvlBadge lvl={meta.lvl} /></p>
      <h1>{it.n}</h1>
      <p className="alg-kort">{rt(summary)}</p>
      <h2>{Sim ? "Simulering" : pseudo ? (harForhandsvisning(it.n) ? "Figur og pseudokode" : "Pseudokode") : "Figur"}</h2>
      <div className="algside-sim">
        {Sim ? <Sim /> : (
          <>
            {pseudo && harForhandsvisning(it.n) && <div className="algside-fig"><Forhandsvisning name={it.n} /></div>}
            {pseudo ? <AlgPseudo it={it} /> : <div className="algside-fig">{Figur ? <Figur /> : <Forhandsvisning name={it.n} />}</div>}
          </>
        )}
      </div>
      <div className="alg-kompakt">
        <h2>Kjøretid</h2>
        {rader.length > 0 ? (
          <table className="tab alg-kjoretid">
            <thead><tr><th>Tilfelle</th><th>Kjøretid</th></tr></thead>
            <tbody>
              {rader.map((r, k) => (
                <tr key={k}>
                  <td><span className={"c-" + r.farge}>{rt(r.tilfelle)}</span></td>
                  <td><b>{rt(r.formel)}</b></td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <p className="muted">Ingen kjøretid: dette er ikke en algoritme.</p>}
        {variables && <p className="small"><b>Variabler:</b> {rt(variables)}</p>}
      </div>
      {(idea || problem || requirements.length > 0 || correctness || rader.length > 0 || properties) && <h2>Faglige forklaringer</h2>}
      {idea && <AlgSeksjon tittel="Hvordan fungerer den?" apen><p>{rt(idea)}</p></AlgSeksjon>}
      {(problem || requirements.length > 0) && (
        <AlgSeksjon tittel="Problem og forutsetninger">
          {problem && <p><b>Problem:</b> {rt(problem)}</p>}
          {requirements.length > 0 && <p><b>Forutsetninger:</b> {requirements.map((f, k) => <span key={k}>{k ? " · " : ""}{rt(f)}</span>)}</p>}
        </AlgSeksjon>
      )}
      {correctness && <AlgSeksjon tittel="Hvorfor er den riktig?"><p>{rt([correctness.claim, ...(correctness.steps ?? []).map(withLabel)].join(" "))}</p></AlgSeksjon>}
      {rader.length > 0 && (
        <AlgSeksjon tittel="Hvorfor har den kjøretiden?">
          <ul className="plain small">
            {rader.map((r, k) => <li key={k}><b className={"c-" + r.farge}>{rt(r.tilfelle)}:</b> {rt(r.hvorfor || "")}</li>)}
          </ul>
        </AlgSeksjon>
      )}
      {properties && (
        <AlgSeksjon tittel="Styrker og svakheter">
          <ul className="plain small">{properties.map((property, k) => <li key={k}>{rt(withLabel(property))}</li>)}</ul>
        </AlgSeksjon>
      )}
      <p className="small"><b>Tilhørende forelesning:</b> <a href={FL_BASE + "/f" + it.l}>Forelesning {it.l}: {LEC_TITLE[it.l]}</a></p>
      {cards.length > 0 && (
        <details className="alg-eksamen">
          <summary>Eksamensoppgaver om denne algoritmen ({cards.length})</summary>
          {cards.map(c => <ExamCard key={c.id} card={c} showTopic />)}
        </details>
      )}
      <nav className="alg-nav-bottom" aria-label="Forrige og neste algoritme">
        <AlgorithmStep item={previous} bottom />
        <AlgorithmStep item={next} next bottom />
      </nav>
    </div>
  );
}
