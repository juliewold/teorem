/** Which steps start a new round, and what to call a round on the buttons. */
export type Rounds<S> = { startsAt: (step: S) => boolean; label?: string };

/** The steps to jump to from `current`. `next` is null in the last round, and undefined means that there are no rounds. */
export function roundTargets<S>(steps: readonly S[], { startsAt }: Rounds<S>, current: number) {
  const starts = steps.flatMap((step, index) => (startsAt(step) ? [index] : []));
  if (!starts.length) return undefined;
  return {
    previous: starts.findLast(index => index < current) ?? 0,
    next: starts.find(index => index > current) ?? null,
  };
}
