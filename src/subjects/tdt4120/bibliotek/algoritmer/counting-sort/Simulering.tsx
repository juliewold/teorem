import { useMemo } from "react";
import { CallHeader, ChipPlayer } from "../../sortering/Avspiller";
import { CountingSortFigure } from "./Figur";
import { COUNTING_SORT_CODE } from "./pseudokode";
import { COUNTING_SORT_EXAMPLE, countingSortSteps } from "./steg";

const HEADER = (
  <CallHeader
    call="COUNTING-SORT(A, [[n:6]], [[k:3]])"
    rows={[
      "Input [[A:A]] = [2, 0, 2, 3, 0, 1], [[n:n = 6]] tall med verdier fra 0 til [[k:k = 3]]. [[C:C]][v] er antall tall ≤ v etter summeringen. ′ merker like verdier.",
    ]}
    returns="B = ⟨0, 0′, 1, 2, 2′, 3⟩"
  />
);
const DESCRIPTIONS = { n: "antall tall", k: "øvre grense", j: "posisjon i A", C: "teller", B: "resultat" };

export function CountingSortSimulation() {
  const steps = useMemo(() => countingSortSteps(COUNTING_SORT_EXAMPLE.values, COUNTING_SORT_EXAMPLE.k), []);
  return <ChipPlayer steps={steps} code={COUNTING_SORT_CODE} title="Counting-Sort: tell, summer og plasser" codeTitle="COUNTING-SORT(A, n, k)" header={HEADER} desc={DESCRIPTIONS} renderFigure={view => <CountingSortFigure view={view} />} figH={350} maxScale={1.2} />;
}
