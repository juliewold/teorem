import { DynamicProgrammingPlayer } from "../../dynamisk-programmering/Avspiller";
import { EXAMPLE_KNAPSACK, KNAPSACK_VARIABLES } from "../../dynamisk-programmering/ryggsekk";
import { KnapsackTable } from "../../dynamisk-programmering/Ryggsekktabell";
import { TABLE, TABLE_HEIGHT } from "../../dynamisk-programmering/ryggsekktabellmaal";
import { KNAPSACK_CODE } from "./pseudokode";
import { knapsackSteps } from "./steg";

const STEPS = knapsackSteps(EXAMPLE_KNAPSACK);

export function KnapsackSimulation() {
  return (
    <DynamicProgrammingPlayer
      title="Knapsack: fyll tabellen rad for rad"
      codeTitle="Knapsack′"
      steps={STEPS}
      code={KNAPSACK_CODE}
      meaning={KNAPSACK_VARIABLES}
      figureWidth={TABLE.width}
      figureHeight={TABLE_HEIGHT}
      figure={step => <KnapsackTable step={step} />}
    />
  );
}
