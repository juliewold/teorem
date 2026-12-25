import { DynamicProgrammingPlayer } from "../../dynamisk-programmering/Avspiller";
import { EXAMPLE_KNAPSACK, KNAPSACK_VARIABLES } from "../../dynamisk-programmering/ryggsekk";
import { KnapsackTable } from "../../dynamisk-programmering/Ryggsekktabell";
import { TABLE, TABLE_AND_SACK_HEIGHT } from "../../dynamisk-programmering/ryggsekktabellmaal";
import { KNAPSACK_ITEMS_CODE } from "./pseudokode";
import { knapsackItemsSteps } from "./steg";

const STEPS = knapsackItemsSteps(EXAMPLE_KNAPSACK);

export function KnapsackItemsSimulation() {
  return (
    <DynamicProgrammingPlayer
      title="Hent ut gjenstandene: gå bakover i tabellen"
      codeTitle="HENT-UT"
      steps={STEPS}
      code={KNAPSACK_ITEMS_CODE}
      meaning={KNAPSACK_VARIABLES}
      figureWidth={TABLE.width}
      figureHeight={TABLE_AND_SACK_HEIGHT}
      figure={step => <KnapsackTable step={step} />}
    />
  );
}
