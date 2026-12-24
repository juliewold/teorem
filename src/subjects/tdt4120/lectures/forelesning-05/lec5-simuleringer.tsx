// @ts-nocheck
// Forelesning 5: simuleringene. Steg i lec5-heap-steg.ts og lec5-bst-steg.ts, figurer i lec5-figurer.tsx.
// Ramme: lec5-felles.tsx (Sim5). Algoritmeintroduksjonen står på temasiden, rett før simuleringen.
// Filen eksporterer navnene algoritmebanken bruker (BUILD_CODE, HEAPIFY_CODE, HEAPSORT_CODE, PQ_CODE, TI_CODE, TS_CODE).
import * as React from "react";
import { PseudoBlock } from "../shared/felles-komponenter";
import { Sim5 } from "./lec5-felles";
import {
  HEAPIFY_CODE, BUILD_CODE, HEAPSORT_CODE, PQ_CODE, PQ_INS_CODE, PQ_EXT_CODE, heapifyExample, heapsortExample, MH_STEPS, HB_STEPS, HS_STEPS, PQ_INS_STEPS, PQ_EXT_STEPS
} from "./lec5-heap-steg";
import { TI_CODE, TS_CODE, BSTI_STEPS, BSTS_HIT_STEPS, BSTS_MISS_STEPS, HT_SORTED, HT_BALANCED, BST_SHAPE } from "./lec5-bst-steg";
import { HeapFig, BstFig, HeightFig } from "./lec5-figurer";

export { HEAPIFY_CODE, BUILD_CODE, HEAPSORT_CODE, PQ_CODE, TI_CODE, TS_CODE };

// ---- Heap: MAX-HEAPIFY, BUILD-MAX-HEAP, HEAPSORT og prioritetskø ----
const HEAP_DESC = { i: "plassen vi jobber med", l: "venstre barn: plass 2i", r: "høyre barn: plass 2i + 1", m: "det største av i, l og r", "A.size": "antall plasser i heapen", n: "kapasitet", k: "lagret verdi", key: "ny verdi som settes inn", max: "det største elementet", x: "noden vi setter inn", y: "forelderen til x" };

const HEAPIFY_BEST_STEPS = heapifyExample([9, 7, 6, 4, 5]);
export function SimMaxHeapify({ best = false }: { best?: boolean } = {}) {
  return (
    <Sim5 key="mh" steps={best ? HEAPIFY_BEST_STEPS : MH_STEPS} code={HEAPIFY_CODE} title="MAX-HEAPIFY(A, i)" minYellow={120} figW={700} figH={440} maxScale={1.2}
      desc={HEAP_DESC}
      
      renderFigure={(st) => <HeapFig st={st} />} />
  );
}

export function SimBuildHeap() {
  return (
    <Sim5 key="bh" steps={HB_STEPS} code={[...BUILD_CODE, ...HEAPIFY_CODE]} title="BUILD-MAX-HEAP(A, n)" minYellow={100} figW={700} figH={440} maxScale={1.2}
      desc={HEAP_DESC}
      
      renderFigure={(st) => <HeapFig st={st} />} />
  );
}

const HEAPSORT_BEST_STEPS = heapsortExample([4, 4, 4, 4, 4]);
export function SimHeapsort({ best = false }: { best?: boolean } = {}) {
  return (
    <Sim5 key="hs" steps={best ? HEAPSORT_BEST_STEPS : HS_STEPS} code={[...HEAPSORT_CODE, ...HEAPIFY_CODE]} title="HEAPSORT(A, n)" minYellow={120} figW={700} figH={440} maxScale={1.2}
      desc={HEAP_DESC}
      
      renderFigure={(st) => <HeapFig st={st} />} />
  );
}

export function SimPriorityQueue() {
  return (
    <>
      <Sim5 key="pqi" steps={PQ_INS_STEPS} code={PQ_INS_CODE} title="MAX-HEAP-INSERT og INCREASE-KEY" minYellow={96} figW={700} figH={440} maxScale={1.2} 
        desc={HEAP_DESC}
        
        renderFigure={(st) => <HeapFig st={st} />} />
      <Sim5 key="pqe" steps={PQ_EXT_STEPS} code={PQ_EXT_CODE} title="MAX-HEAP-EXTRACT-MAX(A)" minYellow={110} figW={700} figH={440} maxScale={1.2} 
        desc={HEAP_DESC}
        
        renderFigure={(st) => <HeapFig st={st} />} />
    </>
  );
}

