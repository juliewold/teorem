import { DynamicProgrammingPlayer } from "../../dynamisk-programmering/Avspiller";
import { EXAMPLE_PRICES, ROD_VARIABLES } from "../../dynamisk-programmering/stavkapping";
import { ROD_TABLES } from "../../dynamisk-programmering/stavtabellmaal";
import { BottomUpFigure } from "./Figur";
import { BOTTOM_UP_CUT_ROD_CODE } from "./pseudokode";
import { bottomUpCutRodSteps } from "./steg";

const STEPS = bottomUpCutRodSteps(EXAMPLE_PRICES);

export function BottomUpCutRodSimulation() {
  return (
    <DynamicProgrammingPlayer
      title="Bottom-Up-Cut-Rod: fra korte til lange staver"
      codeTitle="BOTTOM-UP-CUT-ROD(p, n)"
      steps={STEPS}
      code={BOTTOM_UP_CUT_ROD_CODE}
      meaning={ROD_VARIABLES}
      figureWidth={ROD_TABLES.width}
      figureHeight={ROD_TABLES.height}
      figure={step => <BottomUpFigure step={step} prices={EXAMPLE_PRICES} />}
    />
  );
}
