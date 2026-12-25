import { TreePlayer } from "../../trestrukturer/Avspiller";
import { WALK_HEIGHT, WalkFigure } from "../../trestrukturer/GjennomgangFigur";
import { INORDER_CODE } from "./pseudokode";
import { inorderSteps } from "./steg";

const STEPS = inorderSteps();

export function InorderSimulation() {
  return (
    <TreePlayer title="Inorder-Tree-Walk: skriv ut i sortert rekkefølge" steps={STEPS} code={INORDER_CODE} codeTitle="INORDER-TREE-WALK(x)"
      figure={view => <WalkFigure view={view} />} height={WALK_HEIGHT} meanings={{ x: "noden vi står på nå" }} />
  );
}
