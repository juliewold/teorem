export type Activity = readonly [start: number, finish: number];

/** The eleven activities in CLRS 15.1, sorted by finish time. */
export const EXAMPLE_ACTIVITIES: readonly Activity[] = [[1, 4], [3, 5], [0, 6], [5, 7], [3, 9], [5, 9], [6, 10], [8, 11], [8, 12], [2, 14], [12, 16]];
