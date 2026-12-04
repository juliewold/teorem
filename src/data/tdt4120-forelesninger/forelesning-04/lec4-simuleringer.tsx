// @ts-nocheck
// Simuleringene i forelesning 4. Steg i lec4-steg.ts, figurer i lec4-figurer.tsx og ramme i lec4-felles.tsx.
// Filen eksporterer de samme navnene som før, så algoritmebanken fungerer uendret.
import * as React from "react";
import { Sim4, CallHeader } from "./lec4-felles";
import { RsFig, CsFig, RxFig, BkFig } from "./lec4-figurer";
import {
  RS_STEPS, RS_CODE, rsSteps, bkSteps, CS_STEPS, CS_CODE, RX_STEPS, RX_STEPS_FEIL, RX_STEPS_USTABIL, RX_CODE, RX_CODE_FEIL, RX_CODE_USTABIL, BK_STEPS, BK_CODE
} from "./lec4-steg";

export { CS_CODE, RX_CODE, BK_CODE, RS_CODE };

// 2. Randomized-Select: én side videre
const RS_HEADER = (
  <CallHeader
    call="RS(A, [[p:1]], [[r:5]], [[i:4]])"
    rows={[
      "Input [[A:A]] = [5, 2, 4, 1, 3]. [[i:i = 4]] betyr at vi vil ha det 4. minste tallet, altså det som ville stått på plass 4 i sortert rekkefølge.",
      "[[p:p = 1]] og [[r:r = 5]] betyr at vi søker i A[1..5], altså hele arrayet. Hvert kall jobber med A[p..r].",
      "Partisjon som i Quicksort: tall ≤ pivot x havner til venstre, tall > x til høyre. Pivot får plassen q.",
    ]}
    idea="Del rundt en pivot. Svaret er enten pivot, eller det ligger i én av sidene. Den andre siden kastes."
    returns="4, verdien i A som er det 4. minste tallet"
  />
);
const RS_DESC = { p: "venstre grense", r: "høyre grense", i: "rang vi vil ha", q: "pivotens plass", k: "pivotens rang i A[p..r]", x: "pivot", j: "løper over A[p..r]" };
const RS_WORST_STEPS = rsSteps([1, 2, 3, 4, 5], 5, [1, 2, 3, 4]);
export function SimRandSelect({ worst = false }: { worst?: boolean } = {}) {
  return <Sim4 key="rs" steps={worst ? RS_WORST_STEPS : RS_STEPS} code={RS_CODE} title="RS(A, p, r, i)" header={worst ? null : RS_HEADER} desc={RS_DESC} renderFigure={(st) => <RsFig st={st} />} figW={700} figH={262} maxScale={1.25} codeMaxH={260} />;
}

// 3. Counting-Sort
const CS_HEADER = (
  <CallHeader
    call="COUNTING-SORT(A, [[n:6]], [[k:3]])"
    rows={[
      "Input [[A:A]] = [2, 0, 2, 3, 0, 1]: [[n:n = 6]] tall med verdier fra 0 til [[k:k = 3]].",
      "[[C:C]][v] teller hvor mange ganger v finnes. Etter summeringen er [[C:C]][v] antall tall ≤ v.",
      "′ merker like verdier, så vi ser hvilken som kom først i A.",
    ]}
    idea="Tell hvor mange av hver verdi som finnes, legg sammen tallene i C, og plasser hvert tall i B baklengs."
    returns="B = ⟨0, 0′, 1, 2, 2′, 3⟩"
  />
);
const CS_DESC = { n: "antall tall", k: "øvre grense", j: "posisjon i A", C: "teller", B: "resultat" };
export function SimCounting() {
  return <Sim4 key="cs" steps={CS_STEPS} code={CS_CODE} title="COUNTING-SORT(A, n, k)" header={CS_HEADER} desc={CS_DESC} renderFigure={(st) => <CsFig st={st} />} figW={700} figH={350} maxScale={1.2} codeMaxH={300} />;
}

