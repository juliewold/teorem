import { useMemo } from "react";
import { RANDOMIZED_PARTITION_CODE } from "../../sortering/partition";
import { QuicksortPlayer } from "../quicksort/Avspiller";
import { partitionSteps, quicksortSteps } from "../quicksort/steg";
import { RANDOMIZED_QUICKSORT_EXAMPLES } from "./eksempler";
import { RANDOMIZED_QUICKSORT_CODE } from "./pseudokode";

export function RandomizedQuicksortSimulation({ example = "expected" }: { example?: keyof typeof RANDOMIZED_QUICKSORT_EXAMPLES }) {
  const steps = useMemo(() => {
    const { input, picks } = RANDOMIZED_QUICKSORT_EXAMPLES[example];
    return quicksortSteps(input, picks);
  }, [example]);
  return <QuicksortPlayer title="Randomized-Quicksort: Quicksort med tilfeldig pivot" steps={steps} code={RANDOMIZED_QUICKSORT_CODE} codeTitle="RANDOMIZED-QUICKSORT" />;
}

export function RandomizedPartitionSimulation() {
  const steps = useMemo(() => partitionSteps(RANDOMIZED_QUICKSORT_EXAMPLES.expected.input, RANDOMIZED_QUICKSORT_EXAMPLES.expected.picks), []);
  return <QuicksortPlayer title="Randomized-Partition: velg pivoten tilfeldig" steps={steps} code={RANDOMIZED_PARTITION_CODE} codeTitle="RANDOMIZED-PARTITION" />;
}
