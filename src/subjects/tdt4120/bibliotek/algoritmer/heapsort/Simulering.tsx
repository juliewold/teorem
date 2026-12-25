import { HeapSimulation } from "../../trestrukturer/HaugSimulering";
import { MAX_HEAPIFY_CODE } from "../max-heapify/pseudokode";
import { HEAPSORT_CODE } from "./pseudokode";
import { HEAPSORT_EXAMPLES, heapsortSteps } from "./steg";

const STEPS = { average: heapsortSteps(HEAPSORT_EXAMPLES.average), best: heapsortSteps(HEAPSORT_EXAMPLES.best) };
const CODE = [...HEAPSORT_CODE, ...MAX_HEAPIFY_CODE];

export function HeapsortSimulation({ example = "average" }: { example?: keyof typeof STEPS }) {
  return <HeapSimulation title="Heapsort: flytt det største bakerst" steps={STEPS[example]} code={CODE} codeTitle="HEAPSORT(A, n)" />;
}
