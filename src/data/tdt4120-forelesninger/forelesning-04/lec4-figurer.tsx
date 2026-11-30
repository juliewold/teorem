// @ts-nocheck
// Figurene for forelesning 4. Hver figur har fast størrelse i piksler og skaleres av FitFig (lec4-felles).
// Tallene og rollene kommer fra steg-filen (lec4-steg.ts), slik at figur, variabelpanel og gul boks viser samme steg.
import * as React from "react";
import { V4, FILL, Sq, Pill, Tag, FitFig } from "./lec4-felles";
import { LB_NODES, LB_LEAVES, LB_TABLE, LB_A } from "./lec4-steg";

const A_COL = V4.A, B_COL = V4.B, C_COL = V4.C;

// ============ 1. Beslutningstre (n = 3): tallbokser i hver node, stien og rekkefølgen ============

const LB_POS = {
  root: [340, 42], L: [170, 142], R: [500, 142],
  LL: [80, 244], LR: [265, 244], RL: [425, 244], RR: [600, 244],
  LRL: [150, 346], LRR: [320, 346], RRL: [520, 346], RRR: [640, 346]
};
const LB_NW = 150, LB_NH = 66, LB_LW = 116, LB_LH = 46;

export function LbFig({ st }) {
  const fig = st.fig || {};
  const path = fig.path || [];
  const reach = fig.reach && fig.reach.length ? fig.reach : LB_LEAVES;
  const A = LB_A;
  if (fig.kind === "table") {
    return (
      <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 360 }}>
        <table style={{ borderCollapse: "collapse", width: 640, marginLeft: 30, marginTop: 20, fontSize: 20, fontVariantNumeric: "tabular-nums" }}>
          <thead>
            <tr style={{ fontWeight: 800 }}>
              <th style={{ padding: 8, textAlign: "left" }}>n</th>
              <th style={{ padding: 8, textAlign: "left" }}>n!</th>
              <th style={{ padding: 8, textAlign: "left", color: V4.k }}>lg n!</th>
              <th style={{ padding: 8, textAlign: "left", color: V4.n }}>n lg n</th>
              <th style={{ padding: 8, textAlign: "left" }}>lg n! / (n lg n)</th>
            </tr>
          </thead>
          <tbody>
            {LB_TABLE.map(row => (
              <tr key={row.n} style={{ borderTop: "1px solid var(--line)" }}>
                <td style={{ padding: 8, fontWeight: 800 }}>{row.n}</td>
                <td style={{ padding: 8 }}>{row.f}</td>
                <td style={{ padding: 8, color: V4.k }}>{row.lgf.toFixed(2)}</td>
                <td style={{ padding: 8, color: V4.n }}>{row.nlgn.toFixed(2)}</td>
                <td style={{ padding: 8 }}>{row.ratio.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ position: "absolute", left: 30, top: 270, width: 640, fontSize: 16, color: "var(--muted)", fontWeight: 700 }}>
          Høyden må være minst lg n!, og lg n! vokser som n lg n.
        </div>
      </div>
    );
  }
  const onPath = id => path.includes(id);
  const edges = [];
  Object.keys(LB_NODES).forEach(id => {
    const nd = LB_NODES[id];
    if (nd.kind !== "cmp") return;
    [["yes", "ja"], ["no", "nei"]].forEach(([k, lab]) => {
      const to = nd[k];
      const [x1, y1] = LB_POS[id], [x2, y2] = LB_POS[to];
      const taken = fig.answers && fig.answers[id] !== undefined && fig.answers[id] === (k === "yes") && path.includes(id) && (path.includes(to) || to === fig.current);
      const dim = path.length && !taken;
      edges.push(
        <g key={id + k} opacity={dim ? 0.28 : 1}>
          <line x1={x1} y1={y1 + LB_NH / 2} x2={x2} y2={y2 - (LB_NODES[to].kind === "leaf" ? LB_LH / 2 : LB_NH / 2)} stroke={taken ? "#ea580c" : "var(--muted)"} strokeWidth={taken ? 4 : 2} />
          <text x={(x1 + x2) / 2 + (k === "yes" ? -16 : 16)} y={(y1 + y2) / 2 + 6} fontSize="14" fontWeight="800" fill={taken ? "#ea580c" : "var(--muted)"} textAnchor="middle">{lab}</text>
        </g>
      );
    });
  });
  const nodes = Object.keys(LB_NODES).map(id => {
    const nd = LB_NODES[id];
    const [x, y] = LB_POS[id];
    const inReach = reach.includes(id);
    const dim = path.length && !inReach && !onPath(id) ? 0.28 : 1;
    if (nd.kind === "leaf") {
      const isNow = fig.leaf === id;
      const sorted = nd.order.map(k => A[k - 1]);
      return (
        <div key={id} style={{ position: "absolute", left: x - LB_LW / 2, top: y - LB_LH / 2, width: LB_LW, height: LB_LH, boxSizing: "border-box", opacity: dim, borderRadius: 10, border: "3px solid " + (isNow ? "#16a34a" : "#86efac"), background: isNow ? "rgba(22,163,74,0.22)" : "rgba(22,163,74,0.08)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2 }}>
          <span style={{ fontSize: 15, fontWeight: 900, color: "var(--fg)", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{isNow ? sorted.join(", ") : nd.order.join(" ")}</span>
          {isNow && <span style={{ fontSize: 12, fontWeight: 800, color: "#15803d" }}>svar</span>}
        </div>
      );
    }
    const on = onPath(id);
    const va = A[nd.a - 1], vb = A[nd.b - 1];
    const hl = on ? { bg: "rgba(234, 88, 12, 0.18)", bd: "#ea580c", col: "#c2410c" } : { bg: "var(--surface)", bd: "#94a3b8", col: "var(--fg)" };
    return (
      <div key={id} style={{ position: "absolute", left: x - LB_NW / 2, top: y - LB_NH / 2, width: LB_NW, height: LB_NH, boxSizing: "border-box", opacity: dim, borderRadius: 12, border: "2px solid " + hl.bd, background: on ? "rgba(250, 204, 21, 0.14)" : "var(--surface)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3, transition: "opacity .2s" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 36, height: 30, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid " + V4.A, borderRadius: 7, background: "rgba(15, 148, 136, 0.14)", color: V4.A, fontWeight: 900, fontSize: 17 }}>{va}</span>
          <span style={{ fontWeight: 900, fontSize: 15, color: "var(--fg)" }}>≤</span>
          <span style={{ width: 36, height: 30, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid " + V4.A, borderRadius: 7, background: "rgba(15, 148, 136, 0.14)", color: V4.A, fontWeight: 900, fontSize: 17 }}>{vb}</span>
          <span style={{ fontWeight: 900, fontSize: 15, color: "var(--fg)" }}>?</span>
        </div>
        <span style={{ fontSize: 12, fontWeight: 800, color: hl.col }}>{"A" + nd.a + " og A" + nd.b}</span>
      </div>
    );
  });
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 400 }}>
      <svg width={700} height={400} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {edges}
      </svg>
      {nodes}
      <Tag x={0} y={378} text="Nederst: rekkefølgen av indeksene, minst først" col="var(--muted)" fs={13} align="left" w={420} />
    </div>
  );
}

// Statisk beslutningstre for input ⟨4, 9, 2⟩: den følgte stien er uthevet, og løvet viser rekkefølgen.
export function LbTre() {
  const allNodes = Object.keys(LB_NODES);
  const fig = { path: ["root", "L", "LR"], answers: { root: true, L: false, LR: false }, reach: allNodes, leaf: "LRR", current: "LRR", kind: "tree" };
  return (
    <section style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "10px 0" }}>
      <FitFig w={700} h={400} maxScale={1.2}><LbFig st={{ fig }} /></FitFig>
    </section>
  );
}

// ============ 2. Randomized-Select: én rad, én side videre ============

const RS_X = pos => 120 + (pos - 1) * 104;

export function RsFig({ st }) {
  const f = st.fig || {};
  const arr = f.arr || [];
  const p = f.p, r = f.r;
  const drop = f.drop || [], dropSide = f.dropSide || [];
  const cellRole = pos => {
    if (f.done === pos) return "done";
    if (f.pivot === pos) return "pivot";
    if (f.j === pos) return "j";
    if ((f.le || []).includes(pos)) return "le";
    if ((f.gt || []).includes(pos)) return "gt";
    return "idle";
  };
  const roleStyle = {
    done: { bg: FILL.done.bg, bd: "#16a34a", col: "#15803d" },
    pivot: { bg: FILL.pivot.bg, bd: "#db2777", col: "#be185d" },
    j: { bg: "rgba(234, 88, 12, 0.18)", bd: "#ea580c", col: "#c2410c" },
    le: { bg: FILL.le.bg, bd: "#2563eb", col: "#1d4ed8" },
    gt: { bg: FILL.gt.bg, bd: "#7c3aed", col: "#6d28d9" },
    idle: { bg: "transparent", bd: "#94a3b8", col: "var(--muted)" }
  };
  const isDropped = pos => pos !== f.done && (drop.includes(pos) || dropSide.includes(pos));
  const swap = f.swap;
  const cx = pos => RS_X(pos) + 28;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 300 }}>
      {/* i-rangen til venstre */}
      <Tag x={0} y={22} text="Søker etter" col="var(--muted)" fs={13} w={120} align="left" />
      <Pill x={22} y={58} w={72} h={34} col={V4.i} text={"i = " + (f.i !== undefined ? f.i : "")} fs={15} />
      {/* p og r over cellene */}
      {p !== undefined && <Pill x={RS_X(p) + 4} y={44} w={48} h={26} col={V4.p} text={"p"} fs={14} />}
      {r !== undefined && <Pill x={RS_X(r) + 4} y={44} w={48} h={26} col={V4.r} text={"r"} fs={14} />}
      {p !== undefined && <Tag x={RS_X(p) + 28} y={18} text={"p = " + p} col={V4.p} fs={13} />}
      {/* området p..r som en ramme */}
      {p !== undefined && r !== undefined && (
        <div style={{ position: "absolute", left: RS_X(p) - 8, top: 78, width: RS_X(r) - RS_X(p) + 72, height: 74, boxSizing: "border-box", border: "2px dashed " + "var(--muted)", borderRadius: 12 }} />
      )}
      {arr.map((v, idx) => {
        const pos = idx + 1;
        const role = cellRole(pos);
        const dropped = isDropped(pos);
        const rs = roleStyle[role];
        return (
          <Sq key={"c" + pos} x={RS_X(pos)} y={88} w={56} h={56} bg={rs.bg} bd={dropped ? "#94a3b8" : rs.bd} col={dropped ? "#94a3b8" : rs.col} text={v} dashed={dropped} opacity={dropped ? 0.45 : 1} />
        );
      })}
      {arr.map((v, idx) => {
        const pos = idx + 1;
        const dropped = isDropped(pos);
        return <Pill key={"ip" + pos} x={RS_X(pos) + 11} y={152} w={34} h={26} col={dropped ? "#94a3b8" : "var(--fg)"} text={pos} fs={14} opacity={dropped ? 0.5 : 1} />;
      })}
      {dropSide.length > 0 && <Tag x={RS_X(dropSide[0]) + 28 + (dropSide.length - 1) * 52} y={194} text="forkastet" col="#64748b" fs={13} w={160} />}
      {swap && (
        <svg width={700} height={300} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
          <defs>
            <marker id="rs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0,0 L10,5 L0,10 z" fill="#db2777" />
            </marker>
          </defs>
          <path d={`M ${cx(swap[0])} 186 Q ${(cx(swap[0]) + cx(swap[1])) / 2} 246 ${cx(swap[1])} 186`} fill="none" stroke="#db2777" strokeWidth="3" markerEnd="url(#rs-arr)" />
          <text x={(cx(swap[0]) + cx(swap[1])) / 2} y={246} textAnchor="middle" fontSize="13" fontWeight="800" fill="#be185d">bytt</text>
        </svg>
      )}
      {f.pivot !== undefined && f.pivot !== null && f.j === undefined && (
        <Tag x={RS_X(f.pivot) + 28} y={230} text="pivot" col="#be185d" fs={13} w={80} />
      )}
      <div style={{ position: "absolute", left: 0, top: 268, width: 700, display: "flex", gap: 14, flexWrap: "wrap", fontSize: 13, fontWeight: 700, color: "var(--muted)" }}>
        <span><span style={{ color: "#1d4ed8" }}>■</span> ≤ x</span>
        <span><span style={{ color: "#6d28d9" }}>■</span> &gt; x</span>
        <span><span style={{ color: "#be185d" }}>■</span> pivot x</span>
        <span><span style={{ color: "#15803d" }}>■</span> på sin plass</span>
        <span>grå, stiplet: forkastet</span>
      </div>
    </div>
  );
}

