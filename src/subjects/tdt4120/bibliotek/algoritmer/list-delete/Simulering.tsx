import { DataStructurePlayer } from "../../datastrukturer/Avspiller";
import { LIST, listHeight } from "../../datastrukturer/liste";
import { ListFigure } from "../../datastrukturer/Listefigur";
import { LIST_DELETE_CODE } from "./pseudokode";
import { listDeleteSteps } from "./steg";

const STEPS = listDeleteSteps([9, 4, 16, 7], 16), HEIGHT = listHeight(STEPS);

export function ListDeleteSimulation() {
  return <DataStructurePlayer title="Dobbeltlenket liste: LIST-SEARCH og LIST-DELETE" codeTitle="Dobbeltlenket liste" steps={STEPS} code={LIST_DELETE_CODE} figureWidth={LIST.width} figureHeight={HEIGHT} figure={step => <ListFigure step={step} />} />;
}
