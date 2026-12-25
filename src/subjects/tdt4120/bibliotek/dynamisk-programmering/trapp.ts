// Trappen: f(n) er antall måter å gå opp n trinn med steg på 1 eller 2 trinn. f(0) = f(1) = 1.
import { VARIABLE_COLOURS, type ColourKey } from "./farger";

/** One colour for each step of the stairs, from 0 to 4. */
export const STAIR_KEYS: ColourKey[] = ["q", "p", "j", "i", "n"];
export const STAIR_COLOURS = STAIR_KEYS.map(key => VARIABLE_COLOURS[key]);

/** The call f(n), and where it is in the drawing. */
export type StairCall = { id: number; n: number; depth: number; parent: number | null; kids: readonly number[]; x: number; y: number };
/** Every call f(n) leads to when nothing is stored, in the order they are made. */
export function stairCalls(n: number): readonly StairCall[] {
  const calls: StairCall[] = [];
  let leaves = 0;
  const call = (step: number, depth: number, parent: number | null): number => {
    const id = calls.length, kids: number[] = [], node = { id, n: step, depth, parent, kids, x: 0, y: 42 + depth * 78 };
    calls.push(node);
    if (step >= 2) kids.push(call(step - 1, depth + 1, id), call(step - 2, depth + 1, id));
    node.x = kids.length ? kids.reduce((sum, kid) => sum + calls[kid].x, 0) / kids.length : 46 + 96 * leaves++;
    return id;
  };
  call(n, 0, null);
  return calls;
}
