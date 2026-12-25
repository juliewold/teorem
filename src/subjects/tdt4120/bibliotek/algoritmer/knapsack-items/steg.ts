import { itemKey } from "../../dynamisk-programmering/farger";
import { knapsackTable, type KnapsackProblem, type KnapsackStep } from "../../dynamisk-programmering/ryggsekk";
import type { Arrow, Cell, Variable } from "../../dynamisk-programmering/steg";

/** Goes from the last cell and up. An item is chosen when the value changes without it. */
export function knapsackItemsSteps(problem: KnapsackProblem) {
  const { items, capacity } = problem, n = items.length, K = knapsackTable(problem);
  const steps: KnapsackStep[] = [], arrows: Arrow[] = [], chosen: number[] = [];
  let weight = 0, value = 0;
  const add = (line: string, heading: string, text: string, cell: Cell, vars: readonly Variable[], source?: Arrow) => steps.push({
    line, heading, text, table: K, cell, title: `Hent ut: celle K[${cell.i}, ${cell.j}], kapasitet ${cell.j}`,
    arrows: source ? [...arrows, source] : [...arrows], sources: source && [source], vars, chosen: [...chosen],
  });
  let j = capacity;
  add("t1", `i = ${n}, j = ${j}`, `Vi starter nederst til høyre: alle gjenstandene og kapasitet ${capacity}.`, { i: n, j }, [["i", n], ["j", j]]);
  for (let i = n; i > 0; i--) {
    const cell = { i, j }, vars: Variable[] = [["i", i], ["j", j]], item = items[i - 1], same = K[i][j] === K[i - 1][j];
    add("t2", `i = ${i} > 0`, `Vi ser på gjenstand ${i}.`, cell, vars);
    add("t3", `K[${i}, ${j}] = ${K[i][j]}, K[${i - 1}, ${j}] = ${K[i - 1][j]}: ${same ? "like" : "ulike"}`,
      same ? `Samme verdi uten gjenstand ${i}. Vi lar den ligge og går til raden over.` : `Verdien endres, så gjenstand ${i} må være med.`,
      cell, vars, { from: cell, to: { i: i - 1, j }, colour: "n" });
    if (!same) {
      const left = j - item.weight;
      chosen.push(i);
      weight += item.weight;
      value += item.value;
      arrows.push({ from: cell, to: { i: i - 1, j: left }, colour: itemKey(i) });
      add("t4", `gjenstand ${i} er med (vekt ${item.weight}, verdi ${item.value})`, `Vi legger den i ryggsekken. Nå er vekten ${weight} og verdien ${value}.`, cell, vars);
      add("t5", `j = ${j} − ${item.weight} = ${left}`, `Kapasiteten som er igjen, er ${left}.`, { i: i - 1, j: left }, [["j", left]]);
      j = left;
    }
    add("t6", `i = ${i - 1}`, i > 1 ? "Vi går til raden over." : "Ingen gjenstander igjen å vurdere.", { i: i - 1, j }, [["i", i - 1]]);
  }
  steps.push({
    line: "t2", heading: `ferdig: ${chosen.length ? `gjenstand ${[...chosen].reverse().join(" og ")}` : "ingen gjenstander"}`,
    text: `Vekt ${weight} av ${capacity} og verdi ${value}. Det er K[${n}, ${capacity}] = ${K[n][capacity]}.`,
    table: K, cell: null, title: "Ferdig: de valgte gjenstandene", arrows, vars: [], chosen,
  });
  return steps;
}
