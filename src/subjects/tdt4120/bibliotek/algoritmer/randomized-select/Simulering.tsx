import { useMemo } from "react";
import { CallHeader, ChipPlayer } from "../../sortering/Avspiller";
import { RandomizedSelectFigure } from "./Figur";
import { RANDOMIZED_SELECT_CODE } from "./pseudokode";
import { RANDOMIZED_SELECT_EXAMPLES, randomizedSelectSteps } from "./steg";

const HEADER = (
  <CallHeader
    call="RS(A, [[p:1]], [[r:5]], [[i:4]])"
    rows={[
      "Input [[A:A]] = [5, 2, 4, 1, 3]. [[i:i = 4]]: det 4. minste tallet. [[p:p = 1]] og [[r:r = 5]] avgrenser A[p..r].",
    ]}
    returns="4, verdien i A som er det 4. minste tallet"
  />
);
const DESCRIPTIONS = { p: "venstre grense", r: "høyre grense", i: "rang vi vil ha", q: "pivotens plass", k: "pivotens rang i A[p..r]", x: "pivot", j: "løper over A[p..r]" };

export function RandomizedSelectSimulation({ example = "expected" }: { example?: keyof typeof RANDOMIZED_SELECT_EXAMPLES }) {
  const steps = useMemo(() => {
    const { values, rank, picks } = RANDOMIZED_SELECT_EXAMPLES[example];
    return randomizedSelectSteps(values, rank, picks);
  }, [example]);
  return <ChipPlayer steps={steps} code={RANDOMIZED_SELECT_CODE} title="Randomized-Select: let videre i én side" codeTitle="RS(A, p, r, i)" header={example === "expected" && HEADER} desc={DESCRIPTIONS} renderFigure={view => <RandomizedSelectFigure view={view} />} figH={262} />;
}
