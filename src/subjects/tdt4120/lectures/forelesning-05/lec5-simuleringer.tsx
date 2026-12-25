// Forelesning 5: simuleringene. Steg i lec5-heap-steg.ts og lec5-bst-steg.ts, figurer i lec5-figurer.tsx.
// Koblingen til avspilleren: lec5-felles.tsx (Sim5). Algoritmeintroduksjonen står på temasiden, rett før simuleringen.
// Algoritmebanken bruker simuleringene og pseudokoden herfra.
import { useState } from "react";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { Sim5 } from "./lec5-felles";
import {
  HEAPIFY_CODE, BUILD_CODE, HEAPSORT_CODE, PQ_CODE, PQ_INS_CODE, PQ_EXT_CODE, heapifyExample, heapsortExample, MH_STEPS, HB_STEPS, HS_STEPS, PQ_INS_STEPS, PQ_EXT_STEPS
} from "./lec5-heap-steg";
import { TI_CODE, TS_CODE, BSTI_STEPS, BSTS_HIT_STEPS, BSTS_MISS_STEPS, HT_SORTED, HT_BALANCED } from "./lec5-bst-steg";
import { HeapFig, BstFig, HeightFig, type HeightView } from "./lec5-figurer";
import type { Step5 } from "./lec5-steg";

export { HEAPIFY_CODE, BUILD_CODE, HEAPSORT_CODE, PQ_CODE, TI_CODE, TS_CODE };

// ---- Heap: MAX-HEAPIFY, BUILD-MAX-HEAP, HEAPSORT og prioritetskø ----
const HEAP_DESC = { i: "plassen vi jobber med", l: "venstre barn: plass 2i", r: "høyre barn: plass 2i + 1", m: "det største av i, l og r", "A.size": "antall plasser i heapen", n: "kapasitet", k: "lagret verdi", key: "ny verdi som settes inn", max: "det største elementet", x: "noden vi setter inn", y: "forelderen til x" };

const HEAPIFY_BEST_STEPS = heapifyExample([9, 7, 6, 4, 5]);
export function SimMaxHeapify({ best = false }: { best?: boolean } = {}) {
  return (
    <Sim5 key="mh" steps={best ? HEAPIFY_BEST_STEPS : MH_STEPS} code={HEAPIFY_CODE} title="Max-Heapify: la verdien synke til riktig plass" codeTitle="MAX-HEAPIFY(A, i)" figH={440} maxScale={1.2}
      desc={HEAP_DESC}
      renderFigure={fig => <HeapFig f={fig} />} />
  );
}

export function SimBuildHeap() {
  return (
    <Sim5 key="bh" steps={HB_STEPS} code={[...BUILD_CODE, ...HEAPIFY_CODE]} title="Build-Max-Heap: bygg heapen nedenfra" codeTitle="BUILD-MAX-HEAP(A, n)" figH={440} maxScale={1.2}
      desc={HEAP_DESC}
      renderFigure={fig => <HeapFig f={fig} />} />
  );
}

const HEAPSORT_BEST_STEPS = heapsortExample([4, 4, 4, 4, 4]);
export function SimHeapsort({ best = false }: { best?: boolean } = {}) {
  return (
    <Sim5 key="hs" steps={best ? HEAPSORT_BEST_STEPS : HS_STEPS} code={[...HEAPSORT_CODE, ...HEAPIFY_CODE]} title="Heapsort: flytt det største bakerst" codeTitle="HEAPSORT(A, n)" figH={440} maxScale={1.2}
      desc={HEAP_DESC}
      renderFigure={fig => <HeapFig f={fig} />} />
  );
}

export function SimPriorityQueue() {
  return (
    <>
      <Sim5 key="pqi" steps={PQ_INS_STEPS} code={PQ_INS_CODE} title="Max-Heap-Insert: sett inn, og flytt oppover" codeTitle="MAX-HEAP-INSERT og INCREASE-KEY" figH={440} maxScale={1.2}
        desc={HEAP_DESC}
        renderFigure={fig => <HeapFig f={fig} />} />
      <Sim5 key="pqe" steps={PQ_EXT_STEPS} code={PQ_EXT_CODE} title="Max-Heap-Extract-Max: ta ut det største" codeTitle="MAX-HEAP-EXTRACT-MAX(A)" figH={440} maxScale={1.2}
        desc={HEAP_DESC}
        renderFigure={fig => <HeapFig f={fig} />} />
    </>
  );
}

