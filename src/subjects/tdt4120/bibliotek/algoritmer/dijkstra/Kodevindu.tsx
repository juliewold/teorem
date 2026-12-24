import { PseudocodeWindow } from "../../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import type { LineNo } from "../../../../../components/lesson/PseudocodeWindow/codeLines";
import { PATH_CODE_VARS, PATH_COLORS } from "../../korteste-vei/farger";
import { DIJKSTRA_CODE } from "./pseudokode";

export function DijkstraCode({ active }: { active?: readonly LineNo[] }) {
  return <PseudocodeWindow title="Dijkstra" lines={DIJKSTRA_CODE} active={active} colors={PATH_COLORS} colorVars={PATH_CODE_VARS} />;
}
