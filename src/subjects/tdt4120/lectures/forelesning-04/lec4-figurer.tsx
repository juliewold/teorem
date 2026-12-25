// Figurene for forelesning 4. Hver figur har fast størrelse i piksler og skaleres av FitFig.
// Tallene og rollene kommer fra steg-filen (lec4-steg.ts), slik at figur, variabelpanel og gul boks viser samme steg.
import type { ReactNode } from "react";
import { V4, Sq, Pill, Tag, chip } from "./lec4-felles";
import { FitFig } from "../../../../components/lesson/StepPlayer/FitFig";
import { LB_NODES, LB_A, type BkView, type CsView, type RsView, type RxView } from "./lec4-steg";

const A_COL = V4.A, B_COL = V4.B, C_COL = V4.C;

// ============ 1. Beslutningstre (n = 3): tallbokser i hver node, stien og rekkefølgen ============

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
          <span style={{ width: 36, height: 30, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid " + V4.A, borderRadius: 7, background: "rgba(15, 148, 136, 0.14)", color: V4.A, fontWeight: 600, fontSize: 17 }}>{va}</span>
          <span style={{ fontWeight: 600, fontSize: 15, color: "var(--fg)" }}>≤</span>
          <span style={{ width: 36, height: 30, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid " + V4.A, borderRadius: 7, background: "rgba(15, 148, 136, 0.14)", color: V4.A, fontWeight: 600, fontSize: 17 }}>{vb}</span>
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
      <Tag x={0} y={378} text="Ja går til venstre, nei til høyre. Løvene viser indeksene i sortert rekkefølge, minst først." col="var(--muted)" fs={13} align="left" w={680} />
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

// ============ 2. Randomized-Select: én rad, én side videre ============

const RS_X = (pos: number) => 120 + (pos - 1) * 104;

export function RsFig({ f }: { f: RsView }) {
  const { arr, p, r, drop, dropSide } = f;
  const cellRole = (pos: number) => {
    if (f.done === pos) return "done";
    if (f.pivot === pos) return "pivot";
    if (f.j === pos) return "j";
    if (f.le.includes(pos)) return "le";
    if (f.gt.includes(pos)) return "gt";
    return "idle";
  };
  // Rollene i figuren er brikkene fra lec4-felles: grønn = på sin plass, rosa = pivot, oransje = j, blå = ≤ x, lilla = > x.
  const ROLE_KEY: Record<string, string> = { done: "g", pivot: "x", j: "j", le: "i", gt: "key" };
  const isDropped = (pos: number) => pos !== f.done && (drop.includes(pos) || dropSide.includes(pos));
  const swap = f.swap;
  const cx = (pos: number) => RS_X(pos) + 28;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 300 }}>
      {/* i-rangen til venstre */}
      <Tag x={0} y={22} text="Søker etter" col="var(--muted)" fs={13} w={120} align="left" />
      <Pill x={22} y={58} w={72} h={34} role="i" text={"i = " + f.i} fs={15} />
      {/* p og r over cellene */}
      {p !== undefined && <Pill x={RS_X(p) + 4} y={44} w={48} h={26} role="p" text={"p"} fs={14} />}
      {r !== undefined && <Pill x={RS_X(r) + 4} y={44} w={48} h={26} role="r" text={"r"} fs={14} />}
      {p !== undefined && <Tag x={RS_X(p) + 28} y={18} text={"p = " + p} col={V4.p} fs={13} />}
      {/* området p..r som en ramme */}
      {p !== undefined && r !== undefined && (
        <div style={{ position: "absolute", left: RS_X(p) - 8, top: 78, width: RS_X(r) - RS_X(p) + 72, height: 74, boxSizing: "border-box", border: "2px dashed var(--muted)", borderRadius: 12 }} />
      )}
      {arr.map((v, idx) => {
        const pos = idx + 1;
        const role = cellRole(pos);
        const dropped = isDropped(pos);
        const key = ROLE_KEY[role];
        const look: { role?: string; bg?: string; bd?: string; col?: string } = dropped ? { bg: "transparent", bd: "#94a3b8", col: "#94a3b8" } : key ? { role: key } : { bg: "transparent", bd: "#94a3b8", col: "var(--muted)" };
        return (
          <Sq key={"c" + pos} x={RS_X(pos)} y={88} w={56} h={56} {...look} text={v} dashed={dropped} opacity={dropped ? 0.45 : 1} />
        );
      })}
      {arr.map((_, idx) => {
        const pos = idx + 1;
        const dropped = isDropped(pos);
        // Indeksen under en celle har samme farge som pekeren eller rollen som står der, slik som i den gule boksen.
        const pr = pos === r ? "r" : pos === p ? "p" : pos === f.pivot ? "x" : pos === f.j ? "j" : "b";
        return <Pill key={"ip" + pos} x={RS_X(pos) + 11} y={152} w={34} h={26} role={dropped ? undefined : pr} col={dropped ? "#94a3b8" : undefined} text={pos} fs={14} opacity={dropped ? 0.5 : 1} />;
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
          <text x={(cx(swap[0]) + cx(swap[1])) / 2} y={246} textAnchor="middle" fontSize="13" fontWeight="600" fill="#be185d">bytt</text>
        </svg>
      )}
      {f.pivot !== undefined && f.j === undefined && (
        <Tag x={RS_X(f.pivot) + 28} y={230} text="pivot" col="#be185d" fs={13} w={80} />
      )}
    </div>
  );
}

// ============ 3. Counting-Sort: A, C og B ============

const CS_XA = (j: number) => 96 + (j - 1) * 84;   // j er 1-basert
const CS_XC = (c: number) => 96 + c * 84;          // c er 0-basert
const CS_XB = (pos: number) => 96 + (pos - 1) * 84;

export function CsFig({ f }: { f: CsView }) {
  const { A, mark, C, B } = f;
  const j = f.jA, c = f.cIdx, pos = f.pos, bAct = f.bActive;
  const lookup = f.cArrow && j !== undefined && c !== undefined;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 370 }}>
      <Tag x={0} y={60} text="A" col={A_COL} fs={22} w={60} align="left" />
      <Tag x={0} y={160} text="C" col={C_COL} fs={22} w={60} align="left" />
      <Tag x={0} y={270} text="B" col={B_COL} fs={22} w={60} align="left" />
      {/* A: pilene over, verdiene under */}
      {A.map((_, k) => {
        const jj = k + 1;
        const act = jj === j;
        return <Pill key={"pa" + k} x={CS_XA(jj) + 11} y={0} w={34} h={26} role={act ? "j" : "b"} text={jj} fs={14} />;
      })}
      {A.map((v, k) => {
        const jj = k + 1;
        const act = jj === j;
        return <Sq key={"a" + k} x={CS_XA(jj)} y={34} w={56} h={56} role={act ? "j" : "A"} text={v + mark[k]} />;
      })}
      {/* C */}
      {C.map((v, cc) => <Sq key={"c" + cc} x={CS_XC(cc)} y={134} w={56} h={56} role="C" text={v} />)}
      {C.map((_, cc) => (
        <Pill key={"pc" + cc} x={CS_XC(cc) + 11} y={196} w={34} h={26} role={cc === c ? "C" : "b"} text={cc} fs={14} />
      ))}
      {/* B: tomme plasser er stiplede, fylte er B-farge, og grønne når algoritmen er ferdig */}
      {B.map((item, k) => {
        const p1 = k + 1;
        const act = p1 === bAct;
                const look = item === null ? { bg: "transparent", bd: "#94a3b8", col: "#94a3b8" } : { role: f.done ? "g" : act ? "j" : "B" };
        return (
          <Sq key={"b" + k} x={CS_XB(p1)} y={252} w={56} h={56} {...look} dashed={item === null}
            text={item === null ? "" : item.v + item.mark} />
        );
      })}
      {B.map((_, k) => (
        <Pill key={"pb" + k} x={CS_XB(k + 1) + 11} y={316} w={34} h={26} role={k + 1 === bAct ? "B" : "b"} text={k + 1} fs={14} />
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
      {pos !== undefined && (
        <Tag x={CS_XB(pos) + 28} y={346} text={`B[${pos}]`} col={B_COL} fs={14} w={80} />
      )}
    </div>
  );
}

// ============ 4. Radix-Sort: hele tall flyttes, aktivt siffer markeres ============

const RX_X = (k: number) => 120 + k * 150;

function RxNumber({ v, x, y, digit, tiedOn = false, final = false }: { v: number; x: number; y: number; digit?: number; tiedOn?: boolean; final?: boolean }) {
  const box = final ? chip("g") : chip("b");
  const s = String(v).padStart(3, "0");
  const w = 130, h = 56;
  // sifrene: hundrere (venstre), tiere, enere (høyre)
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", transition: "left .45s ease, top .45s ease" }}>
      <div style={{ position: "absolute", left: -6, top: -6, width: w + 12, height: h + 12, boxSizing: "border-box", borderRadius: 14, border: tiedOn ? "2px dashed #0891b2" : "2px solid transparent" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 10, border: `3px solid ${box.border}`, background: box.background, display: "flex", alignItems: "center", justifyContent: "center", gap: 4, boxSizing: "border-box" }}>
        {[0, 1, 2].map(t => {
          const dPos = 3 - t; // 3 = hundrere, 1 = enere
          const act = digit === dPos;
          return (
            <span key={t} style={{ width: 34, height: 40, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 6, border: act ? "3px solid " + chip("i").border : "1px solid transparent", background: act ? chip("i").background : "transparent", color: act ? chip("i").color : "#57534e", fontWeight: 600, fontSize: 24, fontVariantNumeric: "tabular-nums" }}>{s[t]}</span>
          );
        })}
      </div>
    </div>
  );
}

export function RxFig({ f }: { f: RxView }) {
  const { rowIn, rowOut, digit, ties } = f;
  const yIn = 52, yOut = 186;
  const lines: ReactNode[] = [];
  if (rowOut) {
    rowIn.forEach((v, k) => {
      const to = rowOut.indexOf(v);
      if (to < 0) return;
      const x1 = RX_X(k) + 65, y1 = yIn + 56 + 14;
      const x2 = RX_X(to) + 65, y2 = yOut - 14;
      lines.push(<line key={"l" + v} x1={x1} y1={y1} x2={x2} y2={y2} stroke={ties.includes(v) ? "#0891b2" : "#94a3b8"} strokeWidth={ties.includes(v) ? 3 : 2} />);
    });
  }
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 290 }}>
      <Tag x={0} y={14} text={f.passLabel} col="var(--fg)" fs={15} align="left" w={150} />
      <Tag x={0} y={yIn + 14} text="Før" col="var(--muted)" fs={13} align="left" w={60} />
      {rowIn.map((v, k) => (
        <RxNumber key={"in" + v} v={v} x={RX_X(k)} y={yIn} digit={digit} tiedOn={ties.includes(v)} />
      ))}
      {rowOut && (
        <svg width={700} height={290} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
          {lines}
        </svg>
      )}
      {rowOut && <Tag x={0} y={yOut + 14} text="Etter" col="var(--muted)" fs={13} align="left" w={60} />}
      {rowOut && rowOut.map((v, k) => (
        <RxNumber key={"out" + v} v={v} x={RX_X(k)} y={yOut} digit={digit} final={f.sorted} />
      ))}
    </div>
  );
}

