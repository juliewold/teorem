// Forelesning 5: statiske figurer for trebegreper (E3, E4) og representasjon med pekere.
// Dette er illustrasjoner, ikke simuleringer. Tregrafikken er laget for bred skjerm: tre og minneoppsett står
// ved siden av hverandre, og smale skjermer legger dem under hverandre (flex-wrap).
// Ingen piler: pekerne vises med samme farge som noden de peker på, slik at ingen etiketter overlapper.
import type { ReactNode } from "react";

const LINE = "#94a3b8";
const C = {
  forelder: "#92400e",
  barn: "#0891b2",
  lov: "#16a34a",
  intern: "#2563eb",
  dybde: "#ea580c",
  rot: "#c026d3",
  venstre: "#0891b2",
  hoyre: "#ea580c",
};
const RING = {
  rot: { bg: "rgba(192, 38, 211, 0.16)", bd: C.rot, col: "var(--v-k)" },
  forelder: { bg: "rgba(146, 64, 14, 0.14)", bd: C.forelder, col: "var(--v-p)" },
  barn: { bg: "rgba(8, 145, 178, 0.16)", bd: C.barn, col: "var(--v-q)" },
  lov: { bg: "rgba(22, 163, 74, 0.18)", bd: C.lov, col: "var(--v-r)" },
  intern: { bg: "rgba(37, 99, 235, 0.16)", bd: C.intern, col: "var(--v-i)" },
  dybde: { bg: "rgba(234, 88, 12, 0.18)", bd: C.dybde, col: "var(--l5-bytt, #b43c0a)" },
};

// Ett lite tre, med ulike markeringer. hl: node -> farge. edgeHl: kanter som er uthevet.
type Point = readonly [x: number, y: number];
type Ring = { bg: string; bd: string; col: string };
type Pair = readonly [string, string];
const NODES: Record<string, Point> = { A: [130, 34], B: [70, 110], C: [190, 110], D: [36, 186], E: [104, 186], F: [190, 186] };
const EDGES: Pair[] = [["A", "B"], ["A", "C"], ["B", "D"], ["B", "E"], ["C", "F"]];

function SmallTree({ hl = {}, edgeHl = [], labels = {} }: { hl?: Record<string, Ring>; edgeHl?: readonly Pair[]; labels?: Record<string, string> }) {
  return (
    <svg viewBox="0 0 260 220" width="100%" style={{ maxWidth: 190, display: "block", margin: "0 auto" }} role="img">
      {EDGES.map(([a, b]) => {
        const on = edgeHl.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
        return <line key={a + b} x1={NODES[a][0]} y1={NODES[a][1] + 22} x2={NODES[b][0]} y2={NODES[b][1] - 22} stroke={on ? "#0891b2" : LINE} strokeWidth={on ? 4 : 2} />;
      })}
      {Object.entries(NODES).map(([k, [x, y]]) => {
        const r = hl[k];
        return (
          <g key={k} opacity={r ? 1 : 0.45}>
            <circle cx={x} cy={y} r={22} fill={r ? r.bg : "var(--surface)"} stroke={r ? r.bd : LINE} strokeWidth={3} />
            <text x={x} y={y + 7} textAnchor="middle" fontSize="18" fontWeight="600" fill={r ? r.col : "var(--fg)"}>{k}</text>
          </g>
        );
      })}
      {Object.entries(labels).map(([k, t]) => (
        <text key={"l" + k} x={NODES[k][0] + 30} y={NODES[k][1] + 6} fontSize="16" fontWeight="600" fill={RING.dybde.col}>{t}</text>
      ))}
    </svg>
  );
}

// Kompakt begrepskort: tittel, en mini-figur, og én setning.
function Kort({ tittel, farge, children, tekst }: { tittel: string; farge: string; children: ReactNode; tekst: string }) {
  return (
    <figure style={{ margin: 0, border: "1px solid var(--line)", borderRadius: 10, padding: "8px 8px 10px", background: "var(--surface)", display: "flex", flexDirection: "column", gap: 4 }} className="trebegrep-kort">
      <figcaption style={{ fontWeight: 600, color: farge }}>{tittel}</figcaption>
      {children}
      <p style={{ margin: 0 }}>{tekst}</p>
    </figure>
  );
}