// ============ 3. Counting-Sort: A, C og B ============

const CS_XA = j => 96 + (j - 1) * 84;   // j er 1-basert
const CS_XC = c => 96 + c * 84;          // c er 0-basert
const CS_XB = pos => 96 + (pos - 1) * 84;

export function CsFig({ st }) {
  const f = st.fig || {};
  const A = f.A || [], mark = f.mark || [], C = f.C || [], B = f.B || [];
  const j = f.jA, c = f.cIdx, pos = f.pos, bAct = f.bActive;
  const lookup = f.cArrow && j && c !== null && c !== undefined;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 370 }}>
      <Tag x={0} y={60} text="A" col={A_COL} fs={22} w={60} align="left" />
      <Tag x={0} y={160} text="C" col={C_COL} fs={22} w={60} align="left" />
      <Tag x={0} y={270} text="B" col={B_COL} fs={22} w={60} align="left" />
      {/* A: pilene over, verdiene under */}
      {A.map((v, k) => {
        const jj = k + 1;
        const act = jj === j;
        return <Pill key={"pa" + k} x={CS_XA(jj) + 11} y={0} w={34} h={26} col={act ? V4.j : "var(--muted)"} text={jj} fs={14} />;
      })}
      {A.map((v, k) => {
        const jj = k + 1;
        const act = jj === j;
        const done = f.phase === "place" || f.phase === "dec" ? false : false;
        return (
          <Sq key={"a" + k} x={CS_XA(jj)} y={34} w={56} h={56}
            bg={act ? "rgba(234, 88, 12, 0.18)" : "rgba(15, 148, 136, 0.10)"} bd={act ? V4.j : A_COL}
            col={act ? "#c2410c" : A_COL} text={v + (mark[k] || "")} />
        );
      })}
      {/* C */}
      {C.map((v, cc) => {
        const act = cc === c;
        return (
          <Sq key={"c" + cc} x={CS_XC(cc)} y={134} w={56} h={56}
            bg={act ? "rgba(77, 124, 15, 0.22)" : "rgba(77, 124, 15, 0.08)"} bd={act ? C_COL : "#84a04f"}
            col={act ? C_COL : "var(--fg)"} text={v} />
        );
      })}
      {C.map((v, cc) => (
        <Pill key={"pc" + cc} x={CS_XC(cc) + 11} y={196} w={34} h={26} col={cc === c ? C_COL : "var(--muted)"} text={cc} fs={14} />
      ))}
      {/* B */}
      {B.map((item, k) => {
        const p1 = k + 1;
        const act = p1 === bAct;
        const filled = item !== null;
        return (
          <Sq key={"b" + k} x={CS_XB(p1)} y={252} w={56} h={56}
            bg={act ? "rgba(79, 70, 229, 0.25)" : filled ? "rgba(79, 70, 229, 0.10)" : "transparent"}
            bd={act ? B_COL : filled ? "#6366f1" : "#94a3b8"}
            dashed={!filled} col={filled ? B_COL : "#94a3b8"}
            text={filled ? item.v + (item.mark || "") : ""} />
        );
      })}
      {B.map((item, k) => (
        <Pill key={"pb" + k} x={CS_XB(k + 1) + 11} y={316} w={34} h={26} col={k + 1 === bAct ? B_COL : "var(--muted)"} text={k + 1} fs={14} />
      ))}
      {/* Oppslag: A[j] peker på C[A[j]] */}
      {lookup && (
        <svg width={700} height={370} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
          <defs>
            <marker id="cs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0,0 L10,5 L0,10 z" fill={C_COL} />
            </marker>
          </defs>
          <line x1={CS_XA(j) + 28} y1={92} x2={CS_XC(c) + 28} y2={132} stroke={C_COL} strokeWidth="3" markerEnd="url(#cs-arr)" />
        </svg>
      )}
      {lookup && <Tag x={CS_XC(c) + 62} y={100} text={`C[${A[j - 1]}]`} col={C_COL} fs={14} align="left" w={90} />}
      {f.phase === "place" && pos && (
        <Tag x={CS_XB(pos) + 28} y={346} text={`B[${pos}]`} col={B_COL} fs={14} w={80} />
      )}
    </div>
  );
}