// ============ 5. Bucket-Sort: input, bøtter, sortering og resultat ============

const BK_XIN = (k: number) => 110 + k * 116;
const BK_XB = (b: number) => 110 + b * 120;

export function BkFig({ f }: { f: BkView }) {
  const { input, inputDone, B, moving: mv, sorting: sort, result = [] } = f;
  const f2 = (v: number) => v.toFixed(2);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 420 }}>
      <Tag x={0} y={36} text="A" col={A_COL} fs={22} w={60} align="left" />
      {input.map((v, k) => {
        const act = mv && mv.i === k + 1;
        const gone = inputDone.includes(k + 1);
        return (
          <Sq key={"ia" + k} x={BK_XIN(k)} y={20} w={76} h={46} role={act ? "i" : "A"} fs={17} text={f2(v)} opacity={gone && !act ? 0.4 : 1} />
        );
      })}
      {input.map((_, k) => (
        <Pill key={"ipa" + k} x={BK_XIN(k) + 21} y={74} w={34} h={24} role={mv && mv.i === k + 1 ? "i" : "b"} text={k + 1} fs={13} />
      ))}
      {/* bøtter */}
      {B.map((list, b) => {
        const act = mv?.b === b;
        const sb = sort?.b === b;
        return (
          <div key={"bk" + b} style={{ position: "absolute", left: BK_XB(b), top: 140, width: 100, height: 226, boxSizing: "border-box", border: "2px dashed " + (act || sb ? (sb ? V4.i : B_COL) : "#94a3b8"), borderRadius: 12, background: act || sb ? "rgba(79, 70, 229, 0.06)" : "transparent" }}>
            {list.map((v, t) => {
              const isKey = sb && sort.key === v;
              const isMoved = sb && sort.moved !== undefined && sort.list[sort.moved] === v && v !== sort.key;
              return (
                <Sq key={"bv" + b + "-" + t + "-" + v} x={20} y={12 + t * 44} w={60} h={36} fs={15}
                  role={isKey ? "key" : isMoved ? "j" : "A"} text={f2(v)} />
              );
            })}
            <Pill x={33} y={198} w={34} h={24} role={sb ? "i" : act ? "B" : "b"} text={b} fs={13} />
          </div>
        );
      })}
      {B.map((_, b) => <Tag key={"bl" + b} x={BK_XB(b) + 50} y={122} text={`B[${b}]`} col={B_COL} fs={13} w={90} />)}
      {/* resultat */}
      <Tag x={0} y={380} text="Resultat" col="var(--fg)" fs={14} align="left" w={100} />
      {result.map((v, k) => (
        <Sq key={"ro" + k} x={110 + k * 110} y={364} w={76} h={46} role="g" fs={17} text={f2(v)} />
      ))}
      {mv && (
        <svg width={700} height={420} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
          <defs>
            <marker id="bk-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0,0 L10,5 L0,10 z" fill={V4.i} />
            </marker>
          </defs>
          <line x1={BK_XIN(mv.i - 1) + 38} y1={70} x2={BK_XB(mv.b) + 50} y2={140} stroke={V4.i} strokeWidth="3" markerEnd="url(#bk-arr)" />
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
  const box = (v: number, key: string | number, role?: string) => (
    <span key={key} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 44, height: 44, boxSizing: "border-box", borderRadius: 8, border: "3px solid " + (role ? chip(role).border : "var(--fg)"), background: role ? chip(role).background : "var(--surface)", color: role ? chip(role).color : "var(--fg)", fontWeight: 600, fontSize: 18, fontVariantNumeric: "tabular-nums" }}>{v}</span>
  );
  const gBox = (g: number[], gi: number) => (
    <div key={"g" + gi} style={{ border: "2px dashed #16a34a", borderRadius: 12, padding: 6, display: "flex", gap: 6 }}>
      {g.map((v, k) => box(v, k, v === meds[gi] ? "j" : undefined))}
    </div>
  );
  const sec = (title: string, body: ReactNode, arrow = false) => (
    <div style={{ marginTop: 10 }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: "var(--muted)", marginBottom: 4 }}>{title}</div>
      {body}
      {arrow && <div aria-hidden="true" style={{ textAlign: "center", fontSize: 20, fontWeight: 600, color: "var(--muted)", lineHeight: 1, marginTop: 4 }}>↓</div>}
    </div>
  );
  return (
    <div style={{ padding: 6 }}>
      {sec("1. Del i grupper på fem tall", <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>{groups.map(gBox)}</div>, true)}
      {sec("2. Finn medianen i hver gruppe (oransje)", <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        {meds.map((m, k) => box(m, k, "j"))}
      </div>, true)}
      {sec("3. Medianen av medianene er pivot (rosa)", <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        {box(pivot, "piv", "x")}
        <span style={{ fontSize: 14, fontWeight: 600, color: "var(--muted)" }}>median av {meds.join(", ")}</span>
      </div>, true)}
      {sec("4. Del rundt pivot: ≤ x til venstre, > x til høyre", <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
        <span style={{ border: "2px solid #2563eb", borderRadius: 10, padding: 6, display: "flex", flexWrap: "wrap", gap: 5 }}>{lo.map((v, k) => box(v, "l" + k, "i"))}</span>
        {box(pivot, "pp", "g")}
        <span style={{ border: "2px solid #7c3aed", borderRadius: 10, padding: 6, display: "flex", flexWrap: "wrap", gap: 5 }}>{hi.map((v, k) => box(v, "h" + k, "key"))}</span>
      </div>)}
      <div style={{ marginTop: 10, fontSize: 14, color: "var(--muted)", fontWeight: 600 }}>
        Pivot har rang 8 av 15, og vi leter etter det 8. minste. Pivot er altså svaret. Ellers fortsetter vi bare i den siden som inneholder det vi leter etter.
      </div>
    </div>
  );
}

