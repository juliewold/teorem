// Forelesning 6, tema 2: stavkapping. Simuleringen «alle første kutt», delinstansgrafen og kalltrærne for n = 4.
// Farger: én farge per stavlengde (LENGTH_COLOURS i fagbiblioteket). Første bit får fargen til sin lengde, resten fargen til sin lengde.
import { DynamicProgrammingPlayer } from "../../bibliotek/dynamisk-programmering/Avspiller";
import { LENGTH_COLOURS, onTint, tint, VARIABLE_COLOURS } from "../../bibliotek/dynamisk-programmering/farger";
import { cutRodSteps } from "../../bibliotek/dynamisk-programmering/kuttrekursjon";
import { LengthArrowHeads } from "../../bibliotek/dynamisk-programmering/Piler";
import { callTree, EXAMPLE_PRICES } from "../../bibliotek/dynamisk-programmering/stavkapping";
import type { DynamicProgrammingStep } from "../../bibliotek/dynamisk-programmering/steg";

const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";

// Prisene p[1…4] og verdiene r[0…4]. Dette er den samme tabellen som i simuleringene.
const SP = [0, 1, 5, 8, 9];   // p[0…4]
const RS = [0, 1, 5, 8, 10];  // r[0…4]

type StavSteg = DynamicProgrammingStep & { i: number | null; fin: boolean };
const STAV_STEG: StavSteg[] = [
  { i: null, fin: false, heading: "Staven er 4 cm. Hvor bør vi kutte først?", text: "Vi prøver alle første kutt, fra 1 cm til 4 cm, og regner ut prisen for hvert.", vars: [["n", 4]] },
  { i: 1, fin: false, heading: "{{i:1}}: {{t:9}} = {{p:1}} + {{r:8}}", text: "Kutt {{i:1}} cm gir {{p:1}} kr. Resten er verdt {{r:8}} kr. Totalt {{t:9}} kr.", vars: [["i", 1], ["t", 9]] },
  { i: 2, fin: false, heading: "{{i:2}}: {{t:10}} = {{p:5}} + {{r:5}}", text: "Kutt {{i:2}} cm gir {{p:5}} kr. Resten er verdt {{r:5}} kr. Totalt {{t:10}} kr.", vars: [["i", 2], ["t", 10]] },
  { i: 3, fin: false, heading: "{{i:3}}: {{t:9}} = {{p:8}} + {{r:1}}", text: "Kutt {{i:3}} cm gir {{p:8}} kr. Resten er verdt {{r:1}} kr. Totalt {{t:9}} kr.", vars: [["i", 3], ["t", 9]] },
  { i: 4, fin: false, heading: "{{i:4}}: {{t:9}} = {{p:9}} + {{r:0}}", text: "Hele staven, {{i:4}} cm, gir {{p:9}} kr. Ingen rest. Totalt {{t:9}} kr.", vars: [["i", 4], ["t", 9]] },
  { i: 2, fin: true, heading: "Størst: {{r:10}} kr", text: "Kutt {{i:2}} cm og {{i:2}} cm gir {{p:5}} + {{p:5}} = {{r:10}} kr. Ingen andre første kutt er bedre.", vars: [["n", 4], ["q", 10]] },
];