// ============ 4. Radix-Sort: hele tall flyttes, aktivt siffer markeres ============

const RX_X = k => 120 + k * 150;

function RxNumber({ v, x, y, digit, ties, tiedOn, dim }) {
  const s = String(v).padStart(3, "0");
  const w = 130, h = 56;
  // sifrene: hundrere (venstre), tiere, enere (høyre)
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", opacity: dim ? 0.45 : 1, transition: "left .45s ease, top .45s ease, opacity .2s" }}>
      <div style={{ position: "absolute", left: -6, top: -6, width: w + 12, height: h + 12, boxSizing: "border-box", borderRadius: 14, border: tiedOn ? "2px dashed #0891b2" : "2px solid transparent" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 10, border: "3px solid var(--fg)", background: "var(--surface)", display: "flex", alignItems: "center", justifyContent: "center", gap: 4, boxSizing: "border-box" }}>
        {[0, 1, 2].map(t => {
          const dPos = 3 - t; // 3 = hundrere, 1 = enere
          const act = digit === dPos;
          return (
            <span key={t} style={{ width: 34, height: 40, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 6, border: act ? "3px solid " + V4.d : "1px solid transparent", background: act ? "rgba(202, 138, 4, 0.28)" : "transparent", color: act ? "var(--fg)" : "var(--muted)", fontWeight: 900, fontSize: 24, fontVariantNumeric: "tabular-nums" }}>{s[t]}</span>
          );
        })}
      </div>
    </div>
  );
}

