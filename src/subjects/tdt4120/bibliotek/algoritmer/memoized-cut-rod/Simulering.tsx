import { DynamicProgrammingPlayer } from "../../dynamisk-programmering/Avspiller";
import { CallTreeFigure } from "../../dynamisk-programmering/Kalltre";
import { cutRodSteps } from "../../dynamisk-programmering/kuttrekursjon";
import { callTree, EXAMPLE_PRICES, ROD_VARIABLES } from "../../dynamisk-programmering/stavkapping";
import { MEMOIZED_CUT_ROD_CODE } from "./pseudokode";

const CALLS = callTree(EXAMPLE_PRICES.length - 1);
const STEPS = cutRodSteps(EXAMPLE_PRICES, true);

export function MemoizedCutRodSimulation() {
  return (
    <DynamicProgrammingPlayer
      title="Cut-Rod: rekursjon med lagring"
      codeTitle="CUT-ROD(p, n) med cache"
      steps={STEPS}
      code={MEMOIZED_CUT_ROD_CODE}
      meaning={ROD_VARIABLES}
      figureWidth={700}
      figureHeight={420}
      figure={step => <CallTreeFigure step={step} calls={CALLS} prices={EXAMPLE_PRICES} />}
    />
  );
}
