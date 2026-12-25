import { DataStructurePlayer } from "../../datastrukturer/Avspiller";
import { TableInsertFigure } from "./Figur";
import { TABLE_INSERT_CODE } from "./pseudokode";
import { tableInsertSteps } from "./steg";

const VALUES = [10, 20, 30, 40, 50, 60, 70, 80, 90], STEPS = tableInsertSteps(VALUES), WIDTH = 322, HEIGHT = 290;

export function TableInsertSimulation() {
  return <DataStructurePlayer title={`Tabelldobling: ${VALUES.length} innsettinger`} codeTitle="TABLE-INSERT" steps={STEPS} code={TABLE_INSERT_CODE} figureWidth={WIDTH} figureHeight={HEIGHT} figure={step => <TableInsertFigure step={step} width={WIDTH} height={HEIGHT} />} />;
}
