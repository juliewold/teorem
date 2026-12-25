import { wayTo, type HuffmanTree } from "../../gradighet/huffmantre";
import type { GreedyStep } from "../../gradighet/steg";

/** `made` are the nodes so far, `queue` the trees in Q, `strong` a node with a thick line, `roles` the colours of the nodes, and `path` the way to a character. */
export type HuffmanStep = GreedyStep & {
  made: readonly string[]; queue: readonly string[]; strong?: string; roles: Readonly<Record<string, string | undefined>>; path?: readonly string[];
  /** The codes are below the leaves when the tree is finished. */
  codes: boolean; formula?: string;
  /** One column for each character. The first value in a row is what the row shows. */
  table?: readonly (readonly (string | number)[])[];
};

/** Builds the tree one merge at a time, reads the codes, and adds up the number of bits. */
export function huffmanSteps(tree: HuffmanTree) {
  const { nodes, root, merges } = tree, characters = Object.keys(nodes).filter(name => !nodes[name].kids), n = characters.length;
  const steps: HuffmanStep[] = [], made = [...characters];
  const frequency = (name: string) => nodes[name].frequency, label = (name: string) => `${name} = ${frequency(name)}`;
  const queueText = (queue: readonly string[]) => queue.map(label).join("   ");
  let codes = false;
  const add = ({ queue = [], ...step }: Partial<HuffmanStep> & Pick<GreedyStep, "heading" | "text">) =>
    steps.push({ vars: [], roles: {}, ...step, queue, counters: [["Trær i køen", queue.length]], made: [...made], codes });

  const cost = "Bit totalt = Σ (frekvens · kodelengde)", [{ before: all }] = merges;
  add({ heading: "Vi vil gi hvert tegn en kode, så teksten blir kortest mulig", text: "Kodelengden er dybden i treet. Sjeldne tegn skal stå dypt.", formula: cost });
  add({ line: "1", vars: [["n", n]], heading: `Antall tegn: {{n:${n}}}`, text: `Frekvensene: ${characters.map(name => `{{tegn:${label(name)}}}`).join(" ")}` });
  add({ line: "2", vars: [["Q", queueText(all)]], queue: all, heading: "[[Q:Q]]: alle tegnene, sortert på frekvens", text: "Minst frekvens står først." });

  merges.forEach(({ x, y, z, before, after }, k) => {
    const withoutX = before.slice(1), rest = before.slice(2);
    add({ line: ["3", "4"], vars: [["i", k + 1], ["Q", queueText(before)]], queue: before, heading: `Sammenslåing {{pi:${k + 1}}}: ny node [[z:z]]`, text: "Vi tar de to minste trærne ut av køen." });
    add({ line: "5", vars: [["x", label(x)], ["Q", queueText(withoutX)]], queue: withoutX, strong: x, roles: { [x]: "x" },
      heading: `[[x:x]] = Extract-Min([[Q:Q]]) = {{x:${label(x)}}}`, text: "Minst frekvens. Den blir venstre barn." });
    add({ line: "6", vars: [["x", label(x)], ["y", label(y)], ["Q", queueText(rest)]], queue: rest, strong: y, roles: { [x]: "x", [y]: "y" },
      heading: `[[y:y]] = Extract-Min([[Q:Q]]) = {{y:${label(y)}}}`, text: "Nest minst. Den blir høyre barn." });
    made.push(z);
    add({ line: ["7", "8"], vars: [["x", label(x)], ["y", label(y)], ["z.freq", frequency(z), "z"]], queue: rest, roles: { [x]: "x", [y]: "y", [z]: "z" },
      heading: `Ny node [[z:z]] får barna {{x:${x}}} (venstre) og {{y:${y}}} (høyre)`, text: `[[z:z.freq]] = {{x:${frequency(x)}}} + {{y:${frequency(y)}}} = {{z:${frequency(z)}}}` });
    add({ line: "9", vars: [["Q", queueText(after)]], queue: after, roles: { [z]: "z" },
      heading: `Sett {{z:${label(z)}}} tilbake i køen`, text: `Køen: ${after.map(name => `{{${name === z ? "z" : "Q"}:${label(name)}}}`).join(" ")}` });
  });

  codes = true;
  const finished = { strong: root, roles: { [root]: "ok" } };
  add({ ...finished, line: "10", queue: [root], heading: `Det er ett tre igjen: roten har frekvens [[ok:${frequency(root)}]]`, text: "Summen av frekvensene til alle tegnene." });

  const code = Object.fromEntries(characters.map(name => [name, wayTo(tree, name)]));
  const shortestFirst = [...characters].sort((a, b) => code[a].bits.length - code[b].bits.length || nodes[a].slot - nodes[b].slot);
  for (const name of shortestFirst) add({ path: code[name].path, heading: `Kode for [[tegn:${name}]]: [[C:${code[name].bits}]]`, text: `Gå fra roten til [[tegn:${name}]]: {{C:0}} er venstre, {{C:1}} er høyre.` });

  const row = (title: string, valueOf: (name: string) => string | number) => [title, ...characters.map(valueOf)];
  const length = (name: string) => code[name].bits.length, bits = (name: string) => frequency(name) * length(name);
  const names = row("", name => name), frequencies = row("Frekvens", frequency), lengths = row("Kodelengde", length);
  add({ heading: "Alle kodene", text: "Ingen kode er begynnelsen på en annen.", table: [names, frequencies, row("Kode", name => code[name].bits), lengths] });
  add({ heading: "Kostnad: frekvens · kodelengde for hvert tegn", text: "Hvert tegn bidrar med frekvensen ganger antall bit i koden.", formula: cost });
  add({ heading: "Sett inn tallene for hvert tegn", text: "Ett produkt per tegn, så legger vi dem sammen.", table: [names, frequencies, lengths, row("Bit", name => `${frequency(name)} · ${length(name)} = ${bits(name)}`)] });
  const total = characters.reduce((sum, name) => sum + bits(name), 0), fixed = Math.ceil(Math.log2(n));
  add({ ...finished, final: true, heading: `Summen er [[ok:${total} bit]]`, text: `Med fast lengde (${fixed} bit per tegn) hadde vi brukt {{t:${fixed * frequency(root)}}} bit.`, formula: `${characters.map(bits).join(" + ")} = [[ok:${total}]]` });
  return steps;
}
