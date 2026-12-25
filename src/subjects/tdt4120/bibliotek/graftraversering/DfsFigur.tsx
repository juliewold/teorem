import type { DfsView } from "./dfssteg";
import type { GraphRole } from "./farger";
import { edgeKey, transpose, type DrawnGraph } from "./graf";
import { Graph } from "./GrafFigur";
import { componentGroup } from "./komponentgruppe";

/** The graph during a DFS. `showTimes` puts d and f beside the nodes. The components have a halo, and the one that is not finished is weaker. */
export function DfsFigure({ view, graph: { nodes, edges, places, beside, width, height, radius }, showTimes = true }: { view: DfsView; graph: DrawnGraph; showTimes?: boolean }) {
  const { d, f, open } = view;
  const groups = view.components.map(component => componentGroup(component, places, { halo: true }));
  if (open) groups.push(componentGroup(open, places, { halo: true, opacity: "0.10" }));
  return (
    <Graph W={width} H={height} radius={radius} directed groups={groups}
      nodes={nodes.map(x => {
        const times: [string, GraphRole][] = [];
        if (d[x] !== undefined) times.push([`d=${d[x]}`, "d"]);
        if (f[x] !== undefined) times.push([`${times.length ? " " : ""}f=${f[x]}`, "f"]);
        return { id: x, x: places[x][0], y: places[x][1], state: view.state[x], ringU: view.u === x, ringV: view.v === x, sub: times.length && showTimes ? times : undefined, subAt: beside?.[x] };
      })}
      edges={(view.reversed ? transpose(edges) : edges).map(([u, v]) => ({ u, v, kind: view.edge === edgeKey(u, v) ? "cur" : view.edges[edgeKey(u, v)] }))} />
  );
}
