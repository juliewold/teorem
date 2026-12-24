// Forelesning 9: felles ramme og grafkomponent. Samme oppbygning som Sim8 i forelesning 8:
// figur til venstre, og høyre kolonne med knapper, Mac-kodevindu, variabelpanel og gul forklaringsboks.
import { useContext, type ReactNode } from "react";
import { SimulationPresentation } from "../../../../components/lesson/StepPlayer/simulationPresentation";
import type { CodeLine, NextLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { FitFig } from "../forelesning-04/lec4-felles";
import { VarsPanel9, YellowBox9, VCODE9, WIN9, EDGE9, COMP9, CHIP9, Pill9, tint9, lt9, type Var9 } from "./lec9-farger";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

// Den lille vektede grafen som brukes gjennom hele forelesningen (Kruskal, Prim, snitt og sammenligning).
// 5 noder, 7 kanter, alle vekter ulike. Minimalt spenntre har kantene AB, BC, CD, DE, med vekt 2 + 3 + 4 + 7 = 16.
export const EX_V = ["A", "B", "C", "D", "E"];
export const EX_POS: Record<string, readonly [x: number, y: number]> = { A: [45, 132], B: [150, 52], C: [270, 102], D: [290, 217], E: [130, 237] };
export const EX_E: (readonly [u: string, v: string, w: number])[] = [["A", "B", 2], ["B", "C", 3], ["C", "D", 4], ["B", "D", 5], ["A", "C", 6], ["D", "E", 7], ["C", "E", 8]];
/** Kanten mellom to noder i grafen. Rekkefølgen på nodene har ikke noe å si. */
export function exEdge(u: string, v: string) {
  const edge = EX_E.find(([a, b]) => (a === u && b === v) || (a === v && b === u));
  if (!edge) throw new Error(`Grafen har ingen kant ${u}${v}`);
  return edge;
}
export const EX_W = (u: string, v: string) => exEdge(u, v)[2];
export const EX_ADJ: Record<string, string[]> = { A: ["B", "C"], B: ["A", "C", "D"], C: ["A", "B", "D", "E"], D: ["B", "C", "E"], E: ["C", "D"] };
export const EX_SORTED = [...EX_E].sort((a, b) => a[2] - b[2]);
export const MST_VEKT = 16;

// Graf i SVG. Nodene er faste. Kantene har tilstand (kind) og vekt. Node-fargen viser mengden eller tilstanden.
/** En node. fill er komponentfargen, ring markerer noden vi behandler, og sub er tekst ved siden av. */
export type Node9 = { id: string; x: number; y: number; label?: string; fill?: string; stroke?: string; ring?: string; sub?: string; subCol?: string };
export type EdgeKind9 = keyof typeof EDGE9;
/** En kant. w er etiketten, vanligvis vekten. */
export type Edge9 = { u: string; v: string; w?: string | number; kind?: EdgeKind9 };
type GraphProps = { nodes: readonly Node9[]; edges: readonly Edge9[]; W?: number; H?: number; cutPath?: string };
type Spot = { anchor: "start" | "middle" | "end"; x: number; y: number };
type Point = { x: number; y: number };
export function G9({ nodes, edges, W = 340, H = 280, cutPath }: GraphProps) {
  const R = 20;
  const P: Record<string, Node9 | undefined> = Object.fromEntries(nodes.map(n => [n.id, n]));
  const sty: Record<EdgeKind9, { stroke: string; width: number; dash?: string }> = {
    tree: { stroke: EDGE9.tree, width: 4.5 },
    cur: { stroke: EDGE9.cur, width: 5.5 },
    rej: { stroke: EDGE9.rej, width: 2.5, dash: "6 4" },
    cand: { stroke: EDGE9.cand, width: 2.5, dash: "6 4" },
    plain: { stroke: EDGE9.plain, width: 2 }
  };
  // Plasser vektetiketten der den ikke ligger oppå en annen kant eller en node. Prøver flere posisjoner langs kanten, og begge sider.
  const segDist = (px: number, py: number, a: Point, b: Point) => {
    const dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / L2));
    return Math.hypot(px - (a.x + t * dx), py - (a.y + t * dy));
  };
  const geo = edges.flatMap(e => {
    const a = P[e.u], b = P[e.v];
    if (!a || !b) return [];
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
    return [{ e, a, b, ux: dx / L, uy: dy / L, L }];
  });
  const labelAt: Record<number, Point | undefined> = {};
  geo.forEach((g, i) => {
    if (g.e.w === undefined) return;
    let best: Point | undefined, bestScore = -1;
    for (const t of [0.5, 0.35, 0.65, 0.25, 0.75]) {
      for (const side of [1, -1]) {
        const nx = -g.uy * side, ny = g.ux * side;
        const px = g.a.x + g.ux * g.L * t + nx * 18, py = g.a.y + g.uy * g.L * t + ny * 18;
        let score = 1e9;
        geo.forEach((h, j) => { if (j !== i) score = Math.min(score, segDist(px, py, h.a, h.b)); });
        nodes.forEach(n => { score = Math.min(score, Math.hypot(px - n.x, py - n.y) - R + 6); });
        if (score > bestScore) { bestScore = score; best = { x: px, y: py }; }
      }
    }
    labelAt[i] = best;
  });
  // Tekst under/over/ved siden av en node (sub): velg den posisjonen som ikke ligger oppå en kant.
  const subAt: Record<string, Spot | undefined> = {};
  nodes.forEach(n => {
    if (!n.sub) return;
    const wdt = 7.6 * n.sub.length, half = wdt / 2 + 4;
    const cands: (Spot & { cx: number; cy: number })[] = [
      { anchor: "middle", x: n.x, y: n.y + R + 20, cx: n.x, cy: n.y + R + 15 },
      { anchor: "middle", x: n.x, y: n.y - R - 10, cx: n.x, cy: n.y - R - 15 },
      { anchor: "start", x: n.x + R + 6, y: n.y + 4, cx: n.x + R + 6 + half, cy: n.y + 1 },
      { anchor: "end", x: n.x - R - 6, y: n.y + 4, cx: n.x - R - 6 - half, cy: n.y + 1 }
    ];
    // Etiketten må ligge helt innenfor figuren.
    const inside = (c: Spot) => {
      const l = c.anchor === "start" ? c.x : c.anchor === "end" ? c.x - 2 * half : c.x - half;
      const r = c.anchor === "start" ? c.x + 2 * half : c.anchor === "end" ? c.x : c.x + half;
      return l >= 2 && r <= W - 2 && c.y - 10 >= 2 && c.y + 10 <= H - 2;
    };
    let pick = cands[0], pickScore = -1e9;
    for (const c of cands) {
      if (!inside(c)) continue;
      let score = 1e9;
      geo.forEach(g => { score = Math.min(score, segDist(c.cx, c.cy, g.a, g.b) - half * 0.3); });
      if (score > pickScore) { pickScore = score; pick = c; }
      if (score >= 14) { pick = c; break; }
    }
    subAt[n.id] = pick;
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: W, height: "auto", display: "block", margin: "0 auto", overflow: "hidden" }} role="img" aria-label="Graf">
      {geo.map((g, i) => {
        const s = sty[g.e.kind || "plain"];
        const x1 = g.a.x + g.ux * (R + 2), y1 = g.a.y + g.uy * (R + 2), x2 = g.b.x - g.ux * (R + 2), y2 = g.b.y - g.uy * (R + 2);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: s.stroke }} strokeWidth={s.width} strokeDasharray={s.dash} strokeLinecap="round" />;
      })}
      {geo.map((g, i) => {
        const at = labelAt[i];
        return at && g.e.w !== undefined ? <Pill9 key={"w" + i} x={at.x} y={at.y} text={g.e.w} col={CHIP9.w} /> : null;
      })}
      {cutPath && <path d={cutPath} fill="none" strokeWidth="2.5" strokeDasharray="8 6" style={{ stroke: "var(--fg)" }} />}
      {nodes.map(n => {
        const at = subAt[n.id];
        return (
        <g key={n.id}>
          {n.ring && <circle cx={n.x} cy={n.y} r={R + 6} fill="none" strokeWidth="3" strokeDasharray="5 3" style={{ stroke: n.ring }} />}
          {/* Nøytrale noder er uten fyll og får fargen fra teksten. Rollenoder har lys tint i rollens farge. */}
          <circle cx={n.x} cy={n.y} r={R} strokeWidth={2.5} style={{ fill: n.fill ? tint9(n.fill) : "none", stroke: n.stroke || (n.fill ? n.fill : "var(--fg)") }} />
          {n.label !== "" && <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central" fontSize="17" fontWeight="600" style={{ fill: n.fill ? n.fill : "var(--fg)" }}>{n.label ?? n.id}</text>}
          {n.sub && at && <Pill9 x={at.x} y={at.y} anchor={at.anchor} text={n.sub} col={n.subCol ?? CHIP9.t} fs={12} />}
        </g>
        );
      })}
    </svg>
  );
}

