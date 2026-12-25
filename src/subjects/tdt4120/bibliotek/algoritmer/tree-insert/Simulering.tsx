import { TreePlayer } from "../../trestrukturer/Avspiller";
import { SEARCH_TREE_HEIGHT, SearchTreeFigure } from "../../trestrukturer/SoketreFigur";
import { TREE_INSERT_CODE } from "./pseudokode";
import { TREE_INSERT_EXAMPLE, treeInsertSteps } from "./steg";

const STEPS = treeInsertSteps(TREE_INSERT_EXAMPLE);

export function TreeInsertSimulation() {
  return (
    <TreePlayer title="Tree-Insert: følg én sti ned, og sett inn" steps={STEPS} code={TREE_INSERT_CODE} codeTitle="TREE-INSERT(T, z)"
      figure={view => <SearchTreeFigure view={view} />} height={SEARCH_TREE_HEIGHT}
      meanings={{ z: "nøkkelen som settes inn nå", x: "noden vi står på nå", y: "forelderen til x" }} />
  );
}
