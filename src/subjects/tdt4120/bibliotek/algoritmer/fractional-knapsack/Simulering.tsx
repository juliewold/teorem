import { GreedyPlayer } from "../../gradighet/Avspiller";
import { FractionalFigure, ItemTable } from "./Figur";
import { fractionalKnapsackSteps } from "./steg";

const ITEMS = [{ value: 32, weight: 8 }, { value: 30, weight: 12 }, { value: 45, weight: 15 }], CAPACITY = 20;
const STEPS = fractionalKnapsackSteps(ITEMS, CAPACITY);

/** The slides have no pseudocode for this one, so there is a table of the items instead. */
export function FractionalKnapsackSimulation() {
  return (
    <GreedyPlayer
      title="Fraksjonell ryggsekk: grådig etter verdi per kilo"
      intro="Hver gjenstand har en verdi og en vekt. Vi vil fylle sekken på 20 kg med størst mulig verdi, og vi kan ta en brøkdel av en gjenstand."
      steps={STEPS}
      meaning={{ rest: "ledig plass i sekken (kg)", verdi: "samlet verdi av det vi har tatt med" }}
      figureWidth={380}
      figureHeight={380}
      figure={step => <FractionalFigure items={ITEMS} capacity={CAPACITY} step={step} />}
      table={step => <ItemTable items={ITEMS} step={step} />}
    />
  );
}
