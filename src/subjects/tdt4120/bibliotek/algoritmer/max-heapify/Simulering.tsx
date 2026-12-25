import { HeapSimulation } from "../../trestrukturer/HaugSimulering";
import { MAX_HEAPIFY_CODE } from "./pseudokode";
import { MAX_HEAPIFY_EXAMPLES, maxHeapifySteps } from "./steg";

const STEPS = { worst: maxHeapifySteps(MAX_HEAPIFY_EXAMPLES.worst), best: maxHeapifySteps(MAX_HEAPIFY_EXAMPLES.best) };

export function MaxHeapifySimulation({ example = "worst" }: { example?: keyof typeof STEPS }) {
  return <HeapSimulation title="Max-Heapify: la verdien synke til riktig plass" steps={STEPS[example]} code={MAX_HEAPIFY_CODE} codeTitle="MAX-HEAPIFY(A, i)" />;
}
