import { useMemo, useState, type ReactNode } from "react";
import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";
import { CallHeader, ChipPlayer } from "../../sortering/Avspiller";
import { RadixSortFigure } from "./Figur";
import { RADIX_SORT_CODE, UNSTABLE_CODE, WRONG_DIRECTION_CODE } from "./pseudokode";
import { radixSortSteps, type RadixVariant } from "./steg";

const header = (returns: string, extra: string) => (
  <CallHeader
    call="RADIX-SORT(A, [[n:4]], [[d:3]])"
    rows={[
      "Input [[A:A]] = [457, 329, 451, 839], [[d:d = 3]] siffer. [[i:i]] er sifferet vi sorterer på: 1 = enere, 2 = tiere, 3 = hundrere.",
      extra,
    ]}
    returns={returns}
  />
);
/** The correct one, and the two mistakes from the slides. */
const VARIANTS: { id: RadixVariant; label: string; title: string; code: readonly CodeLine[]; header: ReactNode }[] = [
  { id: "riktig", label: "Riktig: fra siffer 1 til 3", title: "RADIX-SORT(A, n, d)", code: RADIX_SORT_CODE, header: header("⟨329, 451, 457, 839⟩", "Like siffer skal beholde rekkefølgen fra forrige runde (stabil sortering).") },
  { id: "feil", label: "Feil: fra siffer 3 til 1", title: "RADIX-SORT (feil retning)", code: WRONG_DIRECTION_CODE, header: header("⟨451, 457, 329, 839⟩, som er feil", "Feil: vi starter med hundrere og går mot enere (for i = d downto 1).") },
  { id: "ustabil", label: "Feil: ustabil sortering", title: "RADIX-SORT (ustabil subrutine)", code: UNSTABLE_CODE, header: header("⟨329, 457, 451, 839⟩, som er feil", "Feil: subrutinen er ustabil, så like tiere snur rekkefølge i runde 2.") }
];
const DESCRIPTIONS = { i: "siffer (1 = enere)", d: "antall siffer" };

export function RadixSortSimulation() {
  const [id, setId] = useState<RadixVariant>("riktig");
  const { code, title, header } = VARIANTS.find(variant => variant.id === id)!;
  const steps = useMemo(() => radixSortSteps(id), [id]);
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "10px 0 0" }}>
        {VARIANTS.map(({ id: other, label }) => {
          const isChosen = other === id;
          return <button key={other} aria-pressed={isChosen} onClick={() => setId(other)} style={{ minHeight: 32, padding: "4px 10px", fontSize: 14, fontWeight: isChosen ? 600 : 400, borderColor: isChosen ? "var(--fg)" : undefined }}>{label}</button>;
        })}
      </div>
      {/* The key starts each variant at its first step. */}
      <ChipPlayer key={id} steps={steps} code={code} title="Radix-Sort: sorter på ett siffer om gangen" codeTitle={title} header={header} desc={DESCRIPTIONS} renderFigure={view => <RadixSortFigure view={view} />} figH={290} />
    </div>
  );
}