// Felles ramme for simuleringene i forelesning 9.
/** Ett steg: aktive linjer i pseudokoden, variabler, og teksten i den gule boksen. nxt er linjen en test hopper til. */
export type Step9 = {
  line: readonly string[]; banner: string; what: string; why?: string; vars: readonly Var9[]; phase?: string; final?: boolean; nxt?: readonly NextLine[];
};
type Sim9Props<S extends Step9> = {
  steps: readonly S[]; code: readonly CodeLine[]; title: string; macTitle: string; figure: (step: S) => ReactNode;
  figW?: number; figH?: number; extra?: (step: S) => ReactNode; nodeValues?: (step: S) => ReactNode;
};
export function Sim9<S extends Step9>({ steps, code, title, macTitle, figure, figW = 380, figH = 280, extra, nodeValues }: Sim9Props<S>) {
  const { showCode, showExplanation } = useContext(SimulationPresentation);
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  const btn = { minHeight: 32, padding: "4px 9px", fontSize: 14 };
  return (
    <section data-sim="1" style={{ containerType: "inline-size", border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <style>{`.sim9-grid,.sim9-figure-values{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;align-items:start}.sim9-figure-values{align-items:center}@container (min-width:700px){.sim9-grid{grid-template-columns:minmax(0,1.5fr) minmax(300px,1fr)}}@container (min-width:900px){.sim9-figure-values{grid-template-columns:minmax(0,1fr) auto}}`}</style>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "baseline" }}>
        <b style={{ fontSize: 16 }}>{title}</b>
        <span style={{ fontSize: 14, color: "var(--muted)" }}>Steg {cur + 1}/{steps.length}</span>
      </div>
      {st.phase && <div style={{ margin: "6px 0 0", padding: "3px 10px", borderRadius: 10, background: "var(--line)", fontWeight: 600, fontSize: 14, display: "inline-block" }}>{st.phase}</div>}
      <div className="sim9-grid" style={{ marginTop: 6 }}>
        <div style={{ minWidth: 0 }}>
          <div className={nodeValues ? "sim9-figure-values" : undefined}>
            <FitFig w={figW} h={figH} maxScale={1.2}>{figure(st)}</FitFig>
            {nodeValues?.(st)}
          </div>
          {extra && <div style={{ marginTop: 6 }}>{extra(st)}</div>}
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
            <button onClick={S.reset} style={btn}>⏮ Start</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}><SimPlayLabel playing={S.play} /></button>
            <button onClick={S.next} disabled={cur >= steps.length - 1} style={btn}>Neste ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
          </div>
          {showCode && <ReservertHoyde steg={steps} st={st} aktiv={[...st.line]} vis={(s, a) => (
            <div style={{ marginTop: 6 }}>
              <PseudocodeWindow lines={code} active={a} next={s.nxt} title={macTitle} colors={VCODE9} colorVars={WIN9} fontSize="clamp(12px, 2.4vw, 15px)" />
            </div>
          )} />}
          <ReservertHoyde steg={steps} st={st} vis={s => <VarsPanel9 vars={s.vars} />} />
          {showExplanation && <ReservertHoyde steg={steps} st={st} vis={s => <YellowBox9 eq={s.banner} txt={s.what} final={s.final} minH={110} extra={s.why && <div style={{ fontSize: 14, marginTop: 4, color: "#57534e" }}>{lt9(s.why)}</div>} />} />}
        </div>
      </div>
    </section>
  );
}

// Komponentfargen til en mengde (indeks etter roten i mengden). Ensomme noder får ingen komponentfarge.
export function compColor(idx: number) { return COMP9[idx % COMP9.length].c; }