export function RxFig({ st }) {
  const f = st.fig || {};
  const rowIn = f.rowIn || [];
  const rowOut = f.rowOut;
  const digit = f.digit;
  const ties = f.ties || [];
  const yIn = 52, yOut = 186;
  const lines = [];
  if (rowOut) {
    rowIn.forEach((v, k) => {
      const to = rowOut.indexOf(v);
      if (to < 0) return;
      const x1 = RX_X(k) + 65, y1 = yIn + 56 + 14;
      const x2 = RX_X(to) + 65, y2 = yOut - 14;
      lines.push(<line key={"l" + v} x1={x1} y1={y1} x2={x2} y2={y2} stroke={v === ties[0] || ties.includes(v) ? "#0891b2" : "#94a3b8"} strokeWidth={ties.includes(v) ? 3 : 2} />);
    });
  }
  const label = f.passLabel || "";
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 290 }}>
      <Tag x={0} y={14} text={label} col="var(--fg)" fs={15} align="left" w={150} />
      <Tag x={0} y={yIn + 14} text="Før" col="var(--muted)" fs={13} align="left" w={60} />
      {rowIn.map((v, k) => (
        <RxNumber key={"in" + v} v={v} x={RX_X(k)} y={yIn} digit={digit} tiedOn={ties.includes(v)} ties={ties} dim={false} />
      ))}
      {rowOut && (
        <svg width={700} height={290} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
          {lines}
        </svg>
      )}
      {rowOut && <Tag x={0} y={yOut + 14} text="Etter" col="var(--muted)" fs={13} align="left" w={60} />}
      {rowOut && rowOut.map((v, k) => (
        <RxNumber key={"out" + v} v={v} x={RX_X(k)} y={yOut} digit={digit} tiedOn={false} ties={[]} dim={false} />
      ))}
      <div style={{ position: "absolute", left: 0, top: 250, width: 700, display: "flex", gap: 14, flexWrap: "wrap", fontSize: 13, fontWeight: 700, color: "var(--muted)" }}>
        <span><span style={{ color: V4.d }}>■</span> aktivt siffer</span>
        <span><span style={{ color: "#0891b2" }}>- -</span> like siffer: stabilitet</span>
      </div>
    </div>
  );
}

