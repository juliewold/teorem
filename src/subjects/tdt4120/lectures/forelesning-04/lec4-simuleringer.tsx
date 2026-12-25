// Simuleringene i forelesning 4. Steg i lec4-steg.ts, figurer i lec4-figurer.tsx, og koblingen til avspilleren i lec4-felles.tsx.
// Algoritmebanken bruker simuleringene og pseudokoden herfra.
import { useState } from "react";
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
      "Input [[A:A]] = [5, 2, 4, 1, 3]. [[i:i = 4]]: det 4. minste tallet. [[p:p = 1]] og [[r:r = 5]] avgrenser A[p..r].",
    ]}
    returns="4, verdien i A som er det 4. minste tallet"
  />
);
const RS_DESC = { p: "venstre grense", r: "høyre grense", i: "rang vi vil ha", q: "pivotens plass", k: "pivotens rang i A[p..r]", x: "pivot", j: "løper over A[p..r]" };
const RS_WORST_STEPS = rsSteps([1, 2, 3, 4, 5], 5, [1, 2, 3, 4]);
export function SimRandSelect({ worst = false }: { worst?: boolean } = {}) {
  return <Sim4 key="rs" steps={worst ? RS_WORST_STEPS : RS_STEPS} code={RS_CODE} title="Randomized-Select: let videre i én side" codeTitle="RS(A, p, r, i)" header={worst ? undefined : RS_HEADER} desc={RS_DESC} renderFigure={fig => <RsFig f={fig} />} figH={262} maxScale={1.25} />;
}

// 3. Counting-Sort
const CS_HEADER = (
  <CallHeader
    call="COUNTING-SORT(A, [[n:6]], [[k:3]])"
    rows={[
      "Input [[A:A]] = [2, 0, 2, 3, 0, 1], [[n:n = 6]] tall med verdier fra 0 til [[k:k = 3]]. [[C:C]][v] er antall tall ≤ v etter summeringen. ′ merker like verdier.",
    ]}
    returns="B = ⟨0, 0′, 1, 2, 2′, 3⟩"
  />
);
const CS_DESC = { n: "antall tall", k: "øvre grense", j: "posisjon i A", C: "teller", B: "resultat" };
export function SimCounting() {
  return <Sim4 key="cs" steps={CS_STEPS} code={CS_CODE} title="Counting-Sort: tell, summer og plasser" codeTitle="COUNTING-SORT(A, n, k)" header={CS_HEADER} desc={CS_DESC} renderFigure={fig => <CsFig f={fig} />} figH={350} maxScale={1.2} />;
}

// 4. Radix-Sort: riktig variant, og de to feilvariantene fra lysarkene
const RX_HEADER = (ret: string, extra: string) => (
  <CallHeader
    call="RADIX-SORT(A, [[n:4]], [[d:3]])"
    rows={[
      "Input [[A:A]] = [457, 329, 451, 839], [[d:d = 3]] siffer. [[i:i]] er sifferet vi sorterer på: 1 = enere, 2 = tiere, 3 = hundrere.",
      extra,
    ]}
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
  const [v, setV] = useState("riktig");
  const cur = RX_VARIANTS.find(x => x.id === v) || RX_VARIANTS[0];
  const btn = (on: boolean) => ({ minHeight: 32, padding: "4px 10px", fontSize: 14, fontWeight: on ? 600 : 400, borderColor: on ? "var(--fg)" : undefined });
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "10px 0 0" }}>
        {RX_VARIANTS.map(x => <button key={x.id} aria-pressed={x.id === v} onClick={() => setV(x.id)} style={btn(x.id === v)}>{x.label}</button>)}
      </div>
      <Sim4 key={cur.id} steps={cur.steps} code={cur.code} title="Radix-Sort: sorter på ett siffer om gangen" codeTitle={cur.title} header={cur.header} desc={RX_DESC} renderFigure={fig => <RxFig f={fig} />} figH={290} maxScale={1.25} />
    </div>
  );
}

// 5. Bucket-Sort
const BK_HEADER = (
  <CallHeader
    call="BUCKET-SORT(A, [[n:5]])"
    rows={[
      "Input [[A:A]] = [0.78, 0.17, 0.39, 0.26, 0.72], [[n:n = 5]] tall. [[B:B]][0] … [[B:B]][4] er bøtter, hver for et område på 0,2.",
    ]}
    returns="⟨0.17, 0.26, 0.39, 0.72, 0.78⟩"
  />
);
const BK_DESC = { n: "antall bøtter", i: "element nummer i", b: "bøttenummer", key: "tall som settes inn" };
const BK_WORST_STEPS = bkSteps([0.19, 0.18, 0.17, 0.16, 0.15]);
export function SimBucket({ worst = false }: { worst?: boolean } = {}) {
  return <Sim4 key="bk" steps={worst ? BK_WORST_STEPS : BK_STEPS} code={BK_CODE} title="Bucket-Sort: fordel i bøtter, og sorter hver bøtte" codeTitle="BUCKET-SORT(A, n)" header={worst ? undefined : BK_HEADER} desc={BK_DESC} renderFigure={fig => <BkFig f={fig} />} figH={420} maxScale={1.2} />;
}
