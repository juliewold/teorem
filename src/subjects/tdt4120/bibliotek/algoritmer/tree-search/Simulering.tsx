import { useState } from "react";
import { LectureFold } from "../../../../../components/lecture/LectureContent/LectureContent";
import { PseudocodeWindow } from "../../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { TreePlayer } from "../../trestrukturer/Avspiller";
import { ExampleButtons } from "../../trestrukturer/Eksempelvalg";
import { SEARCH_TREE_HEIGHT, SearchTreeFigure } from "../../trestrukturer/SoketreFigur";
import { searchTree } from "../../trestrukturer/soketre";
import { TREE_INSERT_EXAMPLE } from "../tree-insert/steg";
import { ITERATIVE_TREE_SEARCH_CODE, RECURSIVE_TREE_SEARCH_CODE } from "./pseudokode";
import { treeSearchSteps } from "./steg";

// The tree is the one that the Tree-Insert simulation builds.
const TREE = searchTree(TREE_INSERT_EXAMPLE);
const EXAMPLES = [
  { id: "found", label: "Søk etter 4 (finnes)", key: 4, steps: treeSearchSteps(TREE, 4) },
  { id: "missing", label: "Søk etter 6 (finnes ikke)", key: 6, steps: treeSearchSteps(TREE, 6) },
] as const;

export function TreeSearchSimulation() {
  const [selected, setSelected] = useState<(typeof EXAMPLES)[number]["id"]>("found");
  const { id, label, key, steps } = EXAMPLES.find(example => example.id === selected) ?? EXAMPLES[0];
  return (
    <div>
      <ExampleButtons examples={EXAMPLES} selected={id} onSelect={setSelected} />
      <TreePlayer key={id} title={`Tree-Search: ${label.toLowerCase()}`} steps={steps} code={ITERATIVE_TREE_SEARCH_CODE} codeTitle={`ITERATIVE-TREE-SEARCH(T.root, ${key})`}
        figure={view => <SearchTreeFigure view={view} />} height={SEARCH_TREE_HEIGHT}
        meanings={{ x: "noden vi står på nå", k: "nøkkelen vi leter etter" }} />
      <LectureFold title="Pseudokoden til rekursiv Tree-Search">
        <PseudocodeWindow title="TREE-SEARCH(x, k)" lines={RECURSIVE_TREE_SEARCH_CODE} fontSize={14} />
      </LectureFold>
    </div>
  );
}
