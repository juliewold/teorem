import { dfsWriter, type DfsOptions } from "../../graftraversering/dfssteg";
import { adjacencyOf, transpose, type DrawnGraph } from "../../graftraversering/graf";
import { node, value, type Phase } from "../../graftraversering/steg";

type Graph = Pick<DrawnGraph, "nodes" | "edges">;
const PHASES = ["DFS(G): finn sluttidene f", "Les sluttidene baklengs", "Snu alle kantene: Gᵀ", "DFS(Gᵀ) i synkende f-rekkefølge", "Hvert DFS-tre er en sterk komponent"];
const phase = (n: number): Phase => ({ n, total: PHASES.length, name: PHASES[n - 1] });
const lines = (line: string) => ({ init: [line], root: [line], skip: [line] });
const NO_NODES = [["u", "–"], ["v", "–"]] as const;

/** The first DFS gives the finishing times. The second DFS starts its trees by them, with the largest first. */
export function firstSearch(graph: Graph) {
  const writer = dfsWriter({ adjacency: adjacencyOf(graph), nodes: graph.nodes, phase: phase(1), lines: lines("S1") });
  writer.push({ line: ["S1"], heading: `Kjør DFS(${node("G")}) først`, text: `Noter hver node når den får sluttid [[f:f]]. I første DFS følger vi pilene i ${node("G")}. Tallene fra denne DFS-en tar vi med oss videre.` });
  writer.initialize();
  writer.search(graph.nodes);
  const { finished, f } = writer.run;
  return { steps: writer.steps, order: [...finished].reverse(), f };
}

type SecondSearch = Pick<DfsOptions, "root" | "skipText" | "treeDone" | "phase"> & { order: readonly string[]; f: Record<string, number> };
/** The second DFS, in Gᵀ. Each tree becomes a component. */
export const secondSearch = (graph: Graph, { order, f, ...words }: SecondSearch) => dfsWriter({
  adjacency: adjacencyOf({ nodes: graph.nodes, edges: transpose(graph.edges) }), nodes: graph.nodes, lines: lines("S3"),
  view: { reversed: true, order, firstFinish: f }, ...words,
});

export function sccSteps(graph: Graph) {
  const { steps: first, order, f } = firstSearch(graph);
  const sorted = { ...first[first.length - 1].view, u: null, v: null, at: null, d: {}, pi: {}, edges: {}, order };
  const second = secondSearch(graph, {
    order, f, phase: phase(4),
    root: (u, k) => ({
      heading: `Nytt DFS-tre: ${value("u", u)} er hvit`,
      text: `Neste i listen som ikke er besøkt er ${value("u", u)} med [[f:f]] = ${value("f", f[u])}. Derfor starter treet her. Treet blir komponent ${value(`k${k}`, `K${k}`)}. Det går bare til hvite noder, så svarte noder fra tidligere tre hoppes over.`,
    }),
    skipText: "Den er svart, altså i et tidligere tre, og derfor i en komponent vi allerede har funnet. Den telles ikke på nytt.",
    treeDone: (u, members, k) => ({
      line: ["S4"], heading: `Treet med rot ${value("u", u)} er ferdig: ${value(`k${k}`, `K${k}`)} er én sterk komponent`,
      text: `Nodene i treet er alle svarte: ${members.map(node).join(" ")}. Hver av dem kan nå ${node("roten")} i ${node("G")}, og roten kan nå dem i ${node("G")}, fordi den hadde størst [[f:f]] igjen. Derfor er de én komponent.`,
    }),
  });
  second.push({ line: ["S3"], heading: `DFS(${node("Gᵀ")}) følger listen fra første DFS`, text: "Vi går nedover listen. Ringen viser aktiv rot, og gjennomstreket betyr at noden allerede er besøkt." });
  second.initialize();
  second.search(order);

  const components = second.run.trees.map((tree, i) => `{${graph.nodes.filter(x => tree.includes(x)).map(x => value(`k${i + 1}`, x)).join(" ")}}`);
  const vars = [["time", "–"], ...NO_NODES] as const;
  second.push({ line: ["S4"], heading: `Det er ${value("list", components.length)} sterke komponenter`, text: `Komponentene er ${components.join(", ")}. Hver farge er én komponent.` }, {}, { phase: phase(5), vars });
  second.push({ line: ["S4"], heading: "DFS-skogen: ett tre per komponent", text: `Bare tre-kantene fra DFS(${node("Gᵀ")}) er tegnet. Hver rot står øverst i sitt tre, og hvert tre er én komponent.` }, {}, { phase: phase(5), vars, final: true });

  return [
    ...first,
    {
      line: [], heading: "Ferdigtidene fra første DFS er det vi tar med oss", phase: phase(2), vars: NO_NODES, view: sorted,
      text: `Vi sorterer nodene etter synkende [[f:f]]. Den som ble svart sist, får størst [[f:f]] og står først: ${order.map(x => `${node(x)} (${value("f", f[x])})`).join(" ")}.`,
    },
    {
      line: ["S2"], heading: `Snu alle kantene: ${node("Gᵀ")}`, text: "Hver kant [[u:u]] → [[v:v]] blir [[v:v]] → [[u:u]]. Nodene er de samme.", phase: phase(3), vars: NO_NODES,
      view: { ...sorted, reversed: true, mapping: transpose(graph.edges).map(([u, v]) => `${u}→${v}`) },
    },
    ...second.steps,
  ];
}
