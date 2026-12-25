import type { DfsView } from "../../graftraversering/dfssteg";
import { chip } from "../../graftraversering/farger";
import { Graph } from "../../graftraversering/GrafFigur";
import { componentGroup } from "../../graftraversering/komponentgruppe";
import { ItemRow, NodeValues } from "../../graftraversering/Paneler";
import { FOREST_PLACES } from "./eksempler";

/** The DFS forest: only the tree edges of the second DFS. Each component is a group. */
export function ForestFigure({ view }: { view: DfsView }) {
  return (
    <Graph W={390} H={290} directed
      nodes={Object.entries(FOREST_PLACES).map(([id, [x, y]]) => ({ id, x, y, state: "b" }))}
      edges={Object.keys(view.edges).filter(key => view.edges[key] === "tree").map(key => { const [u, v] = key.split(">"); return { u, v, kind: "tree" }; })}
      groups={view.components.map(component => componentGroup(component, FOREST_PLACES))} />
  );
}

// Rekkefølgen fra første DFS, synlig i alle steg. Aktiv rot er ringet, og besøkte noder er gjennomstreket.
function RootOrder({ view, order }: { view: DfsView; order: readonly string[] }) {
  const live = view.at !== null;
  const { border, background } = chip("u");
  return (
    <div style={{ border: "1px solid var(--line)", borderRadius: 12, padding: "8px 10px", display: "grid", gap: 6 }}>
      <div style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600 }}>Rekkefølge etter synkende ferdigtid (fra første DFS)</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
        {order.map((x, i) => {
          const active = live && view.at === i;
          // Aktiv rot er grå mens treet pågår, men den er ikke krysset ut før vi går videre.
          const visited = live && !active && view.state[x] !== "w";
          return (
            <span key={x} data-aktiv={active ? "ja" : undefined} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", minWidth: 48, padding: "4px 6px", borderRadius: 8, border: "2px solid " + (active ? border : "var(--line)"), background: active ? background : "var(--surface)", opacity: visited ? 0.4 : 1, textDecoration: visited ? "line-through" : "none", fontWeight: 600 }}>
              <span style={{ fontSize: 16 }}>{x}</span>
              <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600, textDecoration: "none" }}>f={(view.firstFinish ?? view.f)[x]}</span>
            </span>
          );
        })}
      </div>
      {live ? <div style={{ fontSize: 12, color: "var(--muted)" }}>Den aktive roten er ringet. Gjennomstreket betyr allerede besøkt, så den starter ikke et nytt tre.</div> : null}
    </div>
  );
}

/** Below the graph: what the first DFS gave, the edges of Gᵀ, and then the components that are found. */
export function SccProgress({ view }: { view: DfsView }) {
  const { order, mapping, firstFinish, finished, f, open, components } = view;
  if (!order) return null;
  const roots = <RootOrder view={view} order={order} />;
  if (mapping) return <>{roots}<ItemRow title="Kantene i Gᵀ" items={mapping} role="cross" empty="" /></>;
  if (!firstFinish) return <><ItemRow title="Svart i denne rekkefølgen (stigende f)" items={finished.map(x => `${x} (${f[x]})`)} role="f" empty="" />{roots}</>;
  return <>
    {roots}
    {open ? <ItemRow title={`Pågående tre: K${open.number}`} items={open.members} role="list" empty="" /> : null}
    <ItemRow title="Funnet så langt" items={components.map(({ number, members }) => `K${number}: ${members.join(", ")}`)} role="list" empty="Ingen komponenter ennå" />
  </>;
}

export function SccValues({ view: { d, f, pi, firstFinish }, nodes }: { view: DfsView; nodes: readonly string[] }) {
  const graph = firstFinish ? "Gᵀ" : "G";
  return <NodeValues ids={nodes} columns={[
    ...(firstFinish ? [{ label: "f fra 1. DFS", role: "f" as const, get: (x: string) => firstFinish[x] }] : []),
    { label: `d i ${graph}`, role: "d", get: x => d[x] ?? "–" },
    { label: `f i ${graph}`, role: "f", get: x => f[x] ?? "–" },
    { label: "π", role: "pi", get: x => pi[x] ?? "–" },
  ]} />;
}