// ---- Binære søketrær ----
const BST_DESC = { z: "nøkkelen som settes inn nå", x: "noden vi står på nå", y: "forelderen til x", k: "nøkkelen vi leter etter" };
export function SimBSTInsert() {
  return (
    <Sim5 key="bsti" steps={BSTI_STEPS} code={TI_CODE} title="Tree-Insert: følg én sti ned, og sett inn" codeTitle="TREE-INSERT(T, z)" figH={340}
      desc={BST_DESC}
      renderFigure={fig => <BstFig f={fig} />} />
  );
}

const BSTS_VARIANTS = [
  { id: "treff", label: "Søk etter 4 (finnes)", steps: BSTS_HIT_STEPS, title: "ITERATIVE-TREE-SEARCH(T.root, 4)" },
  { id: "bom", label: "Søk etter 6 (finnes ikke)", steps: BSTS_MISS_STEPS, title: "ITERATIVE-TREE-SEARCH(T.root, 6)" }
];
// Forelesningslysarkene, Tree-Search (s. 109).
const RECURSIVE_TREE_SEARCH: CodeLine[] = [
  { n: "1", t: "if x == NIL or x.key == k" },
  { n: "2", t: "  return x" },
  { n: "3", t: "if k < x.key" },
  { n: "4", t: "  return TREE-SEARCH(x.left, k)" },
  { n: "5", t: "else return TREE-SEARCH(x.right, k)" },
];

export function SimBSTSearch() {
  const [v, setV] = useState("treff");
  const cur = BSTS_VARIANTS.find(x => x.id === v) || BSTS_VARIANTS[0];
  const btn = (on: boolean) => ({ minHeight: 32, padding: "4px 10px", fontSize: 14, fontWeight: on ? 600 : 400, borderColor: on ? "var(--fg)" : undefined });
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "10px 0 0" }}>
        {BSTS_VARIANTS.map(x => <button key={x.id} aria-pressed={x.id === v} onClick={() => setV(x.id)} style={btn(x.id === v)}>{x.label}</button>)}
      </div>
      <Sim5 key={cur.id} steps={cur.steps} code={TS_CODE} title={`Tree-Search: ${cur.label.toLowerCase()}`} codeTitle={cur.title} figH={340}
        desc={BST_DESC}
        renderFigure={fig => <BstFig f={fig} />} />
      <LectureFold title="Pseudokoden til rekursiv Tree-Search">
        <PseudocodeWindow title="TREE-SEARCH(x, k)" lines={RECURSIVE_TREE_SEARCH} fontSize={14} />
      </LectureFold>
    </div>
  );
}

// ---- Høyde: samme nøkler, to innsettingsrekkefølger ----
const HT_STEPS: Step5<HeightView>[] = [
  { line: null, nxt: [], cond: "", eq: "Høyde = lengste vei fra roten", txt: "To søketrær med samme 5 nøkler. Venstre: satt inn i sortert rekkefølge. Høyre: satt inn i balansert rekkefølge.", vars: [], counters: [], fig: { A: HT_SORTED, B: HT_BALANCED, pathA: [], pathB: [] } },
  { line: null, nxt: [], cond: "", eq: "h = 4", txt: "Venstre tre er en kjede. Den lengste veien går gjennom alle nodene, med 4 kanter. Søk kan ta 5 steg.", vars: [["h", 4, "k"]], counters: [], fig: { A: HT_SORTED, B: HT_BALANCED, pathA: [1, 2, 3, 4, 5], pathB: [] } },
  { line: null, nxt: [], cond: "", eq: "h = 2", txt: "Høyre tre har lengste vei 3 → 1 → 2, med 2 kanter. Søk tar høyst 3 steg.", vars: [["h", 2, "k"]], counters: [], fig: { A: HT_SORTED, B: HT_BALANCED, pathA: [1, 2, 3, 4, 5], pathB: [3, 1, 2] } },
  { line: null, nxt: [], cond: "", final: true, eq: "Høyst h + 1 noder", txt: "Et søk kan stoppe allerede ved roten. Lengste søkevei er lineær i et kjedeformet tre og logaritmisk i et balansert tre.", vars: [], counters: [], fig: { A: HT_SORTED, B: HT_BALANCED, pathA: [1, 2, 3, 4, 5], pathB: [3, 1, 2] } }
];
export function SimHeight() {
  return (
    <Sim5 key="ht" steps={HT_STEPS} title="Høyde: sortert mot balansert" figH={400}
      desc={{ h: "høyden: antall kanter på lengste vei" }}
      renderFigure={fig => <HeightFig f={fig} />} />
  );
}
