import { HeapSimulation } from "../../trestrukturer/HaugSimulering";
import { MAX_HEAPIFY_CODE } from "../max-heapify/pseudokode";
import { BUILD_MAX_HEAP_CODE } from "./pseudokode";
import { buildMaxHeapSteps } from "./steg";

const STEPS = buildMaxHeapSteps([4, 1, 3, 14, 7]);
const CODE = [...BUILD_MAX_HEAP_CODE, ...MAX_HEAPIFY_CODE];

export function BuildMaxHeapSimulation() {
  return <HeapSimulation title="Build-Max-Heap: bygg heapen nedenfra" steps={STEPS} code={CODE} codeTitle="BUILD-MAX-HEAP(A, n)" />;
}
