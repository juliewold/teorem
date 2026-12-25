import { PseudocodeWindow } from "../../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import type { LineNo, NextLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";
import { INSERTION_SORT_CODE } from "./pseudokode";

export function InsertionSortCode({ active, next }: { active?: readonly LineNo[]; next?: readonly NextLine[] }) {
  return <PseudocodeWindow title="Insertion-Sort" lines={INSERTION_SORT_CODE} active={active} next={next} />;
}
