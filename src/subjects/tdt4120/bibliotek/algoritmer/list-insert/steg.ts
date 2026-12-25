import type { ListStep } from "../../datastrukturer/liste";
import { branch, type StepText } from "../../datastrukturer/steg";

type NewStep = StepText & Omit<Partial<ListStep>, "rows" | "vars" | "counters"> & { xKey?: number; yKey?: number; pointers?: number };

/** Puts the keys first in an empty list, one at a time, and then `x` after the node with key `y`, which must be there. */
export function listInsertSteps(prepended: readonly number[], x: number, y: number) {
  const steps: ListStep[] = [], rows: number[][] = [[]];
  // Telleren «Pekere endret» følger ikke alle linjene. Se docs/fag/tdt4120-kjente-feil.md.
  const add = ({ xKey, yKey, pointers = 0, ...step }: NewStep) => {
    const list = rows[rows.length - 1];
    steps.push({
      ...step, rows: [...rows],
      vars: [["L.head", step.head === undefined ? "NIL" : list[step.head], "pointer"], ["x", xKey ?? null, "key"], ["y", yKey ?? null, "pointer"]],
      counters: [["Noder", list.length + (step.added === undefined ? 0 : 1)], ["Pekere endret", pointers]],
    });
  };

  const prepend = (key: number) => {
    const old = rows[rows.length - 1], first = old.length ? old[0] : null;
    rows.push([key, ...old]);
    // L.head peker på den gamle første noden til siste linje.
    const base = { xKey: key, marked: { at: 0, kind: "key" as const }, head: first === null ? undefined : 1 }, before = { ...base, firstPrevMissing: true };
    add({ ...before, line: "LP1", heading: "x.next = L.head",
      text: first === null ? `[[vkey:x]] = ${key}. Listen er tom, så x.next er NIL.` : `[[vkey:x]] = ${key} peker på den gamle første noden, ${first}.` });
    add({ ...before, line: "LP2", heading: "x.prev = NIL", text: `${key} er første node, så den har ingen forgjenger.` });
    add({ ...before, line: "LP3", heading: "if L.head ≠ NIL", ...branch(first !== null, ["LP4", "oppdater gammel første"], ["LP5", "L.head = x"]),
      text: first === null ? "Det finnes ingen gammel første node å oppdatere." : `Listen har en gammel første node, ${first}.` });
    if (first !== null) add({ ...base, line: "LP4", heading: "L.head.prev = x", text: `Den gamle første noden, ${first}, får ${key} som forgjenger.` });
    add({ ...base, head: 0, line: "LP5", heading: "L.head = x", text: `L.head peker nå på ${key}, som er den nye første noden.` });
  };

  const insert = () => {
    const list = rows[rows.length - 1], at = list.indexOf(y), end = list.length, next = at + 1 < end ? list[at + 1] : null;
    const base = { head: 0, y: at, added: x, xKey: x, yKey: y };
    add({ ...base, line: "LI1", bridges: next === null ? [] : [{ from: end, to: at + 1, side: "below" }], heading: "x.next = y.next",
      text: next === null ? `${x}.next får NIL, fordi ${y} er siste node.` : `${x}.next får ${next}, som var etter ${y}. Pekeren er ny, og ${y} endres ikke ennå.` });
    add({ ...base, line: "LI2", bridges: [{ from: end, to: at, side: "above" }], pointers: 1, heading: "x.prev = y", text: `${x} peker bakover på ${y}.` });
    add({ ...base, line: "LI3", pointers: 2, heading: "if y.next ≠ NIL", ...branch(next !== null, ["LI4", "oppdater etterfølger"], ["LI5", "y.next = x"]),
      text: next === null ? `${y} er siste node. Det finnes ingen etterfølger å oppdatere.` : `${y} har en etterfølger, ${next}.` });
    if (next !== null) add({ ...base, line: "LI4", bridges: [{ from: at + 1, to: end, side: "above" }], pointers: 3, heading: "y.next.prev = x", text: `${next} får ${x} som forgjenger.` });
    rows.push([...list.slice(0, at + 1), x, ...list.slice(at + 1)]);
    add({ line: "LI5", head: 0, marked: { at: at + 1, kind: "key" }, y: at, x: at + 1, xKey: x, yKey: y, pointers: next === null ? 3 : 4, heading: `${y}.next = ${x}`,
      text: `${y} peker nå på ${x}, og ${x} er mellom ${y} og ${next ?? "NIL"}. ${next === null ? "Tre" : "Fire"} pekere er endret.` });
  };

  add({ heading: "L.head = NIL", text: "Listen er tom. NIL betyr at det ikke finnes noen node." });
  prepended.forEach(prepend);
  insert();
  return steps;
}
