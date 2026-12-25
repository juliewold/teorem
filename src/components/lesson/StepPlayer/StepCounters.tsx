import type { ReactNode } from "react";

/** What the algorithm has counted so far, for example comparisons. A counter can have its own colour. */
export type StepCounter = readonly [name: string, value: ReactNode, color?: string];

export function StepCounters({ counters = [] }: { counters?: readonly StepCounter[] }) {
  return (
    <div className="counters step-player-counters">
      {counters.map(([name, value, color]) => <span key={name}>{name} <b style={{ color }}>{value}</b></span>)}
    </div>
  );
}