export function TreeConcepts() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 10, margin: "10px 0" }}>
      <Kort tittel="Rot" farge={RING.rot.col} tekst="Noden uten forelder.">
        <SmallTree hl={{ A: RING.rot }} />
      </Kort>
      <Kort tittel="Forelder og barn" farge={RING.forelder.col} tekst="B er forelder til D og E.">
        <SmallTree hl={{ B: RING.forelder, D: RING.barn, E: RING.barn }} edgeHl={[["B", "D"], ["B", "E"]]} />
      </Kort>
      <Kort tittel="Løv" farge={RING.lov.col} tekst="Noder uten barn.">
        <SmallTree hl={{ D: RING.lov, E: RING.lov, F: RING.lov }} />
      </Kort>
      <Kort tittel="Intern node" farge={RING.intern.col} tekst="Noder med minst ett barn.">
        <SmallTree hl={{ A: RING.intern, B: RING.intern, C: RING.intern }} />
      </Kort>
      <Kort tittel="Deltre" farge={RING.intern.col} tekst="En node og alt under den.">
        <SmallTree hl={{ B: RING.intern, D: RING.intern, E: RING.intern }} edgeHl={[["B", "D"], ["B", "E"]]} />
      </Kort>
      <Kort tittel="Dybde" farge={RING.dybde.col} tekst="Antall kanter fra roten.">
        <SmallTree hl={{ F: RING.dybde }} labels={{ A: "0", B: "1", C: "1", D: "2", E: "2", F: "2" }} />
      </Kort>
      <Kort tittel="Høyde" farge={RING.barn.col} tekst="Største dybde i treet.">
        <SmallTree hl={{ A: RING.barn, B: RING.barn, D: RING.barn }} edgeHl={[["A", "B"], ["B", "D"]]} />
      </Kort>
    </div>
  );
}

// Ett tre med nummererte noder, for binærtre mot komplett binærtre.
type Tree = { noder: Record<number, Point>; kanter: readonly (readonly [number, number])[]; merke: Record<string, { bg: string; bd: string }> };
function Tre({ noder, kanter, merke }: Tree) {
  return (
    <svg viewBox="0 0 240 180" width="100%" style={{ maxWidth: 260, display: "block" }} role="img">
      {kanter.map(([a, b], k) => (
        <line key={k} x1={noder[a][0]} y1={noder[a][1] + 18} x2={noder[b][0]} y2={noder[b][1] - 18} stroke={LINE} strokeWidth={2} />
      ))}
      {Object.entries(noder).map(([k, [x, y]]) => (
        <g key={k}>
          <circle cx={x} cy={y} r={18} fill={merke[k] ? merke[k].bg : "var(--surface)"} stroke={merke[k] ? merke[k].bd : LINE} strokeWidth={2.5} />
          <text x={x} y={y + 6} textAnchor="middle" fontSize="15" fontWeight="600" fill="var(--fg)">{k}</text>
        </g>
      ))}
    </svg>
  );
}

export function BinaryCompare() {
  const ikke: Tree = {
    noder: { 1: [120, 26], 2: [60, 90], 3: [180, 90], 4: [30, 156], 5: [90, 156], 6: [180, 156] },
    kanter: [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6]],
    merke: { 3: { bg: "rgba(234, 88, 12, 0.18)", bd: C.dybde } }
  };
  const komp: Tree = {
    noder: { 1: [120, 26], 2: [60, 90], 3: [180, 90], 4: [30, 156], 5: [90, 156], 6: [150, 156] },
    kanter: [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6]],
    merke: { 6: { bg: "rgba(22, 163, 74, 0.18)", bd: C.lov } }
  };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "flex-start", margin: "10px 0" }}>
      <div style={{ flex: "1 1 260px", minWidth: 0 }}>
        <Tre noder={ikke.noder} kanter={ikke.kanter} merke={ikke.merke} />
        <p style={{ margin: "4px 0" }}><b>Binærtre, ikke komplett.</b> Node 3 mangler venstre barn, men har høyre barn 6. Hullet er ikke til høyre.</p>
      </div>
      <div style={{ flex: "1 1 260px", minWidth: 0 }}>
        <Tre noder={komp.noder} kanter={komp.kanter} merke={komp.merke} />
        <p style={{ margin: "4px 0" }}><b>Komplett binærtre.</b> Alle nivåene er fulle, bortsett fra det siste, som er fylt fra venstre. Her mangler bare plass 7 nederst til høyre.</p>
      </div>
    </div>
  );
}

