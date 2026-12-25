import type { ReactNode } from "react";
import { CONCEPT_COLOUR, EDGE } from "./farger";

const RING = {
  root: { bg: "rgba(192, 38, 211, 0.16)", bd: CONCEPT_COLOUR.root, col: "var(--v-k)" },
  parent: { bg: "rgba(146, 64, 14, 0.14)", bd: CONCEPT_COLOUR.parent, col: "var(--v-p)" },
  child: { bg: "rgba(8, 145, 178, 0.16)", bd: CONCEPT_COLOUR.child, col: "var(--v-q)" },
  leaf: { bg: "rgba(22, 163, 74, 0.18)", bd: CONCEPT_COLOUR.leaf, col: "var(--v-r)" },
  internal: { bg: "rgba(37, 99, 235, 0.16)", bd: CONCEPT_COLOUR.internal, col: "var(--v-i)" },
  depth: { bg: "rgba(234, 88, 12, 0.18)", bd: CONCEPT_COLOUR.depth, col: "var(--l5-bytt, #b43c0a)" },
};

type Point = readonly [x: number, y: number];
type Ring = { bg: string; bd: string; col: string };
type Pair = readonly [string, string];
const NODES: Record<string, Point> = { A: [130, 34], B: [70, 110], C: [190, 110], D: [36, 186], E: [104, 186], F: [190, 186] };
const EDGES: Pair[] = [["A", "B"], ["A", "C"], ["B", "D"], ["B", "E"], ["C", "F"]];

/** `hl` marks nodes, `edgeHl` marks edges, and `labels` stand next to the nodes. */
function SmallTree({ hl = {}, edgeHl = [], labels = {} }: { hl?: Record<string, Ring>; edgeHl?: readonly Pair[]; labels?: Record<string, string> }) {
  return (
    <svg viewBox="0 0 260 220" width="100%" style={{ maxWidth: 190, display: "block", margin: "0 auto" }} role="img">
      {EDGES.map(([a, b]) => {
        const on = edgeHl.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
        return <line key={a + b} x1={NODES[a][0]} y1={NODES[a][1] + 22} x2={NODES[b][0]} y2={NODES[b][1] - 22} stroke={on ? "#0891b2" : EDGE} strokeWidth={on ? 4 : 2} />;
      })}
      {Object.entries(NODES).map(([k, [x, y]]) => {
        const r = hl[k];
        return (
          <g key={k} opacity={r ? 1 : 0.45}>
            <circle cx={x} cy={y} r={22} fill={r ? r.bg : "var(--surface)"} stroke={r ? r.bd : EDGE} strokeWidth={3} />
            <text x={x} y={y + 7} textAnchor="middle" fontSize="18" fontWeight="600" fill={r ? r.col : "var(--fg)"}>{k}</text>
          </g>
        );
      })}
      {Object.entries(labels).map(([k, t]) => (
        <text key={"l" + k} x={NODES[k][0] + 30} y={NODES[k][1] + 6} fontSize="16" fontWeight="600" fill={RING.depth.col}>{t}</text>
      ))}
    </svg>
  );
}

function ConceptCard({ title, colour, children, text }: { title: string; colour: string; children: ReactNode; text: string }) {
  return (
    <figure style={{ margin: 0, border: "1px solid var(--line)", borderRadius: 10, padding: "8px 8px 10px", background: "var(--surface)", display: "flex", flexDirection: "column", gap: 4 }} className="trebegrep-kort">
      <figcaption style={{ fontWeight: 600, color: colour }}>{title}</figcaption>
      {children}
      <p style={{ margin: 0 }}>{text}</p>
    </figure>
  );
}

/** Root, parent and child, leaf, internal node, subtree, depth and height. */
export function TreeConcepts() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 10, margin: "10px 0" }}>
      <ConceptCard title="Rot" colour={RING.root.col} text="Noden uten forelder.">
        <SmallTree hl={{ A: RING.root }} />
      </ConceptCard>
      <ConceptCard title="Forelder og barn" colour={RING.parent.col} text="B er forelder til D og E.">
        <SmallTree hl={{ B: RING.parent, D: RING.child, E: RING.child }} edgeHl={[["B", "D"], ["B", "E"]]} />
      </ConceptCard>
      <ConceptCard title="Løv" colour={RING.leaf.col} text="Noder uten barn.">
        <SmallTree hl={{ D: RING.leaf, E: RING.leaf, F: RING.leaf }} />
      </ConceptCard>
      <ConceptCard title="Intern node" colour={RING.internal.col} text="Noder med minst ett barn.">
        <SmallTree hl={{ A: RING.internal, B: RING.internal, C: RING.internal }} />
      </ConceptCard>
      <ConceptCard title="Deltre" colour={RING.internal.col} text="En node og alt under den.">
        <SmallTree hl={{ B: RING.internal, D: RING.internal, E: RING.internal }} edgeHl={[["B", "D"], ["B", "E"]]} />
      </ConceptCard>
      <ConceptCard title="Dybde" colour={RING.depth.col} text="Antall kanter fra roten.">
        <SmallTree hl={{ F: RING.depth }} labels={{ A: "0", B: "1", C: "1", D: "2", E: "2", F: "2" }} />
      </ConceptCard>
      <ConceptCard title="Høyde" colour={RING.child.col} text="Største dybde i treet.">
        <SmallTree hl={{ A: RING.child, B: RING.child, D: RING.child }} edgeHl={[["A", "B"], ["B", "D"]]} />
      </ConceptCard>
    </div>
  );
}
