import { HeapSimulation } from "../../trestrukturer/HaugSimulering";
import { MAX_HEAPIFY_CODE } from "../max-heapify/pseudokode";
import { EXTRACT_MAX_CODE, INSERT_CODE } from "./pseudokode";
import { extractMaxSteps, insertSteps, PRIORITY_QUEUE_EXAMPLE } from "./steg";

const INSERT = insertSteps(PRIORITY_QUEUE_EXAMPLE.keys, PRIORITY_QUEUE_EXAMPLE.newKey);
// Extract-Max starts with the heap that Insert ends with.
const { ids, keys } = INSERT[INSERT.length - 1].figure;
const EXTRACT_MAX = extractMaxSteps(ids.map(id => keys[id]));
const EXTRACT_MAX_AND_HEAPIFY = [...EXTRACT_MAX_CODE, ...MAX_HEAPIFY_CODE];

export function PriorityQueueSimulation() {
  return (
    <>
      <HeapSimulation title="Max-Heap-Insert: sett inn, og flytt oppover" steps={INSERT} code={INSERT_CODE} codeTitle="MAX-HEAP-INSERT og INCREASE-KEY" />
      <HeapSimulation title="Max-Heap-Extract-Max: ta ut det største" steps={EXTRACT_MAX} code={EXTRACT_MAX_AND_HEAPIFY} codeTitle="MAX-HEAP-EXTRACT-MAX(A)" />
    </>
  );
}