// Staven, prisen for hver bit, og totalen for hvert første kutt. Hver stavlengde har sin farge.
function StavFig({ st }: { st: StavSteg }) {
  const i = st.i, fin = st.fin;
  const x0 = 60, u = 150, y = 132, h = 50;
  const alle = [1, 2, 3, 4];
  const vis = fin ? alle : alle.filter(k => i !== null && k <= i);
  const T = (k: number) => SP[k] + RS[4 - k];
  const bl = 352;
  return (
    <svg viewBox="0 0 680 380" width="680" height="380" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Stav på 4 cm: alle første kutt, prisen for hver bit, og totalen for hvert kutt">
      <text x="20" y="22" style={{ fontSize: 17, fontWeight: 600, fill: FG }}>Stav på 4 cm: priser for hver bit</text>
      {alle.map(k => (
        <g key={"pt" + k}>
          <rect x={40 + (k - 1) * 160} y={34} width={140} height={32} rx={8} style={{ fill: SURF, stroke: LENGTH_COLOURS[k], strokeWidth: 2 }} />
          <text x={110 + (k - 1) * 160} y={56} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: LENGTH_COLOURS[k] }}>{k} cm = {SP[k]} kr</text>
        </g>
      ))}
      {i === null ? (
        <rect x={x0} y={y} width={4 * u} height={h} rx={6} style={{ fill: SURF, stroke: FG, strokeWidth: 2.4 }} />
      ) : (
        <g>
          <rect x={x0} y={y} width={i * u} height={h} rx={6} style={{ fill: tint(LENGTH_COLOURS[i], 24), stroke: LENGTH_COLOURS[i], strokeWidth: 2.4 }} />
          {i < 4 && <rect x={x0 + i * u} y={y} width={(4 - i) * u} height={h} rx={6} style={{ fill: tint(LENGTH_COLOURS[4 - i], 24), stroke: LENGTH_COLOURS[4 - i], strokeWidth: 2.4 }} />}
        </g>
      )}
      {[0, 1, 2, 3, 4].map(k => <text key={"tk" + k} x={x0 + k * u} y={y + h + 18} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: MUTED }}>{k}</text>)}
      {i !== null && i < 4 && <line x1={x0 + i * u} y1={y - 14} x2={x0 + i * u} y2={y + h + 6} style={{ stroke: FG, strokeWidth: 3, strokeDasharray: "6 4" }} />}
      {i !== null && i < 4 && <text x={x0 + i * u} y={y - 22} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: LENGTH_COLOURS[i] }}>kutt etter {i} cm</text>}
      {i === 4 && <text x={x0 + 2 * u} y={y - 22} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: LENGTH_COLOURS[4] }}>ingen kutt</text>}
      {i !== null && <text x={x0 + (i * u) / 2} y={y + 32} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: onTint(LENGTH_COLOURS[i]) }}>{i} cm</text>}
      {i !== null && i < 4 && <text x={x0 + i * u + ((4 - i) * u) / 2} y={y + 32} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: onTint(LENGTH_COLOURS[4 - i]) }}>{4 - i} cm</text>}
      {i !== null && <text x={x0 + (i * u) / 2} y={y + h + 40} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: LENGTH_COLOURS[i] }}>p[{i}] = {SP[i]} kr</text>}
      {i !== null && i < 4 && <text x={x0 + i * u + ((4 - i) * u) / 2} y={y + h + 40} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: LENGTH_COLOURS[4 - i] }}>r[{4 - i}] = {RS[4 - i]} kr</text>}
      {i === 4 && <text x={x0 + 3 * u} y={y + h + 40} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: MUTED }}>ingen rest</text>}
      {i !== null && <text x="360" y={y + h + 70} textAnchor="middle" style={{ fontSize: 17, fontWeight: 600, fill: VARIABLE_COLOURS.t }}>t = {SP[i]} + {RS[4 - i]} = {T(i)} kr</text>}
      {vis.map(k => {
        const cx = 130 + (k - 1) * 150, top = bl - T(k) * 7;
        const best = fin && k === 2;
        return (
          <g key={"b" + k}>
            <rect x={cx - 40} y={top} width={80} height={bl - top} rx={6} style={{ fill: tint(LENGTH_COLOURS[k], best ? 34 : 22), stroke: LENGTH_COLOURS[k], strokeWidth: best ? 3.4 : 2 }} />
            <text x={cx} y={top - 8} textAnchor="middle" style={{ fontSize: 16, fontWeight: 600, fill: LENGTH_COLOURS[k] }}>{T(k)}</text>
            <text x={cx} y={bl + 20} textAnchor="middle" style={{ fontSize: 15, fontWeight: 600, fill: best ? LENGTH_COLOURS[k] : FG }}>{best ? "i = " + k + ", størst" : "i = " + k}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function SimStavValg() {
  return (
    <DynamicProgrammingPlayer title="Stav på 4 cm: prøv hver første bit" steps={STAV_STEG} figureWidth={680} figureHeight={380}
      figure={step => <StavFig st={step} />} />
  );
}

// Delinstansgrafen for stav 4: én rad med r[4] til r[0]. Pilen fra r[j] til r[j − i] har fargen og tallet i.
// Buene er like høye per lengde, og ingen bue går gjennom en annen node.
export function DelgrafStavFig() {
  const xs = (k: number) => 70 + 130 * (4 - k);
  const Y = 170, rad = 24;
  const kanter = [[4, 3], [4, 2], [4, 1], [4, 0], [3, 2], [3, 1], [3, 0], [2, 1], [2, 0], [1, 0]];
  const bue = ([a, b]: number[]) => {
    const i = a - b;
    const x1 = xs(a) + rad + 2, x2 = xs(b) - rad - 4;
    const rx = (x2 - x1) / 2, ry = 34 * i;
    const xm = (x1 + x2) / 2, ym = Y - 8 - ry;
    return (
      <g key={"k" + a + b}>
        <path d={`M${x1},${Y - 8} A${rx},${ry} 0 0 1 ${x2},${Y - 8}`} style={{ fill: "none", stroke: LENGTH_COLOURS[i], strokeWidth: 2.4 }} markerEnd={`url(#dg-arr-${i})`} />
        <circle cx={xm} cy={ym} r={11} style={{ fill: SURF, stroke: LENGTH_COLOURS[i], strokeWidth: 2 }} />
        <text x={xm} y={ym + 5} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: LENGTH_COLOURS[i] }}>{i}</text>
      </g>
    );
  };
  return (
    <svg viewBox="0 0 660 200" width="660" height="200" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Delinstansgraf for stav på 4 cm, med alle ti avhengighetene">
      <LengthArrowHeads id="dg-arr" />
      {kanter.map(bue)}
      {[4, 3, 2, 1, 0].map(k => (
        <g key={"n" + k}>
          <circle cx={xs(k)} cy={Y} r={rad} style={{ fill: SURF, stroke: k === 0 ? LENGTH_COLOURS[0] : FG, strokeWidth: 2.4 }} />
          <text x={xs(k)} y={Y + 6} textAnchor="middle" style={{ fontSize: 17, fontWeight: 600, fill: FG }}>{`r[${k}]`}</text>
        </g>
      ))}
    </svg>
  );
}

// ---------- Statisk sammenligning: samme kalltre, med og uten memoisering ----------
// Posisjonene settes av dybden og av rekkefølgen på bladene. Bare kall som faktisk gjøres, tegnes.
const TREE = callTree(EXAMPLE_PRICES.length - 1);
const EDGES = TREE.flatMap(nd => (nd.parent === null ? [] : [[TREE[nd.parent], nd]]));
function plasserTre(inkl: ReadonlySet<number>, w: number, h: number) {
  const bladene = [...inkl].filter(id => !TREE[id].kids.some(k => inkl.has(k))).sort((a, b) => a - b);
  const pos: Record<number, { x: number; y: number }> = {};
  const place = (id: number) => {
    const y = 24 + TREE[id].depth * ((h - 48) / TREE[0].n);
    const barn = TREE[id].kids.filter(k => inkl.has(k));
    if (barn.length === 0) pos[id] = { x: 22 + bladene.indexOf(id) * ((w - 44) / Math.max(1, bladene.length - 1)), y };
    else { barn.forEach(place); pos[id] = { x: barn.reduce((a, k) => a + pos[k].x, 0) / barn.length, y }; }
  };
  place(0);
  return pos;
}

function MiniTre({ inkl, stiplet, aria }: { inkl: ReadonlySet<number>; stiplet?: ReadonlySet<number>; aria: string }) {
  const w = 360, h = 230;
  const pos = plasserTre(inkl, w, h);
  const ids = [...inkl];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label={aria}>
      {EDGES.filter(([a, b]) => inkl.has(a.id) && inkl.has(b.id)).map(([a, b]) => (
        <line key={"e" + b.id} x1={pos[a.id].x} y1={pos[a.id].y + 13} x2={pos[b.id].x} y2={pos[b.id].y - 13} style={{ stroke: "#94a3b8", strokeWidth: 1.6 }} />
      ))}
      {ids.map(id => {
        const c = LENGTH_COLOURS[TREE[id].n];
        return (
          <g key={"n" + id}>
            <circle cx={pos[id].x} cy={pos[id].y} r={13} style={{ fill: stiplet?.has(id) ? "transparent" : SURF, stroke: c, strokeWidth: 2.2, strokeDasharray: stiplet?.has(id) ? "4 3" : undefined }} />
            <text x={pos[id].x} y={pos[id].y + 5} textAnchor="middle" style={{ fontSize: 14, fontWeight: 600, fill: c }}>{TREE[id].n}</text>
          </g>
        );
      })}
    </svg>
  );
}

// Vanlig rekursjon: alle kall. Memoisering: kallene som regner ut svaret er faste, og gjenbruk er stiplet.
export function RekMemoFig() {
  const steg = cutRodSteps(EXAMPLE_PRICES, true), sist = steg[steg.length - 1];
  const gjort = new Set(Object.keys(sist.state).map(Number));
  const treff = new Set(sist.looked);
  const nyeBeregninger = [...gjort].filter(id => !treff.has(id)).length;
  const alle = new Set(TREE.map(nd => nd.id));
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16, margin: "8px 0" }}>
      <figure style={{ margin: 0 }}>
        <MiniTre inkl={alle} aria="Vanlig rekursjon: kalltreet for stav på 4 cm" />
        <figcaption style={{ fontSize: 17, lineHeight: 1.5, marginTop: 4 }}><b>Vanlig rekursjon:</b> {TREE.length} kall. Samme lengde kommer igjen og regnes ut på nytt.</figcaption>
      </figure>
      <figure style={{ margin: 0 }}>
        <MiniTre inkl={gjort} stiplet={treff} aria="Memoisering: kalltreet for stav på 4 cm med lagrede svar" />
        <figcaption style={{ fontSize: 17, lineHeight: 1.5, marginTop: 4 }}><b>Memoisering:</b> {nyeBeregninger} nye beregninger. De stiplete kallene slår opp et lagret svar.</figcaption>
      </figure>
    </div>
  );
}
