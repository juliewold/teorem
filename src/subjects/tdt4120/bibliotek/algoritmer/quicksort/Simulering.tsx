import { useMemo } from "react";
import { PARTITION_CODE } from "../../sortering/partition";
import { QuicksortPlayer } from "./Avspiller";
import { QUICKSORT_EXAMPLES } from "./eksempler";
import { QUICKSORT_CODE } from "./pseudokode";
import { partitionSteps, quicksortSteps } from "./steg";

export function QuicksortSimulation({ example = "average" }: { example?: keyof typeof QUICKSORT_EXAMPLES }) {
  const steps = useMemo(() => quicksortSteps(QUICKSORT_EXAMPLES[example]), [example]);
  return <QuicksortPlayer title="Quicksort: del rundt pivoten, og sorter hver side" steps={steps} code={QUICKSORT_CODE} codeTitle="QUICKSORT og PARTITION" />;
}

export function PartitionSimulation() {
  const steps = useMemo(() => partitionSteps(QUICKSORT_EXAMPLES.average), []);
  return <QuicksortPlayer title="Partition: del rundt pivoten" steps={steps} code={PARTITION_CODE} codeTitle="PARTITION" />;
}