// 4. Radix-Sort: riktig variant, og de to feilvariantene fra lysarkene
const RX_HEADER = (ret, extra) => (
  <CallHeader
    call="RADIX-SORT(A, [[n:4]], [[d:3]])"
    rows={[
      "Input [[A:A]] = [457, 329, 451, 839]: fire tall med tre siffer, [[d:d = 3]].",
      "[[i:i]] er sifferet vi sorterer på: 1 = enere, 2 = tiere, 3 = hundrere.",
      extra,
    ]}
    idea="Sorter ett siffer om gangen, fra det minst viktige til det mest viktige."
    returns={ret}
  />
);
const RX_VARIANTS = [
  { id: "riktig", label: "Riktig: fra siffer 1 til 3", title: "RADIX-SORT(A, n, d)", steps: RX_STEPS, code: RX_CODE, header: RX_HEADER("⟨329, 451, 457, 839⟩", "Like siffer skal beholde rekkefølgen fra forrige runde (stabil sortering).") },
  { id: "feil", label: "Feil: fra siffer 3 til 1", title: "RADIX-SORT (feil retning)", steps: RX_STEPS_FEIL, code: RX_CODE_FEIL, header: RX_HEADER("⟨451, 457, 329, 839⟩, som er feil", "Feil: vi starter med hundrere og går mot enere (for i = d downto 1).") },
  { id: "ustabil", label: "Feil: ustabil sortering", title: "RADIX-SORT (ustabil subrutine)", steps: RX_STEPS_USTABIL, code: RX_CODE_USTABIL, header: RX_HEADER("⟨329, 457, 451, 839⟩, som er feil", "Feil: subrutinen er ustabil, så like tiere snur rekkefølge i runde 2.") }
];
const RX_DESC = { i: "siffer (1 = enere)", d: "antall siffer" };

export function SimRadix() {
  const [v, setV] = React.useState("riktig");
  const cur = RX_VARIANTS.find(x => x.id === v) || RX_VARIANTS[0];
  const btn = (on) => ({ minHeight: 32, padding: "4px 10px", fontSize: 14, fontWeight: on ? 800 : 600, borderColor: on ? "var(--fg)" : undefined });
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "10px 0 0" }}>
        {RX_VARIANTS.map(x => <button key={x.id} onClick={() => setV(x.id)} style={btn(x.id === v)}>{x.label}</button>)}
      </div>
      <Sim4 key={cur.id} steps={cur.steps} code={cur.code} title={cur.title} header={cur.header} desc={RX_DESC} renderFigure={(st) => <RxFig st={st} />} figW={700} figH={290} maxScale={1.25} codeMaxH={150} />
    </div>
  );
}

// 5. Bucket-Sort
const BK_HEADER = (
  <CallHeader
    call="BUCKET-SORT(A, [[n:5]])"
    rows={[
      "Input [[A:A]] = [0.78, 0.17, 0.39, 0.26, 0.72]: [[n:n = 5]] tall i intervallet [0, 1).",
      "[[B:B]][0] … [[B:B]][4] er bøtter. Hver bøtte dekker et område på 0,2.",
      "Med uavhengige, uniforme trekk får hver bøtte i snitt ett tall.",
    ]}
    idea="Fordel tallene i bøtter etter verdi, sorter hver bøtte, og les ut bøttene i rekkefølge."
    returns="⟨0.17, 0.26, 0.39, 0.72, 0.78⟩"
  />
);
const BK_DESC = { n: "antall bøtter", i: "element nummer i", b: "bøttenummer", key: "tall som settes inn" };
const BK_WORST_STEPS = bkSteps([0.19, 0.18, 0.17, 0.16, 0.15]);
export function SimBucket({ worst = false }: { worst?: boolean } = {}) {
  return <Sim4 key="bk" steps={worst ? BK_WORST_STEPS : BK_STEPS} code={BK_CODE} title="BUCKET-SORT(A, n)" header={worst ? null : BK_HEADER} desc={BK_DESC} renderFigure={(st) => <BkFig st={st} />} figW={700} figH={420} maxScale={1.2} codeMaxH={300} />;
}