// ============ 5. Bucket-Sort: input, bøtter, sortering og resultat ============

const BK_XIN = k => 110 + k * 116;
const BK_XB = b => 110 + b * 120;

export function BkFig({ st }) {
  const f = st.fig || {};
  const input = f.input || [];
  const inputDone = f.inputDone || [];
  const B = f.B || [];
  const mv = f.moving;
  const sort = f.sorting;
  const result = f.result || [];
  const f2 = v => v.toFixed(2);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 420 }}>
      <Tag x={0} y={36} text="A" col={A_COL} fs={22} w={60} align="left" />
      {input.map((v, k) => {
        const act = mv && mv.i === k + 1;
        const gone = inputDone.includes(k + 1);
        return (
          <Sq key={"ia" + k} x={BK_XIN(k)} y={20} w={76} h={46} bg={act ? "rgba(234, 88, 12, 0.18)" : "rgba(15, 148, 136, 0.10)"} bd={act ? V4.j : A_COL} col={act ? "#c2410c" : A_COL} fs={17} text={f2(v)} opacity={gone && !act ? 0.4 : 1} />
        );
      })}
      {input.map((v, k) => (
        <Pill key={"ipa" + k} x={BK_XIN(k) + 21} y={74} w={34} h={24} col={mv && mv.i === k + 1 ? V4.j : "var(--muted)"} text={k + 1} fs={13} />
      ))}
      {/* bøtter */}
      {B.map((list, b) => {
        const act = mv && mv.b === b;
        const sb = sort && sort.b === b;
        return (
          <div key={"bk" + b} style={{ position: "absolute", left: BK_XB(b), top: 140, width: 100, height: 226, boxSizing: "border-box", border: "2px dashed " + (act || sb ? B_COL : "#94a3b8"), borderRadius: 12, background: act || sb ? "rgba(79, 70, 229, 0.06)" : "transparent" }}>
            {list.map((v, t) => {
              const isKey = sb && sort.key === v;
              const isMoved = sb && sort.moved !== null && sort.moved !== undefined && sort.list[sort.moved] === v && v !== sort.key;
              return (
                <Sq key={"bv" + b + "-" + t + "-" + v} x={20} y={12 + t * 44} w={60} h={36} fs={15}
                  bg={isKey ? "rgba(124, 58, 237, 0.20)" : isMoved ? "rgba(234, 88, 12, 0.18)" : "rgba(15, 148, 136, 0.10)"}
                  bd={isKey ? V4.key : isMoved ? V4.j : A_COL} col={isKey ? "#6d28d9" : isMoved ? "#c2410c" : A_COL} text={f2(v)} />
              );
            })}
            <Pill x={33} y={198} w={34} h={24} col={act || sb ? B_COL : "var(--muted)"} text={b} fs={13} />
          </div>
        );
      })}
      {B.map((_, b) => <Tag key={"bl" + b} x={BK_XB(b) + 50} y={122} text={`B[${b}]`} col={B_COL} fs={13} w={90} />)}
      {/* resultat */}
      <Tag x={0} y={380} text="Resultat" col="var(--fg)" fs={14} align="left" w={100} />
      {result.map((v, k) => (
        <Sq key={"ro" + k} x={110 + k * 110} y={364} w={76} h={46} bg="rgba(22, 163, 74, 0.16)" bd="#16a34a" col="#15803d" fs={17} text={f2(v)} />
      ))}
      {mv && (
        <svg width={700} height={420} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
          <defs>
            <marker id="bk-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0,0 L10,5 L0,10 z" fill={V4.j} />
            </marker>
          </defs>
          <line x1={BK_XIN(mv.i - 1) + 38} y1={70} x2={BK_XB(mv.b) + 50} y2={140} stroke={V4.j} strokeWidth="3" markerEnd="url(#bk-arr)" />
        </svg>
      )}
    </div>
  );
}

