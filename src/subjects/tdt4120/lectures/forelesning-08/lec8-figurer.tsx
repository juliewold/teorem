// Forelesning 8: de faste figurene. Grafene tegnes med samme komponent som i simuleringene, så noder, kanter og farger er like.
import type { ReactNode } from "react";
import { EXAMPLE_GRAPH } from "../../bibliotek/graftraversering/eksempelgraf";
import { chip, textColour, type EdgeKind, type GraphRole } from "../../bibliotek/graftraversering/farger";
import type { NodeState } from "../../bibliotek/graftraversering/graf";
import { Graph } from "../../bibliotek/graftraversering/GrafFigur";
import { NodeValues } from "../../bibliotek/graftraversering/Paneler";
import { pageText, stepText } from "../../bibliotek/graftraversering/tekst";
import "./lec8.css";

const plain = (list: readonly (readonly [string, string])[]) => list.map(([u, v]) => ({ u, v }));

// Rettet og urettet: samme fire noder. Pilen viser hvilken vei kanten kan brukes.
export function RettetUrettet() {
  const nodes = [{ id: "a", x: 50, y: 50 }, { id: "b", x: 190, y: 50 }, { id: "c", x: 190, y: 170 }, { id: "d", x: 50, y: 170 }];
  const edges = plain([["a", "b"], ["b", "c"], ["c", "d"], ["d", "a"]]);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12, alignItems: "start", margin: "8px 0" }}>
      <div>
        <Graph nodes={nodes} edges={edges} W={240} H={220} directed />
        <div className="small muted" style={{ textAlign: "center" }}>Rettet: pilen viser vei.</div>
      </div>
      <div>
        <Graph nodes={nodes} edges={edges} W={240} H={220} />
        <div className="small muted" style={{ textAlign: "center" }}>Urettet: ingen pil. Går begge veier.</div>
      </div>
    </div>
  );
}

// De fire kanttypene i DFS. Fargen på kanten er den samme som i simuleringen.
function KantEksempel({ kind, vState, navn, children }: { kind: Exclude<EdgeKind, "cur" | "plain">; vState: NodeState; navn: string; children: string }) {
  const nodes = [
    { id: "u", x: 40, y: 50, state: "g" as const, ringU: true },
    { id: "v", x: 150, y: 50, state: vState, ringV: true },
  ];
  return (
    <div style={{ border: "1px solid var(--line)", borderRadius: 12, padding: "8px 10px", background: "var(--surface)" }}>
      <div style={{ fontWeight: 600, fontSize: 15, color: `color-mix(in srgb, ${textColour(kind)} 70%, var(--fg))` }}>{navn}</div>
      <Graph nodes={nodes} edges={[{ u: "u", v: "v", kind }]} W={200} H={100} directed radius={18} />
      <div style={{ fontSize: 14, marginTop: 4 }}>{pageText(children)}</div>
    </div>
  );
}
export function Kanttyper() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 10 }}>
      <KantEksempel kind="tree" vState="w" navn="Tre-kant">{"[[v:$v$]] er hvit. Vi går dit, og kanten blir en del av DFS-skogen."}</KantEksempel>
      <KantEksempel kind="back" vState="g" navn="Bakoverkant">{"[[v:$v$]] er grå, altså på kallstakken. Kanten lager en sykel."}</KantEksempel>
      <KantEksempel kind="fwd" vState="b" navn="Forover-kant">{"[[v:$v$]] er svart, og $d[v] > d[u]$. Den er en ferdig etterkommer av $u$."}</KantEksempel>
      <KantEksempel kind="cross" vState="b" navn="Kryss-kant">{"[[v:$v$]] er svart, og $d[v] < d[u]$. Den ble ferdig i en tidligere gren."}</KantEksempel>
    </div>
  );
}

// De tre nodene a, b, c kan nå hverandre i ring, så de er én sterk komponent. d kan bare nås, ikke nå tilbake.
export function SterkKomponent() {
  const ring = [{ id: "a", x: 60, y: 50 }, { id: "b", x: 170, y: 50 }, { id: "c", x: 115, y: 130 }];
  return (
    <div style={{ maxWidth: 360, margin: "6px auto 0" }}>
      <Graph nodes={[...ring, { id: "d", x: 290, y: 130 }]} edges={plain([["a", "b"], ["b", "c"], ["c", "a"], ["c", "d"]])} W={360} H={190} directed groups={[{ pts: ring, color: "#16a34a" }]} />
    </div>
  );
}

// ---------- Tre køer med de samme elementene: FIFO, LIFO og prioritetskø ----------
// Elementene A, B, C settes inn i samme rekkefølge. Den som tas ut først, er bestemt av datastrukturen.
const KO_PRI: Record<string, number> = { A: 3, B: 1, C: 2 };
function KoBoks({ children, role, hl }: { children: ReactNode; role: GraphRole; hl?: boolean }) {
  const ch = chip(role);
  return (
    <span data-chip={role} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", minWidth: 40, height: 40, borderRadius: 8, border: "2px solid " + (hl ? ch.border : textColour(role)), background: hl ? ch.background : "var(--surface)", fontWeight: 600, fontSize: 18, color: hl ? ch.color : textColour(role) }}>{children}</span>
  );
}
function KoRad({ tittel, ut, forklaring, role }: { tittel: string; ut: string[]; forklaring: string; role: GraphRole }) {
  return (
    <div className="lec8-queue-row">
      <div>
        <div style={{ fontWeight: 600, fontSize: 15, color: textColour(role) }}>{tittel}</div>
        <div style={{ fontSize: 13, color: "var(--muted)" }}>{stepText(forklaring, true)}</div>
      </div>
      <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
        <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600, marginRight: 2 }}>inn</span>
        {["A", "B", "C"].map(x => <KoBoks key={x} role={role}>{x}</KoBoks>)}
      </div>
      <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
        <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600, marginRight: 2 }}>ut</span>
        {ut.map((x, k) => <KoBoks key={x} role={role} hl={k === 0}>{x}</KoBoks>)}
      </div>
    </div>
  );
}
export function TreKoer() {
  return (
    <div style={{ display: "grid", gap: 8, margin: "10px 0" }}>
      <KoRad tittel="FIFO-kø (BFS)" role="Q" ut={["A", "B", "C"]} forklaring="først inn, først ut" />
      <KoRad tittel="LIFO-stakk (DFS)" role="S" ut={["C", "B", "A"]} forklaring="sist inn, først ut" />
      <KoRad tittel="Prioritetskø (H9)" role="p" ut={Object.keys(KO_PRI).sort((a, b) => KO_PRI[a] - KO_PRI[b])} forklaring="lavest prioritet ut: A = {{p:3}}, B = {{p:1}}, C = {{p:2}}" />
    </div>
  );
}

// Avstand i BFS mot klokkeslett i DFS, med start i A. Fargene er de samme som i simuleringene.
export function AvstandMotTid() {
  const bfs: Record<string, string | number> = { A: 0, B: 1, C: 1, D: 2, E: 1, F: "∞" };
  const start: Record<string, number> = { A: 1, B: 2, C: 3, D: 4, E: 8, F: 11 };
  const slutt: Record<string, number> = { A: 10, B: 7, C: 6, D: 5, E: 9, F: 12 };
  return <NodeValues ids={EXAMPLE_GRAPH.nodes} columns={[
    { label: "BFS d", role: "d", get: x => bfs[x] },
    { label: "DFS d", role: "d", get: x => start[x] },
    { label: "DFS f", role: "f", get: x => slutt[x] },
  ]} />;
}
