import { DynamicProgrammingPlayer } from "../../dynamisk-programmering/Avspiller";
import { CallTreeFigure } from "../../dynamisk-programmering/Kalltre";
import { cutRodSteps } from "../../dynamisk-programmering/kuttrekursjon";
import { callTree, EXAMPLE_PRICES, ROD_VARIABLES } from "../../dynamisk-programmering/stavkapping";
import { CUT_ROD_CODE } from "./pseudokode";

const CALLS = callTree(EXAMPLE_PRICES.length - 1);
const STEPS = cutRodSteps(EXAMPLE_PRICES, false);

export function CutRodSimulation() {
  return (
    <DynamicProgrammingPlayer
      title="Cut-Rod: rekursjon uten lagring"
      codeTitle="CUT-ROD(p, n)"
      steps={STEPS}
      code={CUT_ROD_CODE}
      meaning={ROD_VARIABLES}
      figureWidth={520}
      figureHeight={420}
      figure={step => <CallTreeFigure step={step} calls={CALLS} prices={EXAMPLE_PRICES} />}
    />
  );
}