// ============ Stabil sortering: like verdier beholder rekkefølgen ============

type Item = { t: string; c: string };
export function StabilFig() {
  const box = ({ t, c }: Item, k: number) => (
    <div key={k} style={{ minWidth: 74, padding: "5px 8px", borderRadius: 8, border: `2px solid ${c}`, background: "var(--surface)", textAlign: "center", fontWeight: 600 }}>{t}</div>
  );
  const row = (label: string, items: readonly Item[], note: string) => (
    <div style={{ margin: "8px 0" }}>
      <div className="small muted">{label}</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "4px 0" }}>{items.map(box)}</div>
      <div className="small">{note}</div>
    </div>
  );
  // Blå (variabel i-fargen) og grå følger --v-i og --muted, og bakgrunnen er --surface. Det gir lesbar tekst i begge moduser.
  const a = { t: "(3, 4)", c: "var(--v-i)" };
  const b = { t: "(3, 2)", c: "var(--fg)" };
  const c = { t: "(1, 5)", c: "var(--muted)" };
  return (
    <section style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 15 }}>Stabil sortering på x</b>
      {row("Input", [a, b, c], "(3, 4) og (3, 2) har samme x = 3. (3, 4) står først i input.")}
      {row("Stabil: like x beholder rekkefølgen", [c, a, b], "(3, 4) står fortsatt før (3, 2).")}
      {row("Ustabil: like x kan bytte plass", [c, b, a], "(3, 2) står nå før (3, 4). Riktig på x, men ikke stabil.")}
    </section>
  );
}
