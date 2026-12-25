import { PATH_COLORS } from "../../korteste-vei/farger";
import { ShortestPathFigure, type DrawnGraph } from "../../korteste-vei/GrafFigur";
import { Chips } from "../../korteste-vei/Paneler";
import { showNumber } from "../../korteste-vei/tekst";
import type { DijkstraStep } from "./kjoring";
import "./dijkstra.css";

export function DijkstraFigure({ step: { d, pi, S, u, relaxed }, graph }: { step: DijkstraStep; graph: DrawnGraph }) {
  return <ShortestPathFigure graph={graph} d={d} pi={pi} finished={S} u={u} v={relaxed?.v} />;
}

/** Q with the lowest d first, so the first node is the next one out, and S in the order the nodes were extracted. */
export function DijkstraSets({ step: { Q, S, d }, finished = true }: { step: DijkstraStep; finished?: boolean }) {
  const byPriority = Q.toSorted((a, b) => (d[a] === d[b] ? 0 : d[a] - d[b]));
  return (
    <>
      <Chips label="Q (minst d først)" items={byPriority.map(node => `${node}=${showNumber(d[node])}`)} color={PATH_COLORS.Q} hot={[0]} />
      {Q.length > 0 && <div className="small muted dijkstra-queue-note">Første node (markert) er neste uttak. Visningen viser prioritet.</div>}
      <Chips label={finished ? "S (ferdige)" : "S (tatt ut)"} items={S} color={PATH_COLORS.S} />
    </>
  );
}
