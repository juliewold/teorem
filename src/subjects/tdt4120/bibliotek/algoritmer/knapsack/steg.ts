import { itemKey } from "../../dynamisk-programmering/farger";
import { knapsackTable, type KnapsackProblem, type KnapsackStep } from "../../dynamisk-programmering/ryggsekk";
import { copyTable, emptyTable, type Arrow, type Cell, type TableStep, type Variable } from "../../dynamisk-programmering/steg";

function titleOf(cell: Cell | null) {
  if (!cell) return "Tabellen K fylles rad for rad";
  const { i, j } = cell;
  return i === 0 ? `Rad 0: ingen gjenstander, kapasitet ${j}` : `Celle K[${i}, ${j}]: ${i === 1 ? "gjenstand 1" : `gjenstandene 1 til ${i}`}, kapasitet ${j}`;
}

export function knapsackSteps(problem: KnapsackProblem) {
  const { items, capacity } = problem, n = items.length, K = knapsackTable(problem);
  const steps: KnapsackStep[] = [], table = emptyTable(n + 1, capacity + 1);
  const add = (line: number, heading: string, text: string, { cell = null, arrows = [], vars = [], sources }: Partial<TableStep> = {}) =>
    steps.push({ line: String(line), heading, text, table: copyTable(table), cell, title: titleOf(cell), arrows, vars, sources });

  add(1, "Tabellen K er tom. Rad i gjelder gjenstandene 1 til i, og kolonne j er kapasiteten.", "Vi fyller den rad for rad, fra rad 0 og nedover.");
  add(2, `for j = 0 til ${capacity}`, "Rad 0: uten gjenstander er verdien 0 for alle kapasiteter.");
  for (let j = 0; j <= capacity; j++) {
    table[0][j] = 0;
    add(3, `K[0, ${j}] = 0`, "Ingen gjenstander gir verdi 0.", { cell: { i: 0, j }, vars: [["j", j]] });
  }
  add(4, `for i = 1 til ${n}`, "Så fyller vi rad for rad. Hver rad legger til én gjenstand.");
  items.forEach(({ weight, value }, k) => {
    const i = k + 1, above = K[k];
    add(5, `i = ${i}: gjenstand ${i} har vekt ${weight} og verdi ${value}`, `Vi går gjennom kapasitetene j = 0 til ${capacity} i rad ${i}.`, { vars: [["i", i], ["w", weight], ["v", value]] });
    for (let j = 0; j <= capacity; j++) {
      const cell = { i, j }, x = above[j], heavy = j < weight;
      const without: Arrow = { from: cell, to: { i: i - 1, j }, colour: "n" };
      const vars: Variable[] = [["i", i], ["j", j], ["w", weight], ["v", value], ["x", x]];
      add(6, `x = K[${i - 1}, ${j}] = ${x}`, `Uten gjenstand ${i} er beste verdi ${x}. Den står i raden over.`, { cell, arrows: [without], sources: [without], vars });
      add(7, `j < wᵢ: ${j} < ${weight} er ${heavy ? "sant" : "usant"}`,
        heavy ? `Gjenstand ${i} er tyngre enn kapasiteten ${j}, så den får ikke plass.` : `Gjenstand ${i} får plass, så vi regner ut verdien med den.`, { cell, arrows: [without], sources: [without], vars });
      if (heavy) {
        table[i][j] = x;
        add(8, `K[${i}, ${j}] = x = ${x}`, `Gjenstand ${i} får ikke plass, så K[${i}, ${j}] er lik raden over.`, { cell, arrows: [without], vars });
        continue;
      }
      const left = j - weight, y = above[left] + value, best = K[i][j], both: Variable[] = [...vars, ["y", y]];
      const arrows: Arrow[] = [without, { from: cell, to: { i: i - 1, j: left }, colour: itemKey(i) }];
      add(9, `y = K[${i - 1}, ${left}] + ${value} = ${above[left]} + ${value} = ${y}`,
        `Med gjenstand ${i} er kapasiteten igjen ${j} − ${weight} = ${left}. Der er verdien ${above[left]}, og vi legger til ${value}.`, { cell, arrows, sources: arrows, vars: both });
      table[i][j] = best;
      add(10, `K[${i}, ${j}] = max(${x}, ${y}) = ${best}`,
        y > x ? `${y} er større enn ${x}, så vi tar med gjenstand ${i}.` : `${x} er minst like stor som ${y}, så vi lar gjenstand ${i} ligge.`, { cell, arrows, vars: both });
    }
  });
  const best = K[n][capacity];
  add(11, `K[${n}, ${capacity}] = ${best}`, `Største verdi med alle gjenstandene og kapasitet ${capacity} er ${best}. Neste steg finner hvilke gjenstander som gir den.`, { cell: { i: n, j: capacity }, vars: [["K", best]] });
  return steps;
}