// Pekerrecords i HTML: én boks per node. Pekere har samme farge som noden de peker på.
function Post({ navn, farge, felt }: { navn: string; farge: string; felt: readonly (readonly [label: string, value: string | number, color?: string])[] }) {
  return (
    <div style={{ border: `2px solid ${farge}`, borderRadius: 8, background: "var(--surface)", minWidth: 130, flex: "0 0 auto", overflow: "hidden" }}>
      <div style={{ padding: "4px 8px", fontWeight: 600, color: farge, borderBottom: `1px solid ${farge}` }}>{navn}</div>
      {felt.map(([lab, val, hi], j) => (
        <div key={j} style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "3px 8px", fontSize: 15, borderBottom: j < felt.length - 1 ? "1px solid var(--line)" : "none" }}>
          <span style={{ color: "var(--muted)" }}>{lab}</span>
          <b style={{ color: hi ?? "var(--fg)" }}>{val}</b>
        </div>
      ))}
    </div>
  );
}

const RC = { 5: "var(--v-k)", 3: "var(--v-q)", 8: "var(--l5-x, #be185d)" };

export function PointerRepresentation() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "flex-start", margin: "10px 0" }}>
      <div style={{ flex: "1 1 240px", maxWidth: 300 }}>
        <p style={{ margin: "0 0 4px", color: "var(--muted)", fontWeight: 600 }}>Treet</p>
        <svg viewBox="0 0 240 150" width="100%" style={{ display: "block" }} role="img">
          <line x1={120} y1={40} x2={70} y2={100} stroke={LINE} strokeWidth={2} />
          <line x1={120} y1={40} x2={170} y2={100} stroke={LINE} strokeWidth={2} />
          <circle cx={120} cy={28} r={20} fill="rgba(192, 38, 211, 0.16)" stroke={RC[5]} strokeWidth={3} />
          <text x={120} y={34} textAnchor="middle" fontSize="16" fontWeight="600" fill={RC[5]}>5</text>
          <circle cx={70} cy={112} r={20} fill="rgba(8, 145, 178, 0.16)" stroke={RC[3]} strokeWidth={3} />
          <text x={70} y={118} textAnchor="middle" fontSize="16" fontWeight="600" fill={RC[3]}>3</text>
          <circle cx={170} cy={112} r={20} fill="rgba(219, 39, 119, 0.16)" stroke={RC[8]} strokeWidth={3} />
          <text x={170} y={118} textAnchor="middle" fontSize="16" fontWeight="600" fill={RC[8]}>8</text>
        </svg>
      </div>
      <div style={{ flex: "1 1 280px", minWidth: 0 }}>
        <p style={{ margin: "0 0 4px", color: "var(--muted)", fontWeight: 600 }}>Nodene i minnet. Pekerne har fargen til noden de peker på</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "flex-start" }}>
          <Post navn="node 5" farge={RC[5]} felt={[["nøkkel", 5], ["forelder", "NIL"], ["venstre", 3, RC[3]], ["høyre", 8, RC[8]]]} />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Post navn="node 3" farge={RC[3]} felt={[["nøkkel", 3], ["forelder", 5], ["venstre", "NIL"], ["høyre", "NIL"]]} />
            <Post navn="node 8" farge={RC[8]} felt={[["nøkkel", 8], ["forelder", 5], ["venstre", "NIL"], ["høyre", "NIL"]]} />
          </div>
        </div>
        <p style={{ margin: "6px 0 0" }}>NIL betyr at pekeren ikke peker på noe. I et binærtre har hver node to barnepekere.</p>
      </div>
    </div>
  );
}

