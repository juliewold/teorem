import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { TreePlayer } from "./Avspiller";
import type { HeapStep } from "./haug";
import { HEAP_HEIGHT, HeapFigure } from "./HaugFigur";

const MEANINGS = {
  i: "plassen vi jobber med", l: "venstre barn: plass 2i", r: "høyre barn: plass 2i + 1", m: "det største av i, l og r", "A.size": "antall plasser i heapen",
  n: "kapasitet", k: "lagret verdi", key: "ny verdi som settes inn", max: "det største elementet", y: "forelderen til x",
};

/** The player for everything that runs on a heap. */
export function HeapSimulation(props: { title: string; steps: readonly HeapStep[]; code: readonly CodeLine[]; codeTitle: string }) {
  return <TreePlayer {...props} figure={view => <HeapFigure view={view} />} height={HEAP_HEIGHT} maxScale={1.2} meanings={MEANINGS} />;
}
