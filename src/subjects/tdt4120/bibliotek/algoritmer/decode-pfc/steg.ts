import type { HuffmanTree } from "../../gradighet/huffmantre";
import type { GreedyStep, Variable } from "../../gradighet/steg";

/** `i` is the bit that is read, `node` is where we are, `edge` is the edge we followed, and `printed` is the message so far. */
export type DecodeStep = GreedyStep & { i: number; node: string | null; edge: readonly [from: string, to: string] | null; printed: string };

/** Reads one bit at a time from the root, and prints a character at every leaf. The bits must be codes from the tree. */
export function decodeSteps({ nodes, root }: HuffmanTree, bits: string) {
  const steps: DecodeStep[] = [];
  const label = (name: string) => (nodes[name].kids ? `sum ${nodes[name].frequency}` : `${name} (${nodes[name].frequency})`);
  const variables = (i: number, bit: string, x: string, character: string, role = "tegn"): Variable[] => [["i", i], ["C[i]", bit, "C"], ["x", label(x)], ["tegn", character, role]];
  let printed = "", x = root;
  const add = (i: number, step: Pick<GreedyStep, "line" | "heading" | "text">, edge: DecodeStep["edge"] = null) => steps.push({
    ...step, i, node: x, edge, printed, vars: variables(i, bits[i - 1] ?? "–", x, printed.at(-1) ?? "–"), counters: [["Biter lest", i], ["Tegn skrevet", printed.length]],
  });

  add(0, { line: "1", heading: `Start i roten: {{x:${label(root)}}}. Vi leser bitene fra venstre`, text: "{{C:0}} går til venstre, {{C:1}} til høyre. Ved et blad har vi et tegn." });
  [...bits].forEach((bit, k) => {
    const from = x, kids = nodes[from].kids;
    if (!kids) return;
    x = kids[Number(bit)];
    const edge = [from, x] as const, leaf = !nodes[x].kids, right = bit === "1";
    add(k + 1, {
      line: ["2", "3", right ? "5" : "4"], heading: `Bit {{pi:${k + 1}}} er {{C:${bit}}}: følg kanten [[C:${right ? "høyre" : "venstre"}]]`,
      text: leaf ? `Fra {{x:${label(from)}}} til bladet [[tegn:${x}]].` : `Fra {{x:${label(from)}}} til {{x:${label(x)}}}.`,
    }, edge);
    if (!leaf) return;
    printed += x;
    add(k + 1, { line: ["6", "7", "8"], heading: `Blad: skriv ut [[tegn:${x}]]`, text: "Neste bit starter fra roten igjen." }, edge);
    x = root;
  });
  steps.push({
    final: true, i: bits.length, node: null, edge: null, printed, vars: variables(bits.length, "–", root, [...printed].join(" "), "ok"),
    heading: `Meldingen er [[ok:${printed}]]`, text: "Ingen skilletegn trengs, fordi ingen kode er begynnelsen på en annen.",
    counters: [["Biter lest", bits.length], ["Tegn skrevet", printed.length]],
  });
  return steps;
}
