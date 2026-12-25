export type Point = [x: number, y: number];
export type Edge = [string, string];

/** The six nodes in the examples of lecture 14. */
export const SIX_NODES: Record<string, Point> = { "4": [40, 25], "5": [125, 25], "3": [20, 95], "6": [146, 85], "2": [40, 145], "1": [125, 145] };

/** The same name for an edge in both directions. */
export const edgeName = (a: string, b: string) => (a < b ? a + "|" + b : b + "|" + a);

/** A line between two nodes that starts and stops at their borders. */
export function edgeLine(p: Point, q: Point, r: number) {
  const dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy);
  return { x1: p[0] + dx / d * r, y1: p[1] + dy / d * r, x2: q[0] - dx / d * r, y2: q[1] - dy / d * r };
}
