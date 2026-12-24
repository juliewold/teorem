// Forelesning 8: de faste figurene. Grafene tegnes med samme komponent som i simuleringene, så noder, kanter og farger er like.
import type { ReactNode } from "react";
import { chip8, lt8, NodeVerdier, rt8, TabellBoks, txt8, type Role8 } from "./lec8-farger";
import { EX_ADJ, EX_EDGES, EX_POS, EX_V, Graph, type EdgeKind, type NodeState } from "./lec8-slide-sim";
import "./lec8.css";

const plain = (list: readonly (readonly [string, string])[]) => list.map(([u, v]) => ({ u, v }));

// Den samme grafen lagret på to måter. Kanten A → C er markert alle tre stedene.
export function GrafNabo() {
  const hi = (a: string, b: string) => a === "A" && b === "C";
  const nodes = EX_V.map(id => ({ id, x: EX_POS[id][0], y: EX_POS[id][1], tag: id === "A" ? "start" : undefined }));
  const edges = EX_EDGES.map(([u, v]) => ({ u, v, kind: hi(u, v) ? "cur" as const : undefined }));
  return (
    <div className="lec8-graph-lists">
      <Graph nodes={nodes} edges={edges} W={490} H={300} directed />
      <div>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Nabolister</div>
        {EX_V.map(a => (
          <div key={a} style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 4 }}>
            <span style={{ width: 30, height: 30, borderRadius: 999, background: "var(--line)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 600 }}>{a}</span>
            {EX_ADJ[a].length ? EX_ADJ[a].map(b => (
              <span key={b} style={{ width: 30, height: 30, borderRadius: 8, border: "2px solid var(--fg)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 600, background: hi(a, b) ? "#fef3c7" : "var(--surface)", color: hi(a, b) ? "#422006" : "var(--fg)" }}>{b}</span>
            )) : <span style={{ color: "var(--muted)" }}>–</span>}
          </div>
        ))}
        <div style={{ fontSize: 14, fontWeight: 600, margin: "10px 0 4px" }}>Nabomatrise</div>
        <TabellBoks ids={EX_V} rows={EX_V.map(a => ({ label: a, get: b => (EX_EDGES.some(([x, y]) => x === a && y === b) ? 1 : 0) }))} />
      </div>
    </div>
  );
}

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
      <div style={{ fontWeight: 600, fontSize: 15, color: `color-mix(in srgb, ${txt8(kind)} 70%, var(--fg))` }}>{navn}</div>
      <Graph nodes={nodes} edges={[{ u: "u", v: "v", kind }]} W={200} H={100} directed radius={18} />
      <div style={{ fontSize: 14, marginTop: 4 }}>{rt8(children)}</div>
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
function KoBoks({ children, role, hl }: { children: ReactNode; role: Role8; hl?: boolean }) {
  const ch = chip8(role);
  return (
    <span data-chip={role} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", minWidth: 40, height: 40, borderRadius: 8, border: "2px solid " + (hl ? ch.border : txt8(role)), background: hl ? ch.background : "var(--surface)", fontWeight: 600, fontSize: 18, color: hl ? ch.color : txt8(role) }}>{children}</span>
  );
}
function KoRad({ tittel, ut, forklaring, role }: { tittel: string; ut: string[]; forklaring: string; role: Role8 }) {
  return (
    <div className="lec8-queue-row">
      <div>
        <div style={{ fontWeight: 600, fontSize: 15, color: txt8(role) }}>{tittel}</div>
        <div style={{ fontSize: 13, color: "var(--muted)" }}>{lt8(forklaring, true)}</div>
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
  return <NodeVerdier ids={EX_V} columns={[
    { label: "BFS d", role: "d", get: x => bfs[x] },
    { label: "DFS d", role: "d", get: x => start[x] },
    { label: "DFS f", role: "f", get: x => slutt[x] },
  ]} />;
}
