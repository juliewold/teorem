import { useState } from "react";
import { LectureFold } from "../../../../../components/lecture/LectureContent/LectureContent";
import { TreePlayer } from "../../trestrukturer/Avspiller";
import { ExampleButtons } from "../../trestrukturer/Eksempelvalg";
import { WALK_ROOT } from "../../trestrukturer/gjennomgang";
import { WALK_HEIGHT, WalkFigure } from "../../trestrukturer/GjennomgangFigur";
import { TREE_MINIMUM_CODE, TREE_SUCCESSOR_CODE } from "./pseudokode";
import { treeMinimumSteps, treeSuccessorSteps } from "./steg";

const EXAMPLES = [
  { id: "minimum", label: "Tree-Minimum fra roten", steps: treeMinimumSteps(WALK_ROOT), code: TREE_MINIMUM_CODE, codeTitle: "TREE-MINIMUM(x)" },
  { id: "successor", label: "Tree-Successor av 3", steps: treeSuccessorSteps(3), code: TREE_SUCCESSOR_CODE, codeTitle: "TREE-SUCCESSOR(x)" },
] as const;
type Example = (typeof EXAMPLES)[number]["id"];

/** Without an example, the student chooses one. */
export function TreeNeighboursSimulation({ example }: { example?: Example }) {
  const [selected, setSelected] = useState<Example>("minimum");
  const { id, label, steps, code, codeTitle } = EXAMPLES.find(({ id }) => id === (example ?? selected)) ?? EXAMPLES[0];
  return (
    <div>
      {!example && <ExampleButtons examples={EXAMPLES} selected={id} onSelect={setSelected} />}
      <TreePlayer key={id} title={label} steps={steps} code={code} codeTitle={codeTitle} figure={view => <WalkFigure view={view} />} height={WALK_HEIGHT}
        meanings={{ x: "noden vi står på nå", y: "forelderen til x" }} />
      {!example && (
        <LectureFold title="Eksempel: maksimum og forgjenger i samme tre">
          <p>Tree-Maximum fra roten følger høyre barn: 4 → 6 → 7. Node 7 har ikke høyre barn, så svaret er 7.</p>
          <p>Tree-Predecessor fra 5: node 5 har ikke noe venstre deltre. Gå opp fra 5 til 6 (fra venstre), og videre til 4 (fra høyre). Svaret er 4.</p>
        </LectureFold>
      )}
    </div>
  );
}
