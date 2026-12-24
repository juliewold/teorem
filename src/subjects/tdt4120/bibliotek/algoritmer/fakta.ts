/** What is true about an algorithm, wherever it is shown. Text can hold LaTeX between dollar signs. */
export type AlgorithmFacts = {
  /** One sentence about what the algorithm does. */
  summary: string;
  problem?: string;
  idea?: string;
  /** What the runtime and the correctness depend on. */
  requirements?: readonly string[];
  runtimes: readonly Runtime[];
  /** What the variables in the runtimes stand for. */
  variables?: string;
  correctness?: { claim: string; steps?: readonly LabelledText[] };
  properties?: readonly LabelledText[];
};
export type Runtime = { case: string; time: string; why: string };
export type LabelledText = { label?: string; text: string };