// Første barn og neste søsken (E3). Treet har en node med tre barn, og pekerne gjør det mulig å gå gjennom dem.
export function FirstChildNextSibling() {
  const RCF = { A: "var(--v-k)", B: "var(--v-q)", C: "var(--l5-x, #be185d)", D: "var(--v-r)" };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "flex-start", margin: "10px 0" }}>
      <div style={{ flex: "1 1 240px", maxWidth: 300 }}>
        <p style={{ margin: "0 0 4px", color: "var(--muted)", fontWeight: 600 }}>Treet: A har tre barn</p>
        <svg viewBox="0 0 240 130" width="100%" style={{ display: "block" }} role="img">
          <line x1={120} y1={36} x2={44} y2={96} stroke={LINE} strokeWidth={2} />
          <line x1={120} y1={36} x2={120} y2={96} stroke={LINE} strokeWidth={2} />
          <line x1={120} y1={36} x2={196} y2={96} stroke={LINE} strokeWidth={2} />
          <circle cx={120} cy={26} r={18} fill="rgba(192, 38, 211, 0.16)" stroke={RCF.A} strokeWidth={3} /><text x={120} y={32} textAnchor="middle" fontSize="15" fontWeight="600" fill={RCF.A}>A</text>
          <circle cx={44} cy={106} r={18} fill="rgba(8, 145, 178, 0.16)" stroke={RCF.B} strokeWidth={3} /><text x={44} y={112} textAnchor="middle" fontSize="15" fontWeight="600" fill={RCF.B}>B</text>
          <circle cx={120} cy={106} r={18} fill="rgba(219, 39, 119, 0.16)" stroke={RCF.C} strokeWidth={3} /><text x={120} y={112} textAnchor="middle" fontSize="15" fontWeight="600" fill={RCF.C}>C</text>
          <circle cx={196} cy={106} r={18} fill="rgba(22, 163, 74, 0.18)" stroke={RCF.D} strokeWidth={3} /><text x={196} y={112} textAnchor="middle" fontSize="15" fontWeight="600" fill={RCF.D}>D</text>
        </svg>
      </div>
      <div style={{ flex: "1 1 280px", minWidth: 0 }}>
        <p style={{ margin: "0 0 4px", color: "var(--muted)", fontWeight: 600 }}>Nodene i minnet: to pekere, uansett antall barn</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <Post navn="A" farge={RCF.A} felt={[["første barn", "B", RCF.B], ["neste søsken", "NIL"]]} />
          <Post navn="B" farge={RCF.B} felt={[["første barn", "NIL"], ["neste søsken", "C", RCF.C]]} />
          <Post navn="C" farge={RCF.C} felt={[["første barn", "NIL"], ["neste søsken", "D", RCF.D]]} />
          <Post navn="D" farge={RCF.D} felt={[["første barn", "NIL"], ["neste søsken", "NIL"]]} />
        </div>
        <p style={{ margin: "6px 0 0" }}>Barna til A finner vi ved å starte på første barn og følge neste søsken: B, C, deretter D.</p>
      </div>
    </div>
  );
}

// Binær-søketre-egenskapen: venstre deltre er blått, høyre deltre er oransje. Nøklene er ⟨5, 3, 8, 1, 4⟩.
export function BstProperty() {
  const N: Record<number, Point> = { 5: [150, 30], 3: [90, 110], 8: [230, 110], 1: [50, 190], 4: [130, 190] };
  const E: readonly (readonly [number, number])[] = [[5, 3], [5, 8], [3, 1], [3, 4]];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", margin: "10px 0" }}>
      <svg viewBox="0 0 280 220" width="100%" style={{ maxWidth: 300, display: "block", flex: "0 0 auto" }} role="img">
        <rect x={20} y={76} width={150} height={140} rx={14} fill="rgba(8, 145, 178, 0.10)" stroke={C.venstre} strokeWidth={2} strokeDasharray="6 4" />
        <rect x={200} y={76} width={70} height={60} rx={14} fill="rgba(234, 88, 12, 0.10)" stroke={C.hoyre} strokeWidth={2} strokeDasharray="6 4" />
        {E.map(([a, b], k) => (
          <line key={k} x1={N[a][0]} y1={N[a][1] + 18} x2={N[b][0]} y2={N[b][1] - 18} stroke={LINE} strokeWidth={2} />
        ))}
        {Object.entries(N).map(([k, [x, y]]) => {
          const farge = Number(k) === 5 ? C.rot : Number(k) < 5 ? C.venstre : C.hoyre;
          return (
            <g key={k}>
              <circle cx={x} cy={y} r={18} fill="var(--surface)" stroke={farge} strokeWidth={3} />
              <text x={x} y={y + 6} textAnchor="middle" fontSize="15" fontWeight="600" fill="var(--fg)">{k}</text>
            </g>
          );
        })}
      </svg>
      <div style={{ flex: "1 1 220px", minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "4px 0" }}><span style={{ width: 14, height: 14, borderRadius: 4, background: C.venstre, display: "inline-block" }} /> <span>Venstre deltre av 5: nøkler <b>≤ 5</b></span></div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "4px 0" }}><span style={{ width: 14, height: 14, borderRadius: 4, background: C.hoyre, display: "inline-block" }} /> <span>Høyre deltre av 5: nøkler <b>≥ 5</b></span></div>
        <p style={{ margin: "8px 0 0" }}>Gjelder for alle noder, ikke bare barna. Under 3 ligger 1 til venstre, som er mindre enn 3, og 4 til høyre, som er større enn 3.</p>
      </div>
    </div>
  );
}