// ============ Select (statisk): grupper på fem, medianer og median av medianer ============

export function SelectFig() {
  const groups = [[9, 1, 7, 3, 5], [12, 4, 8, 2, 10], [6, 14, 11, 13, 15]];
  const meds = groups.map(g => [...g].sort((a, b) => a - b)[2]);
  const pivot = [...meds].sort((a, b) => a - b)[1];
  const lo = [1, 2, 3, 4, 5, 6, 7];
  const hi = [9, 10, 11, 12, 13, 14, 15];
  const box = (v, key, extra = {}) => (
    <span key={key} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 44, height: 44, boxSizing: "border-box", borderRadius: 8, border: "3px solid " + (extra.bd || "var(--fg)"), background: extra.bg || "var(--surface)", color: extra.col || "var(--fg)", fontWeight: 900, fontSize: 18, fontVariantNumeric: "tabular-nums" }}>{v}</span>
  );
  const gBox = (g, gi) => (
    <div key={"g" + gi} style={{ border: "2px dashed #16a34a", borderRadius: 12, padding: 6, display: "flex", gap: 6 }}>
      {g.map((v, k) => box(v, k, v === meds[gi] ? { bd: "#ea580c", bg: "rgba(234, 88, 12, 0.18)", col: "#c2410c" } : {}))}
    </div>
  );
  const sec = (title, body, arrow) => (
    <div style={{ marginTop: 10 }}>
      <div style={{ fontSize: 13, fontWeight: 800, color: "var(--muted)", marginBottom: 4 }}>{title}</div>
      {body}
      {arrow && <div aria-hidden="true" style={{ textAlign: "center", fontSize: 20, fontWeight: 900, color: "var(--muted)", lineHeight: 1, marginTop: 4 }}>↓</div>}
    </div>
  );
  return (
    <div style={{ padding: 6 }}>
      {sec("1. Del i grupper på fem tall", <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>{groups.map(gBox)}</div>, true)}
      {sec("2. Finn medianen i hver gruppe (oransje)", <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        {meds.map((m, k) => box(m, k, { bd: "#ea580c", bg: "rgba(234, 88, 12, 0.18)", col: "#c2410c" }))}
      </div>, true)}
      {sec("3. Medianen av medianene er pivot (rosa)", <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        {box(pivot, "piv", { bd: "#db2777", bg: "rgba(219, 39, 119, 0.18)", col: "#be185d" })}
        <span style={{ fontSize: 14, fontWeight: 700, color: "var(--muted)" }}>median av {meds.join(", ")}</span>
      </div>, true)}
      {sec("4. Del rundt pivot: ≤ x til venstre, > x til høyre", <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
        <span style={{ border: "2px solid #2563eb", borderRadius: 10, padding: 6, display: "flex", gap: 5 }}>{lo.map((v, k) => box(v, "l" + k, { bd: "#2563eb", bg: FILL.le.bg, col: "#1d4ed8" }))}</span>
        {box(pivot, "pp", { bd: "#16a34a", bg: FILL.done.bg, col: "#15803d" })}
        <span style={{ border: "2px solid #7c3aed", borderRadius: 10, padding: 6, display: "flex", gap: 5 }}>{hi.map((v, k) => box(v, "h" + k, { bd: "#7c3aed", bg: FILL.gt.bg, col: "#6d28d9" }))}</span>
      </div>)}
      <div style={{ marginTop: 10, fontSize: 14, color: "var(--muted)", fontWeight: 700 }}>
        Pivot har rang 8 av 15. Vi trenger bare den siden som inneholder det vi leter etter.
      </div>
    </div>
  );
}
