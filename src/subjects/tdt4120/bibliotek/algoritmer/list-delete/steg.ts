import type { Bridge, ListStep } from "../../datastrukturer/liste";
import { branch, type StepText } from "../../datastrukturer/steg";

type NewStep = StepText & Omit<Partial<ListStep>, "rows" | "vars" | "counters"> & { k?: number };

/** Searches for k from the head, and deletes the node if it is there. The list must have at least one node. */
export function listDeleteSteps(list: readonly number[], k: number) {
  const steps: ListStep[] = [], rows = [list];
  let comparisons = 0;
  const add = ({ k: wanted, ...step }: NewStep) => {
    const keys = rows[rows.length - 1], head = keys.length ? 0 : undefined;
    steps.push({
      ...step, head, rows: [...rows],
      vars: [["L.head", head === undefined ? "NIL" : keys[head], "pointer"], ["x", step.x === undefined ? null : keys[step.x], "key"], ["k", wanted ?? null, "k"]],
      counters: [["Noder", keys.length], ["Sammenligninger", comparisons]],
    });
  };

  const search = () => {
    add({ k, line: "LS1", x: 0, heading: "x = L.head", text: `Vi leter etter ${k}. Vi starter på den første noden, ${list[0]}.` });
    for (const [x, key] of list.entries()) {
      comparisons++;
      const found = key === k;
      add({ k, line: "LS2", x, marked: found ? { at: x, kind: "key" } : undefined, heading: "while x ≠ NIL and x.key ≠ k", ...branch(!found, ["LS3", "gå til neste"], ["LS4", "return x"]),
        text: found ? `${key} er ${k}. Vi har funnet nøkkelen.` : `${key} er ikke ${k}. Vi går videre til neste node.` });
      if (found) {
        add({ k, line: "LS4", x, marked: { at: x, kind: "key" }, heading: "return x",
          text: `Vi returnerer noden ${key}. Det tok ${x + 1} ${x ? "sammenligninger" : "sammenligning"}. Nå har vi en peker til x.` });
        return x;
      }
      add({ k, line: "LS3", x: x + 1 < list.length ? x + 1 : undefined, heading: "x = x.next", text: "Pekeren følger neste-pekeren til neste node." });
    }
    add({ k, line: "LS4", heading: "return NIL", text: "Vi er forbi slutten av listen, og fant ikke nøkkelen." });
    return null;
  };
  const remove = (x: number) => {
    const prev = x > 0 ? list[x - 1] : null, next = x + 1 < list.length ? list[x + 1] : null;
    const past: Bridge[] = prev !== null && next !== null ? [{ from: x - 1, to: x + 1, side: "above" }] : [];
    const back: Bridge[] = prev !== null ? [{ from: x + 1, to: x - 1, side: "below" }] : [];
    const base = { k, x, marked: { at: x, kind: "out" as const } };
    add({ ...base, line: "LD1", heading: "if x.prev ≠ NIL", ...branch(prev !== null, ["LD2", "forbi x"], ["LD3", "head forbi x"]),
      text: prev === null ? `${k} er først i listen.` : `Vi har x, og ${k} har en forgjenger, ${prev}. Vi trenger ingen søk for å finne den.` });
    add(prev === null ? { ...base, line: "LD3", heading: "L.head = x.next", text: `Head flyttes forbi ${k}, til ${next ?? "NIL"}.` }
      : { ...base, line: "LD2", bridges: past, heading: "x.prev.next = x.next", text: next === null ? `${prev} peker ikke lenger på ${k}.` : `${prev} peker forbi ${k}, direkte til ${next}.` });
    add({ ...base, line: "LD4", bridges: past, heading: "if x.next ≠ NIL", ...branch(next !== null, ["LD5", "tilbake til forgjenger"]),
      text: next === null ? `${k} er siste node, så det finnes ingen etterfølger.` : `${k} har en etterfølger, ${next}.` });
    if (next !== null) add({ ...base, line: "LD5", bridges: [...past, ...back], heading: "x.next.prev = x.prev", text: `${next} peker tilbake på ${prev ?? "NIL"}. ${k} er ute av listen.` });
    rows.push(list.filter((_, i) => i !== x));
    add({ k, line: next === null ? "LD4" : "LD5", removed: k, heading: `${k} er fjernet`, text: `Ingen noder peker på ${k} lenger. Det er bare pekerne som er endret.` });
  };

  add({ heading: `L = ⟨${list.join(", ")}⟩`, text: `Listen fra forrige simulering. Vi søker etter ${k} og sletter noden vi fant.` });
  const x = search();
  if (x !== null) remove(x);
  return steps;
}