// ---- Binære søketrær ----
const BST_DESC = { z: "nøkkelen som settes inn nå", x: "noden vi står på nå", y: "forelderen til x", k: "nøkkelen vi leter etter" };
export function SimBSTInsert() {
  return (
    <Sim5 key="bsti" steps={BSTI_STEPS} code={TI_CODE} title="TREE-INSERT(T, z)" minYellow={120} figW={700} figH={340} maxScale={1.25} 
      desc={BST_DESC}
      
      renderFigure={(st) => <BstFig st={st} />} />
  );
}

const BSTS_VARIANTS = [
  { id: "treff", label: "Søk etter 4 (finnes)", steps: BSTS_HIT_STEPS, title: "ITERATIVE-TREE-SEARCH(T.root, 4)", ret: "4 finnes. Søket går 5 → 3 → 4." },
  { id: "bom", label: "Søk etter 6 (finnes ikke)", steps: BSTS_MISS_STEPS, title: "ITERATIVE-TREE-SEARCH(T.root, 6)", ret: "6 finnes ikke. Søket ender i NIL." }
];
// Forelesningslysarkene, Tree-Search (s. 109).
const RECURSIVE_TREE_SEARCH = [
  "if x == NIL or x.key == k",
  "  return x",
  "if k < x.key",
  "  return TREE-SEARCH(x.left, k)",
  "else return TREE-SEARCH(x.right, k)",
];

export function SimBSTSearch() {
  const [v, setV] = React.useState("treff");
  const cur = BSTS_VARIANTS.find(x => x.id === v) || BSTS_VARIANTS[0];
  const btn = (on) => ({ minHeight: 32, padding: "4px 10px", fontSize: 14, fontWeight: on ? 600 : 400, borderColor: on ? "var(--fg)" : undefined });
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "10px 0 0" }}>
        {BSTS_VARIANTS.map(x => <button key={x.id} onClick={() => setV(x.id)} style={btn(x.id === v)}>{x.label}</button>)}
      </div>
      <Sim5 key={cur.id} steps={cur.steps} code={TS_CODE} title={cur.title} minYellow={120} figW={700} figH={340} maxScale={1.25} 
        desc={BST_DESC}
        
        renderFigure={(st) => <BstFig st={st} />} />
      <details>
        <summary>Rekursiv Tree-Search</summary>
        <PseudoBlock title="TREE-SEARCH(x, k)" lines={RECURSIVE_TREE_SEARCH} />
      </details>
    </div>
  );
}

// ---- Høyde: samme nøkler, to innsettingsrekkefølger ----
const HT_STEPS = [
  { line: null, eq: "Høyde = lengste vei fra roten", txt: "To søketrær med samme 5 nøkler. Venstre: satt inn i sortert rekkefølge. Høyre: satt inn i balansert rekkefølge.", vars: [], counters: [], fig: { A: HT_SORTED, B: HT_BALANCED, showPath: false, pathA: [], pathB: [] } },
  { line: null, eq: "h = 4", txt: "Venstre tre er en kjede. Den lengste veien går gjennom alle nodene, med 4 kanter. Søk kan ta 5 steg.", vars: [["h", 4, "k"]], counters: [], fig: { A: HT_SORTED, B: HT_BALANCED, showPath: true, pathA: [1, 2, 3, 4, 5], pathB: [] } },
  { line: null, eq: "h = 2", txt: "Høyre tre har lengste vei 3 → 1 → 2, med 2 kanter. Søk tar høyst 3 steg.", vars: [["h", 2, "k"]], counters: [], fig: { A: HT_SORTED, B: HT_BALANCED, showPath: true, pathA: [1, 2, 3, 4, 5], pathB: [3, 1, 2] } },
  { line: null, final: true, eq: "Høyst h + 1 noder", txt: "Et søk kan stoppe allerede ved roten. Lengste søkevei er lineær i et kjedeformet tre og logaritmisk i et balansert tre.", vars: [], counters: [], fig: { A: HT_SORTED, B: HT_BALANCED, showPath: true, pathA: [1, 2, 3, 4, 5], pathB: [3, 1, 2] } }
];
export function SimHeight() {
  return (
    <Sim5 key="ht" steps={HT_STEPS} code={[]} noCode title="Høyde: sortert mot balansert" minYellow={80} figW={700} figH={400} maxScale={1.25}
      desc={{ h: "høyden: antall kanter på lengste vei" }}
      
      renderFigure={(st) => <HeightFig st={st} />} />
  );
}
