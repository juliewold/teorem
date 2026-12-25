import { DataStructurePlayer } from "../../datastrukturer/Avspiller";
import { StackFigure } from "./Figur";
import { STACK_CODE } from "./pseudokode";
import { stackSteps } from "./steg";

const STEPS = stackSteps(4, [4, 9, 2, "pop", 6, 1, 7, "pop"]);

export function StackSimulation() {
  return <DataStructurePlayer title="Stakk: PUSH og POP (LIFO)" codeTitle="Stakk" steps={STEPS} code={STACK_CODE} figureWidth={300} figureHeight={292} figure={step => <StackFigure step={step} />} />;
}
