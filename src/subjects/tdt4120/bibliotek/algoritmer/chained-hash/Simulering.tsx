import { DataStructurePlayer } from "../../datastrukturer/Avspiller";
import { HashFigure } from "./Figur";
import { CHAINED_HASH_CODE } from "./pseudokode";
import { chainedHashSteps } from "./steg";

const M = 5, STEPS = chainedHashSteps(M, [12, 22, 3, 9], 12), WIDTH = 300, HEIGHT = 324;

export function ChainedHashSimulation() {
  return <DataStructurePlayer title={`Hashtabell med kjeding: m = ${M}, h(k) = k mod ${M}`} codeTitle="Hashtabell med kjeding" steps={STEPS} code={CHAINED_HASH_CODE} figureWidth={WIDTH} figureHeight={HEIGHT} figure={step => <HashFigure step={step} width={WIDTH} height={HEIGHT} />} />;
}
