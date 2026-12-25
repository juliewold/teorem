import { DataStructurePlayer } from "../../datastrukturer/Avspiller";
import { QueueFigure } from "./Figur";
import { QUEUE_CODE } from "./pseudokode";
import { queueSteps } from "./steg";

const STEPS = queueSteps([3, 5, "dequeue", 7, 9, "dequeue", 11]);

export function QueueSimulation() {
  return <DataStructurePlayer title="Sirkulær kø: ENQUEUE og DEQUEUE" codeTitle="Sirkulær kø" steps={STEPS} code={QUEUE_CODE} figureWidth={330} figureHeight={540} figure={step => <QueueFigure step={step} />} />;
}
