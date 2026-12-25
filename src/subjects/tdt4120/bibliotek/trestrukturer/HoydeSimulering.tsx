import { Label } from "../visninger/Brikker";
import { chipStep, type ChipStep } from "../visninger/brikkesteg";
import { TreePlayer } from "./Avspiller";
import { edgesOf, layoutOf, searchTree, type SearchTree } from "./soketre";
import { TreeEdge, TreeNode } from "./Trenode";

const SORTED = searchTree([1, 2, 3, 4, 5]), BALANCED = searchTree([3, 1, 4, 2, 5]);
const NODE = 44, TOP = 70, WIDTH = 340;

/** The longest path in each tree. It is empty until the step where it is explained. */
type Paths = { sorted?: readonly number[]; balanced?: readonly number[] };
const LONGEST = { sorted: [1, 2, 3, 4, 5], balanced: [3, 1, 2] };
const STEPS: ChipStep<Paths>[] = [
  { heading: "Høyde = lengste vei fra roten", text: "To søketrær med samme 5 nøkler. Venstre: satt inn i sortert rekkefølge. Høyre: satt inn i balansert rekkefølge.", figure: {} },
  { heading: "h = 4", text: "Venstre tre er en kjede. Den lengste veien går gjennom alle nodene, med 4 kanter. Søk kan ta 5 steg.", vars: [["h", 4, "k"] as const], figure: { sorted: LONGEST.sorted } },
  { heading: "h = 2", text: "Høyre tre har lengste vei 3 → 1 → 2, med 2 kanter. Søk tar høyst 3 steg.", vars: [["h", 2, "k"] as const], figure: LONGEST },
  { final: true, heading: "Høyst h + 1 noder", text: "Et søk kan stoppe allerede ved roten. Lengste søkevei er lineær i et kjedeformet tre og logaritmisk i et balansert tre.", figure: LONGEST },
].map(step => chipStep<Paths>(step));

function Tree({ tree, left, path = [], title }: { tree: SearchTree; left: number; path?: readonly number[]; title: string }) {
  const { places, height } = layoutOf(tree);
  const at = (key: number) => ({ x: left + 26 + places[key].x * (WIDTH - 52), y: TOP + places[key].depth * 70 });
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: WIDTH, height: 400 }}>
      <Label x={left + WIDTH / 2} y={TOP - 36} text={`${title}: høyde ${height}`} col="var(--muted)" fs={14} w={WIDTH} />
      <svg width={WIDTH} height={400} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {edgesOf(tree).map(([parent, child]) => (
          <TreeEdge key={child} from={{ x: at(parent).x, y: at(parent).y + NODE / 2 }} to={{ x: at(child).x, y: at(child).y - NODE / 2 }} onPath={path.includes(parent) && path.includes(child)} />
        ))}
      </svg>
      {Object.keys(tree.nodes).map(Number).map(key => <TreeNode key={key} {...at(key)} size={NODE} role="t" text={String(key)} fs={17} />)}
    </div>
  );
}

/** The same keys give a high or a low tree, depending on the order they are inserted in. */
export function HeightSimulation() {
  return (
    <TreePlayer title="Høyde: sortert mot balansert" steps={STEPS} height={400} meanings={{ h: "høyden: antall kanter på lengste vei" }}
      figure={({ sorted, balanced }) => (
        <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 400 }}>
          <Tree tree={SORTED} left={0} path={sorted} title="Sortert innsetting" />
          <Tree tree={BALANCED} left={360} path={balanced} title="Balansert innsetting" />
        </div>
      )} />
  );
}
