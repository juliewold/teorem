import { itemRole } from "../../gradighet/farger";
import { countWord, type GreedyStep } from "../../gradighet/steg";

export type FractionalItem = { value: number; weight: number };
/** `order` is the numbers of the items, sorted from the second step. `taken[i]` is how many kg we have of item i + 1. `current` is the item we look at. */
export type FractionalStep = GreedyStep & { order: readonly number[]; taken: readonly number[]; value: number; current?: number };

const round = (x: number, digits: number) => String(Number(x.toFixed(digits))).replace(".", ",");

export function fractionalKnapsackSteps(items: readonly FractionalItem[], capacity: number) {
  const steps: FractionalStep[] = [], taken = items.map(() => 0);
  const unitPrice = (item: number) => items[item - 1].value / items[item - 1].weight;
  let order = items.map((_, i) => i + 1), rest = capacity, total = 0;
  const add = (step: Omit<FractionalStep, "order" | "taken" | "value" | "vars">) =>
    steps.push({ ...step, order, taken: [...taken], value: total, vars: [["rest", rest], ["verdi", total, step.final ? "ok" : "verdi"]] });

  add({ heading: `${countWord(items.length)} gjenstander og en sekk på {{rest:${capacity}}} kg`, text: "Hver gjenstand har en verdi og en vekt. Vi kan ta en brøkdel av en gjenstand." });
  order = [...order].sort((a, b) => unitPrice(b) - unitPrice(a));
  add({
    heading: `Sorter etter verdi per kilo: ${order.map((item, k) => `[[${itemRole(item)}:${item}]] ({{${itemRole(item)}:${round(unitPrice(item), 1)}}}${k ? "" : " kr/kg"})`).join(", ")}`,
    text: "Den grådige regelen: ta først det som gir mest verdi per kilo.",
  });
  for (const item of order) {
    if (rest === 0) break;
    const { value, weight } = items[item - 1], role = itemRole(item), amount = Math.min(weight, rest), whole = amount === weight;
    add({
      current: item, heading: `Passer [[${role}:gjenstand ${item}]]? {{${role}:${weight}}} kg ≤ {{rest:${rest}}} kg`, answer: whole ? "[[ok:Ja]]" : "[[bad:Nei]]",
      text: whole ? "Vi tar hele gjenstanden." : `Vi tar bare det som får plass: {{${role}:${amount}}} av {{${role}:${weight}}} kg.`,
    });
    const share = amount / weight, gain = Number((share * value).toFixed(2));
    taken[item - 1] = amount;
    rest -= amount;
    total = Number((total + gain).toFixed(2));
    add(whole
      ? { heading: `Tatt hele [[${role}:gjenstand ${item}]]: verdi {{verdi:${round(total, 2)}}}`, text: `Ledig plass: {{rest:${rest}}} kg.` }
      : {
        heading: `Tatt {{${role}:${amount}}} av {{${role}:${weight}}} kg av [[${role}:gjenstand ${item}]]: verdi {{verdi:${round(total, 2)}}}`,
        text: `Brøken {{${role}:${amount}}}/{{${role}:${weight}}} = {{${role}:${round(share, 2)}}} gir {{${role}:${round(share, 2)}}} · {{${role}:${value}}} = {{verdi:${round(gain, 2)}}} kr.`,
      });
  }
  const left = order.filter(item => taken[item - 1] === 0);
  add({
    final: true, heading: `Størst mulig verdi: [[ok:${round(total, 2)} kr]]`,
    text: left.length ? `${left.map((item, k) => `[[${itemRole(item)}:${k ? "gjenstand" : "Gjenstand"} ${item}]]`).join(" og ")} får ingen plass.` : "Alle gjenstandene er brukt.",
  });
  return steps;
}
