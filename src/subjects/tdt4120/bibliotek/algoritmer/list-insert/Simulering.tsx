import { DataStructurePlayer } from "../../datastrukturer/Avspiller";
import { LIST, listHeight } from "../../datastrukturer/liste";
import { ListFigure } from "../../datastrukturer/Listefigur";
import { LIST_INSERT_CODE } from "./pseudokode";
import { listInsertSteps } from "./steg";

const STEPS = listInsertSteps([7, 4, 9], 16, 4), HEIGHT = listHeight(STEPS);

export function ListInsertSimulation() {
  return <DataStructurePlayer title="Dobbeltlenket liste: LIST-PREPEND og LIST-INSERT" codeTitle="Dobbeltlenket liste" steps={STEPS} code={LIST_INSERT_CODE} figureWidth={LIST.width} figureHeight={HEIGHT} figure={step => <ListFigure step={step} />} />;
}
