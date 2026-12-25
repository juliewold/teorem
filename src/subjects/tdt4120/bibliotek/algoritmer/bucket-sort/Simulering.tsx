import { useMemo } from "react";
import { CallHeader, ChipPlayer } from "../../sortering/Avspiller";
import { BucketSortFigure } from "./Figur";
import { BUCKET_SORT_CODE } from "./pseudokode";
import { BUCKET_SORT_EXAMPLES, bucketSortSteps } from "./steg";

const HEADER = (
  <CallHeader
    call="BUCKET-SORT(A, [[n:5]])"
    rows={[
      "Input [[A:A]] = [0.78, 0.17, 0.39, 0.26, 0.72], [[n:n = 5]] tall. [[B:B]][0] … [[B:B]][4] er bøtter, hver for et område på 0,2.",
    ]}
    returns="⟨0.17, 0.26, 0.39, 0.72, 0.78⟩"
  />
);
const DESCRIPTIONS = { n: "antall bøtter", i: "element nummer i", b: "bøttenummer", key: "tall som settes inn" };

export function BucketSortSimulation({ example = "average" }: { example?: keyof typeof BUCKET_SORT_EXAMPLES }) {
  const steps = useMemo(() => bucketSortSteps(BUCKET_SORT_EXAMPLES[example]), [example]);
  return <ChipPlayer steps={steps} code={BUCKET_SORT_CODE} title="Bucket-Sort: fordel i bøtter, og sorter hver bøtte" codeTitle="BUCKET-SORT(A, n)" header={example === "average" && HEADER} desc={DESCRIPTIONS} renderFigure={view => <BucketSortFigure view={view} />} figH={420} maxScale={1.2} />;
}
