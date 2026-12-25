import { DynamicProgrammingPlayer } from "../../dynamisk-programmering/Avspiller";
import { EXAMPLE_X, EXAMPLE_Y, LCS_VARIABLES, lcsTables } from "../../dynamisk-programmering/lcs";
import { LcsTable } from "../../dynamisk-programmering/LcsTabell";
import { LCS_LENGTH_CODE } from "./pseudokode";
import { lcsLengthSteps } from "./steg";

const STEPS = lcsLengthSteps(EXAMPLE_X, EXAMPLE_Y);
const { b } = lcsTables(EXAMPLE_X, EXAMPLE_Y);

export function LcsLengthSimulation() {
  return (
    <DynamicProgrammingPlayer
      title="LCS-Length: fyll tabellen rad for rad"
      codeTitle="LCS-LENGTH"
      steps={STEPS}
      code={LCS_LENGTH_CODE}
      meaning={LCS_VARIABLES}
      figureWidth={650}
      figureHeight={500}
      figure={step => <LcsTable X={EXAMPLE_X} Y={EXAMPLE_Y} step={step} b={b} />}
    />
  );
}
