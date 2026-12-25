import { PseudocodeWindow } from "../../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import type { CodeLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";
import { CODE_WINDOW, codeColours } from "../../sortering/farger";
import { PARTITION_CODE } from "../../sortering/partition";

const COLOURS = codeColours("p", "q", "r", "i", "j", "x", "A");

export function QuicksortCode({ code, title, active }: { code: readonly CodeLine[]; title: string; active: readonly string[] }) {
  return <PseudocodeWindow lines={code} active={active} title={title} colors={COLOURS} colorVars={CODE_WINDOW} fontSize="clamp(11px, 2.4vw, 13px)" lineHeight={1.35} />;
}

export function PartitionCode({ active = [] }: { active?: readonly string[] }) {
  return <QuicksortCode code={PARTITION_CODE} title="PARTITION" active={active} />;
}
