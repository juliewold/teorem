// Sorteringsgrensen: beslutningstreet for n = 3.
import type { ReactNode } from "react";
import { FitFig } from "../../../../components/lesson/StepPlayer/FitFig";
import { VARIABLE_COLOUR } from "../../bibliotek/sortering/brikkefarger";
import { Label } from "../../bibliotek/sortering/Brikker";

// Input er ⟨4, 9, 2⟩. Treet har én node per sammenligning og ett løv per rekkefølge.
// Ett løv er en sortert rekkefølge av indeksene (1-basert), slik at løv [3,1,2] betyr A[3] ≤ A[1] ≤ A[2].
const LB_A = [4, 9, 2];
type LbNode = { kind: "cmp"; a: number; b: number; yes: string; no: string } | { kind: "leaf"; order: number[] };
const LB_NODES: Record<string, LbNode> = {
  root: { kind: "cmp", a: 1, b: 2, yes: "L", no: "R" },
  L: { kind: "cmp", a: 2, b: 3, yes: "LL", no: "LR" },
  LL: { kind: "leaf", order: [1, 2, 3] },
  LR: { kind: "cmp", a: 1, b: 3, yes: "LRL", no: "LRR" },
  LRL: { kind: "leaf", order: [1, 3, 2] },
  LRR: { kind: "leaf", order: [3, 1, 2] },
  R: { kind: "cmp", a: 1, b: 3, yes: "RL", no: "RR" },
  RL: { kind: "leaf", order: [2, 1, 3] },
  RR: { kind: "cmp", a: 2, b: 3, yes: "RRL", no: "RRR" },
  RRL: { kind: "leaf", order: [2, 3, 1] },
  RRR: { kind: "leaf", order: [3, 2, 1] }
};

const LB_POS: Record<string, readonly [x: number, y: number]> = {
  root: [340, 42], L: [170, 142], R: [500, 142],
  LL: [80, 244], LR: [265, 244], RL: [425, 244], RR: [600, 244],
  LRL: [150, 346], LRR: [320, 346], RRL: [520, 346], RRR: [640, 346]
};
const LB_NW = 150, LB_NH = 66, LB_LW = 116, LB_LH = 46;

// Veien for input ⟨4, 9, 2⟩: ja, nei, nei.
const PATH = ["root", "L", "LR"];
const ANSWERS: Record<string, boolean> = { root: true, L: false, LR: false };
const LEAF = "LRR";

function LbFig() {
  const A = LB_A;
  const onPath = (id: string) => PATH.includes(id);
  const edges: ReactNode[] = [];
  Object.keys(LB_NODES).forEach(id => {
    const nd = LB_NODES[id];
    if (nd.kind !== "cmp") return;
    ([["yes", "ja"], ["no", "nei"]] as const).forEach(([k, lab]) => {
      const to = nd[k];
      const [x1, y1] = LB_POS[id], [x2, y2] = LB_POS[to];
      const taken = onPath(id) && ANSWERS[id] === (k === "yes");
      edges.push(
        <g key={id + k} opacity={taken ? 1 : 0.28}>
          <line x1={x1} y1={y1 + LB_NH / 2} x2={x2} y2={y2 - (LB_NODES[to].kind === "leaf" ? LB_LH / 2 : LB_NH / 2)} stroke={taken ? "#ea580c" : "var(--muted)"} strokeWidth={taken ? 4 : 2} />
          <text x={(x1 + x2) / 2 + (k === "yes" ? -16 : 16)} y={(y1 + y2) / 2 + 6} fontSize="14" fontWeight="600" fill={taken ? "var(--fg)" : "var(--muted)"} textAnchor="middle">{lab}</text>
        </g>
      );
    });
  });
  const nodes = Object.keys(LB_NODES).map(id => {
    const nd = LB_NODES[id];
    const [x, y] = LB_POS[id];
    if (nd.kind === "leaf") {
      const isNow = LEAF === id;
      const sorted = nd.order.map(k => A[k - 1]);
      return (
        <div key={id} style={{ position: "absolute", left: x - LB_LW / 2, top: y - LB_LH / 2, width: LB_LW, height: LB_LH, boxSizing: "border-box", borderRadius: 10, border: "3px solid " + (isNow ? "#16a34a" : "#86efac"), background: isNow ? "rgba(22,163,74,0.22)" : "rgba(22,163,74,0.08)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2 }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: "var(--fg)", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{isNow ? sorted.join(", ") : nd.order.join(" ")}</span>
          {isNow && <span style={{ fontSize: 12, fontWeight: 600, color: "var(--fg)" }}>svar</span>}
        </div>
      );
    }
    const on = onPath(id);
    const va = A[nd.a - 1], vb = A[nd.b - 1];
    return (
      <div key={id} style={{ position: "absolute", left: x - LB_NW / 2, top: y - LB_NH / 2, width: LB_NW, height: LB_NH, boxSizing: "border-box", borderRadius: 12, border: "2px solid " + (on ? "#ea580c" : "#94a3b8"), background: on ? "rgba(250, 204, 21, 0.14)" : "var(--surface)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3}}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 36, height: 30, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid " + VARIABLE_COLOUR.A, borderRadius: 7, background: "rgba(15, 148, 136, 0.14)", color: VARIABLE_COLOUR.A, fontWeight: 600, fontSize: 17 }}>{va}</span>
          <span style={{ fontWeight: 600, fontSize: 15, color: "var(--fg)" }}>≤</span>
          <span style={{ width: 36, height: 30, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid " + VARIABLE_COLOUR.A, borderRadius: 7, background: "rgba(15, 148, 136, 0.14)", color: VARIABLE_COLOUR.A, fontWeight: 600, fontSize: 17 }}>{vb}</span>
          <span style={{ fontWeight: 600, fontSize: 15, color: "var(--fg)" }}>?</span>
        </div>
        <span style={{ fontSize: 12, fontWeight: 600, color: "var(--fg)" }}>{"A" + nd.a + " og A" + nd.b}</span>
      </div>
    );
  });
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 400 }}>
      <svg width={700} height={400} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {edges}
      </svg>
      {nodes}
      <Label x={0} y={378} text="Ja går til venstre, nei til høyre. Løvene viser indeksene i sortert rekkefølge, minst først." col="var(--muted)" fs={13} align="left" w={680} />
    </div>
  );
}

// Statisk beslutningstre for input ⟨4, 9, 2⟩: den følgte stien er uthevet, og løvet viser rekkefølgen.
export function DecisionTree() {
  return (
    <section style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "10px 0" }}>
      <FitFig w={700} h={400} maxScale={1.2}><LbFig /></FitFig>
    </section>
  );
}
