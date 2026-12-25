import { DynamicProgrammingPlayer } from "../../dynamisk-programmering/Avspiller";
import { EXAMPLE_X, EXAMPLE_Y, LCS_VARIABLES, lcsTables } from "../../dynamisk-programmering/lcs";
import { LcsTable } from "../../dynamisk-programmering/LcsTabell";
import { PRINT_LCS_CODE } from "./pseudokode";
import { printLcsSteps } from "./steg";

const STEPS = printLcsSteps(EXAMPLE_X, EXAMPLE_Y);
const { b } = lcsTables(EXAMPLE_X, EXAMPLE_Y);

export function PrintLcsSimulation() {
  return (
    <DynamicProgrammingPlayer
      title="Print-LCS: følg pilene tilbake"
      codeTitle="PRINT-LCS"
      steps={STEPS}
      code={PRINT_LCS_CODE}
      meaning={LCS_VARIABLES}
      figureWidth={650}
      figureHeight={544}
      figure={step => <LcsTable X={EXAMPLE_X} Y={EXAMPLE_Y} step={step} b={b} />}
    />
  );
}
