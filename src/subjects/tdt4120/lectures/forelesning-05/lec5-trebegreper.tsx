// Forelesning 5: figurene om trær som bare denne forelesningen bruker. Begrepene og første barn / neste søsken ligger i fagbiblioteket.
// Ingen piler: pekerne vises med samme farge som noden de peker på, slik at ingen etiketter overlapper.
import { NodeRecord } from "../../bibliotek/algoritmer/rooted-trees/Figur";
import { CONCEPT_COLOUR, EDGE } from "../../bibliotek/trestrukturer/farger";

type Point = readonly [x: number, y: number];
// Ett tre med nummererte noder, for binærtre mot komplett binærtre.
type Tree = { noder: Record<number, Point>; kanter: readonly (readonly [number, number])[]; merke: Record<string, { bg: string; bd: string }> };
function Tre({ noder, kanter, merke }: Tree) {
  return (
    <svg viewBox="0 0 240 180" width="100%" style={{ maxWidth: 260, display: "block" }} role="img">
      {kanter.map(([a, b], k) => (
        <line key={k} x1={noder[a][0]} y1={noder[a][1] + 18} x2={noder[b][0]} y2={noder[b][1] - 18} stroke={EDGE} strokeWidth={2} />
      ))}
      {Object.entries(noder).map(([k, [x, y]]) => (
        <g key={k}>
          <circle cx={x} cy={y} r={18} fill={merke[k] ? merke[k].bg : "var(--surface)"} stroke={merke[k] ? merke[k].bd : EDGE} strokeWidth={2.5} />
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
    merke: { 3: { bg: "rgba(234, 88, 12, 0.18)", bd: CONCEPT_COLOUR.depth } }
  };
  const komp: Tree = {
    noder: { 1: [120, 26], 2: [60, 90], 3: [180, 90], 4: [30, 156], 5: [90, 156], 6: [150, 156] },
    kanter: [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6]],
    merke: { 6: { bg: "rgba(22, 163, 74, 0.18)", bd: CONCEPT_COLOUR.leaf } }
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

const RC = { 5: "var(--v-k)", 3: "var(--v-q)", 8: "var(--l5-x, #be185d)" };

export function PointerRepresentation() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "flex-start", margin: "10px 0" }}>
      <div style={{ flex: "1 1 240px", maxWidth: 300 }}>
        <p style={{ margin: "0 0 4px", color: "var(--muted)", fontWeight: 600 }}>Treet</p>
        <svg viewBox="0 0 240 150" width="100%" style={{ display: "block" }} role="img">
          <line x1={120} y1={40} x2={70} y2={100} stroke={EDGE} strokeWidth={2} />
          <line x1={120} y1={40} x2={170} y2={100} stroke={EDGE} strokeWidth={2} />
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
          <NodeRecord name="node 5" colour={RC[5]} fields={[["nøkkel", 5], ["forelder", "NIL"], ["venstre", 3, RC[3]], ["høyre", 8, RC[8]]]} />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <NodeRecord name="node 3" colour={RC[3]} fields={[["nøkkel", 3], ["forelder", 5], ["venstre", "NIL"], ["høyre", "NIL"]]} />
            <NodeRecord name="node 8" colour={RC[8]} fields={[["nøkkel", 8], ["forelder", 5], ["venstre", "NIL"], ["høyre", "NIL"]]} />
          </div>
        </div>
        <p style={{ margin: "6px 0 0" }}>NIL betyr at pekeren ikke peker på noe. I et binærtre har hver node to barnepekere.</p>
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
        <rect x={20} y={76} width={150} height={140} rx={14} fill="rgba(8, 145, 178, 0.10)" stroke={CONCEPT_COLOUR.left} strokeWidth={2} strokeDasharray="6 4" />
        <rect x={200} y={76} width={70} height={60} rx={14} fill="rgba(234, 88, 12, 0.10)" stroke={CONCEPT_COLOUR.right} strokeWidth={2} strokeDasharray="6 4" />
        {E.map(([a, b], k) => (
          <line key={k} x1={N[a][0]} y1={N[a][1] + 18} x2={N[b][0]} y2={N[b][1] - 18} stroke={EDGE} strokeWidth={2} />
        ))}
        {Object.entries(N).map(([k, [x, y]]) => {
          const farge = Number(k) === 5 ? CONCEPT_COLOUR.root : Number(k) < 5 ? CONCEPT_COLOUR.left : CONCEPT_COLOUR.right;
          return (
            <g key={k}>
              <circle cx={x} cy={y} r={18} fill="var(--surface)" stroke={farge} strokeWidth={3} />
              <text x={x} y={y + 6} textAnchor="middle" fontSize="15" fontWeight="600" fill="var(--fg)">{k}</text>
            </g>
          );
        })}
      </svg>
      <div style={{ flex: "1 1 220px", minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "4px 0" }}><span style={{ width: 14, height: 14, borderRadius: 4, background: CONCEPT_COLOUR.left, display: "inline-block" }} /> <span>Venstre deltre av 5: nøkler <b>≤ 5</b></span></div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "4px 0" }}><span style={{ width: 14, height: 14, borderRadius: 4, background: CONCEPT_COLOUR.right, display: "inline-block" }} /> <span>Høyre deltre av 5: nøkler <b>≥ 5</b></span></div>
        <p style={{ margin: "8px 0 0" }}>Gjelder for alle noder, ikke bare barna. Under 3 ligger 1 til venstre, som er mindre enn 3, og 4 til høyre, som er større enn 3.</p>
      </div>
    </div>
  );
}
