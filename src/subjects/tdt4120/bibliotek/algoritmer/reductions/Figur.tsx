import { COMPLEMENT_EDGES, EDGES, type ReductionStep } from "./steg";

const W = 272, H = 236, SCALE = 0.8;
// The nodes have the same place in G and in the complement graph, so only the edges change.
const NODES = [[120, 60], [280, 40], [340, 160], [230, 250], [60, 180]].map(([x, y]) => [(x - 40) * SCALE + 16, (y - 20) * SCALE + 26]);

// Below 600 px the graphs stand under each other, and the arrow points down.
const CSS = ".redfig{display:flex;align-items:center;justify-content:center;gap:4px;margin:0 auto}" +
  ".redfig svg{width:100%;max-width:250px;height:auto;display:block}" +
  ".redfig .redarrow{font-size:24px;color:var(--fg);line-height:1;flex:0 0 auto}" +
  "@media (max-width:600px){.redfig{flex-direction:column;max-width:250px}.redfig .redarrow{transform:rotate(90deg)}}";

type Pair = readonly [number, number];
const isSame = ([u, v]: Pair, marked?: Pair) => marked !== undefined && ((u === marked[0] && v === marked[1]) || (u === marked[1] && v === marked[0]));

function Edge({ edge: [u, v], colour, width, dash }: { edge: Pair; colour: string; width: number; dash?: string }) {
  return <line x1={NODES[u][0]} y1={NODES[u][1]} x2={NODES[v][0]} y2={NODES[v][1]} stroke={colour} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" />;
}

function Nodes({ S, colour }: { S: readonly number[]; colour: string }) {
  return NODES.map(([x, y], v) => {
    const chosen = S.includes(v);
    return (
      <g key={v}>
        <circle cx={x} cy={y} r="16" fill="var(--surface)" stroke={chosen ? colour : "var(--fg)"} strokeWidth={chosen ? 4 : 2.5} />
        <text x={x} y={y + 5} textAnchor="middle" style={{ fill: chosen ? colour : "var(--fg)", fontWeight: 600, fontSize: 15 }}>{v}</text>
      </g>
    );
  });
}

/** G and the complement graph side by side. Purple is the set we try, and green is a clique. */
export function ReductionFigure({ step }: { step: ReductionStep }) {
  const viewBox = `-4 0 ${W + 8} ${H}`;
  return (
    <div className="redfig">
      <style>{CSS}</style>
      <svg viewBox={viewBox} role="img" aria-label="Graf G. Stiplede linjer er par uten kant.">
        <text x="2" y="14" style={{ fill: "var(--fg)", fontWeight: 600, fontSize: 15 }}>G</text>
        {EDGES.map((edge, k) => {
          const marked = isSame(edge, step.edgeG);
          return <g key={k}><Edge edge={edge} colour={marked ? "var(--v-key)" : "var(--fg)"} width={marked ? 5 : 2.5} /></g>;
        })}
        {step.dash && COMPLEMENT_EDGES.map((edge, k) => <g key={k}><Edge edge={edge} colour="var(--fg)" width={1.8} dash="5 4" /></g>)}
        <Nodes S={step.S} colour="var(--v-key)" />
      </svg>
      <span className="redarrow" aria-hidden="true" style={{ visibility: step.arrow ? "visible" : "hidden" }}>→</span>
      <svg viewBox={viewBox} role="img" aria-label="Graf G′, komplementet av G">
        <text x="2" y="14" style={{ fill: "var(--fg)", fontWeight: 600, fontSize: 15 }}>G′</text>
        {!step.showC && <rect x="4" y="22" width={W - 8} height={H - 30} rx="10" fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="6 5" />}
        {step.showC && COMPLEMENT_EDGES.map((edge, k) => {
          const marked = isSame(edge, step.edgeC);
          return <g key={k}><Edge edge={edge} colour={marked ? "var(--green)" : "var(--fg)"} width={marked ? 5 : 2.5} /></g>;
        })}
        {step.showC && <Nodes S={step.S} colour={step.clique ? "var(--green)" : "var(--v-key)"} />}
      </svg>
    </div>
  );
}
