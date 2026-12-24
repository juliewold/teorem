// Forelesning 12: felles ramme, nettverkstegning, kodevindu og tallbokser. Samme oppbygging som forelesning 11:
// figur til venstre, og høyre kolonne med Mac-kodevindu, variabelpanel og gul forklaringsboks. Kontrollknappene
// står under figuren. Under 1100 px legges kodevinduet og forklaringen ved siden av hverandre under figuren.
//
// Kanter: hver kant er én sti med fast strekbredde og fast pilhode. Når en kant blir aktiv, endres bare fargen
// (visuell standard, avsnitt 20). Pilhodene har fast størrelse i brukerenheter, slik at de ikke vokser med strek.
import { Fragment, useContext, type ReactNode } from "react";
import { SimulationPresentation } from "../../../../components/lesson/StepPlayer/simulationPresentation";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { medNotasjon } from "../../../../components/lesson/notation";
import { useSteps } from "../../../../components/lesson/StepPlayer/useSteps";
import { FitFig } from "../forelesning-04/lec4-felles";
import { VarsPanel12, YellowBox12, ROLLE12, vt, pageCol, type Rolle12, type Var12 } from "./lec12-farger";
import { ReservertHoyde } from "../../../../components/lesson/StepPlayer/ReservertHoyde";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

type Point = readonly [x: number, y: number];
export type Layout = Record<string, Point>;
/** En bit av en etikett, i rollefargen. Uten rolle får den tekstfargen. */
export type Token = { t: string; c?: Rolle12 };
type Kind = "flow" | "active" | "cut" | "cf" | "back" | "match";
/** En kant i figuren, med etikett og type. */
export type NetItem = { from: string; to: string; tokens?: Token[]; kind?: Kind; dash?: string };
type NodeLook = { fill?: string; ring?: string; label?: Token[] };
export type NodeLooks = Record<string, NodeLook>;

// ---------- Nodeplasseringer (fast i hver simulering) ----------
// Tittelbåndet øverst er TOP piksler, slik at tittelen aldri kolliderer med noder eller etiketter.
export const TOP = 26;
export const PW = 340, PH = 220 + TOP;
// Nettverk A: fire noder.
export const POS_A: Layout = { s: [36, 110], a: [150, 44], b: [150, 176], t: [304, 110] };
// Nettverk B (CLRS 24.1): seks noder, uten kryssende kanter.
export const POS_B: Layout = { s: [30, 110], v1: [120, 40], v2: [120, 180], v3: [230, 40], v4: [230, 180], t: [318, 110] };
// Ett enkelt rør for tema 2.
export const POS_ONE: Layout = { u: [70, 110], v: [270, 110] };
// Bipartitt graf: L2, L1, L3 øverst til nederst og R1–R3 til høyre, uten kryssende kanter.
export const POS_BIP: Layout = { L2: [60, 40], L1: [60, 110], L3: [60, 180], R1: [240, 40], R2: [240, 110], R3: [240, 180] };
// Reduksjon til flyt: s til venstre, t til høyre.
export const POS_BIPFLOW: Layout = { s: [28, 110], L2: [110, 40], L1: [110, 110], L3: [110, 180], R1: [210, 40], R2: [210, 110], R3: [210, 180], t: [300, 110] };

const R = 17;
const BEND = 14;
// Fast strekbredde for alle kanter og baner. Den endres aldri.
const STROKE = 2.2;

// Kanttyper: hver type har én farge, og pilhodet får samme farge. Oransje er bare for valgt sti.
// Kantfarger er rollefargen (samme hex i alle moduser). Aktiv kant er oransje med samme strek som andre kanter.
const KIND_COL: Record<Kind, string> = {
  flow: ROLLE12.edge.c,
  active: ROLLE12.o.c,
  cut: "var(--fg)",
  cf: ROLLE12.cf.c,
  back: ROLLE12.back.c,
  match: ROLLE12.f.c
};
const KIND_MK: Record<Kind, string> = { flow: "n", active: "o", cut: "k", cf: "g", back: "r", match: "f" };

// Avstand fra et punkt til et linjestykke.
function segDist(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax, dy = by - ay;
  const L2 = dx * dx + dy * dy || 1;
  let t = ((px - ax) * dx + (py - ay) * dy) / L2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

// Etiketter i grafen er ren farget tekst (rollefargen, med mørk variant på mørk side), uten bokser og uten hvit kontur.
// Brikker (sirkler) brukes bare for noder. Visuell standard, avsnitt 39.
const CH_W = 9.6; // anslag: bredde per tegn ved 15 px fet skrift, brukt til plassering
function tokW(tk: Token) { return tk.t.length * CH_W; }
function tokensWidth(tokens: readonly Token[]) { return tokens.reduce((a, tk) => a + tokW(tk), 0); }
// Tegner en etikett sentrert på (cx, cy). Tall og tekst har rollefargen. Skjuler ikke linjer: etiketten ligger på skjermen
// der kanten ikke går, og kanten tegnes først.
function renderTokens(tokens: readonly Token[], cx: number, cy: number, key: string) {
  let x = cx - tokensWidth(tokens) / 2;
  const out: ReactNode[] = [];
  tokens.forEach((tk, i) => {
    const w = tokW(tk);
    out.push(<text key={key + "t" + i} x={x} y={cy + 5.5} fontSize="15" fontWeight="600" style={{ fill: tk.c ? pageCol(tk.c) : "var(--fg)" }}>{tk.t}</text>);
    x += w;
  });
  return out;
}

// Tegner ett panel i en gruppe. Items er kanter: { from, to, tokens: [{t, c}], kind, dash, side }.
// kind velger farge og pilhode: flow (grå), active (oransje, valgt sti), cut (snitt, tekstfarge), cf (grønn), back (rød),
// match (fiolett, matchet kant). Antiparallelle kanter bøyes fra hverandre. Etiketter velges blant kandidatposisjoner:
// den med størst avstand til kurver, noder, andre etiketter og tittelbåndet vinner (samme regel som overlappskontrollen).
export function NetGroup12({ id, ox = 0, pos, items, nodes = {}, title, w = PW, h = PH }: {
  id: string; ox?: number; pos: Layout; items: readonly NetItem[]; nodes?: NodeLooks; title?: readonly Token[]; w?: number; h?: number;
}) {
  const P = (n: string): Point => [pos[n][0] + ox, pos[n][1] + TOP];
  const keys = new Set(items.map(it => it.from + ">" + it.to));
  const marker = (suffix: string, color: string) => (
    <marker id={id + "-" + suffix} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" style={{ fill: color }} />
    </marker>
  );
  const geo = items.map(it => {
    const a = P(it.from), b = P(it.to);
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L;
    const sx = a[0] + ux * (R + 6), sy = a[1] + uy * (R + 6), ex = b[0] - ux * (R + 8), ey = b[1] - uy * (R + 8);
    const nx = -uy, ny = ux;
    const bend = keys.has(it.to + ">" + it.from) ? BEND : 0;
    const cx = (sx + ex) / 2 + nx * bend, cy = (sy + ey) / 2 + ny * bend;
    const at = (t: number): Point => [(1 - t) * (1 - t) * sx + 2 * (1 - t) * t * cx + t * t * ex, (1 - t) * (1 - t) * sy + 2 * (1 - t) * t * cy + t * t * ey];
    const pts: Point[] = []; for (let k = 0; k <= 12; k++) pts.push(at(k / 12));
    return { nx, ny, at, pts, d: bend ? `M${sx},${sy} Q${cx},${cy} ${ex},${ey}` : `M${sx},${sy} L${ex},${ey}` };
  });
  const nodeNames = Object.keys(pos);
  const polyDist = (px: number, py: number, pts: readonly Point[]) => { let best = Infinity; for (let k = 0; k + 1 < pts.length; k++) best = Math.min(best, segDist(px, py, pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1])); return best; };
  const placed: [x: number, y: number, half: number][] = []; // [x, y, halvbredde] for etiketter som er plassert
  // half er halvparten av etikettens bredde: en brikke skal ikke krysse en kant, en node eller en annen etikett.
  const scoreAt = (lx: number, ly: number, half: number) => {
    let best = Infinity;
    geo.forEach(g => { best = Math.min(best, polyDist(lx, ly, g.pts) - half - 2); });
    placed.forEach(([px, py, ph]) => { best = Math.min(best, Math.hypot(lx - px, ly - py) - half - ph); });
    nodeNames.forEach(k => { const [x, y] = P(k); best = Math.min(best, Math.hypot(lx - x, ly - y) - R - 4 - half); });
    best = Math.min(best, lx - ox - half - 2, ox + w - lx - half - 2, ly - 42, h - ly - 14);
    return best;
  };
  // Rekkefølge: alle kanter først, så etiketter (verdier og tekst), så noder. En etikett skal aldri skjules av en kant.
  const paths: ReactNode[] = [], labels: ReactNode[] = [], nodeEls: ReactNode[] = [];
  items.forEach((it, n) => {
    const g = geo[n];
    const kind = it.kind || "flow";
    const col = KIND_COL[kind];
    const mk = KIND_MK[kind];
    paths.push(<path key={n + "p"} d={g.d} fill="none" style={{ stroke: col, strokeWidth: STROKE }} strokeDasharray={it.dash} markerEnd={`url(#${id}-${mk})`} />);
    if (it.tokens && it.tokens.length) {
      const half = tokensWidth(it.tokens) / 2 + 3;
      let best = { sc: -Infinity, px: 0, py: 0 };
      [0.5, 0.38, 0.62, 0.28, 0.72, 0.2, 0.8].forEach((tt, ti) => [1, -1].forEach(sd => [14, 22, 30, 40, 52].forEach(off => {
        const [mx, my] = g.at(tt);
        const px = mx + g.nx * sd * off, py = my + g.ny * sd * off;
        const sc = scoreAt(px, py, half) - ti * 0.5;
        if (sc > best.sc) best = { sc, px, py };
      })));
      placed.push([best.px, best.py, half]);
      labels.push(...renderTokens(it.tokens, best.px, best.py, n + "e"));
    }
  });
  nodeNames.forEach(name => {
    const [x, y] = P(name);
    const st = nodes[name] ?? {};
    const ring = st.ring;
    if (ring) nodeEls.push(<circle key={"ring" + name} cx={x} cy={y} r={R + 5} style={{ fill: "none", stroke: ring, strokeWidth: 2.6 }} />);
    // s og t er sirkler med rollens brikke (samme som i gul boks). Andre noder er nøytrale: hvite med mørk kant, i begge moduser.
    const role = name === "s" || name === "t" ? name : null;
    const brikke = role ? ROLLE12[role] : null;
    // Rollenoder er brikker med rollens tint. Nøytrale noder følger temaet: bakgrunn og kant i tekstfarge.
    const fillDef = brikke ? brikke.bg : "var(--surface)";
    const line = brikke ? brikke.c : "var(--fg)";
    nodeEls.push(<circle key={"c" + name} cx={x} cy={y} r={R} style={{ fill: st.fill || fillDef, stroke: line, strokeWidth: role ? 2.6 : 1.6 }} />);
    nodeEls.push(<text key={"t" + name} x={x} y={y + 5.5} textAnchor="middle" fontSize="16" fontWeight="600" style={{ fill: line }}>{name}</text>);
    if (st.label) {
      const lab = st.label;
      const half = tokensWidth(lab) / 2 + 3;
      const cands = [[0, -28], [0, 30], [36, -12], [-36, -12], [36, 14], [-36, 14], [0, -44], [0, 44], [48, -4], [-48, -4], [50, -24], [-50, -24], [50, 22], [-50, 22], [0, -56], [0, 58]];
      let best = { score: -Infinity, px: 0, py: 0 };
      cands.forEach(([dx, dy], k) => {
        const px = x + dx, py = y + dy;
        let sc = Infinity;
        geo.forEach(g => { sc = Math.min(sc, polyDist(px, py, g.pts) - half - 4); });
        nodeNames.forEach(o => { if (o !== name) { const [ox2, oy2] = P(o); sc = Math.min(sc, Math.hypot(px - ox2, py - oy2) - R - 16); } });
        sc = Math.min(sc, Math.hypot(px - x, py - y) - (st.ring ? R + 5 : R) - 12 - half);
        sc = Math.min(sc, py - 36);
        sc = Math.min(sc, px - ox - half - 4, ox + w - px - half - 4, py - 14, h - py - 6);
        placed.forEach(([qx, qy, qh]) => { sc = Math.min(sc, Math.hypot(px - qx, py - qy) - half - qh); });
        const score = sc - k * 0.01;
        if (score > best.score) best = { score, px, py };
      });
      placed.push([best.px, best.py, half]);
      labels.push(...renderTokens(lab, best.px, best.py, "l" + name));
    }
  });
    return (
    <g>
      <defs>
        {marker("n", KIND_COL.flow)}
        {marker("o", KIND_COL.active)}
        {marker("k", KIND_COL.cut)}
        {marker("g", KIND_COL.cf)}
        {marker("r", KIND_COL.back)}
        {marker("f", KIND_COL.match)}
      </defs>
      {title && (
        <text x={ox + 4} y={17} fontSize="14" fontWeight="600" style={{ fill: "var(--fg)" }}>
          {title.map((tk, k) => <tspan key={k} style={{ fill: tk.c ? pageCol(tk.c) : "var(--fg)" }}>{tk.t}</tspan>)}
        </text>
      )}
      {paths}
      {labels}
      {nodeEls}
    </g>
  );
}

// To paneler side om side.
type Panel = { pos: Layout; items: readonly NetItem[]; nodes?: NodeLooks; title: readonly Token[] };
export function PairSvg12({ id, left, right }: { id: string; left: Panel; right: Panel }) {
  const W = PW * 2 + 16, H = PH;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" style={{ display: "block", maxWidth: "100%", height: "auto" }}>
      <rect x="0" y="0" width={PW} height={H} rx="10" style={{ fill: "none", stroke: "var(--line)", strokeWidth: 1 }} />
      <rect x={PW + 16} y="0" width={PW} height={H} rx="10" style={{ fill: "none", stroke: "var(--line)", strokeWidth: 1 }} />
      <NetGroup12 id={id + "L"} {...left} />
      <NetGroup12 id={id + "R"} ox={PW + 16} {...right} />
    </svg>
  );
}

// Ett panel alene (for eksempel ett rør, eller nettverk B med snitt).
export function SingleSvg12({ id, ...panel }: { id: string } & Panel) {
  return (
    <svg viewBox={`0 0 ${PW} ${PH}`} width={PW} height={PH} role="img" style={{ display: "block", maxWidth: "100%", height: "auto" }}>
      <rect x="0" y="0" width={PW} height={PH} rx="10" style={{ fill: "none", stroke: "var(--line)", strokeWidth: 1 }} />
      <NetGroup12 id={id} {...panel} />
    </svg>
  );
}

// ---------- Kodevindu (Mac) ----------
const CODE_KEYWORDS = new Set(["if", "else", "for", "to", "return", "while", "each", "in", "then", "or", "and", "do", "with"]);
// Rolle i koden: samme brikke som i variabelpanelet (p er forøkende sti o).
const CODE_KEY: Record<string, Rolle12 | undefined> = { s: "s", t: "t", c: "c", f: "f", p: "o", cf: "cf", D: "D", d: "d", Q: "Q", back: "back" };
// Kodevinduet er alltid mørkt, så rollen bruker den mørke varianten. Ren farget tekst, uten boks.
// Kodefarger i kodevinduet (alltid mørkt): de mørke variantene av rollene, og lys tekst.
const codeChip = (k: Rolle12) => ({ color: ROLLE12[k].dark, fontWeight: 600 });
export function colorCode12(text: string) {
  // c_f(p) er flaskehalsen (fuchsia, som i variabelpanelet). c_f(u, v) er restkapasiteten (grønn). G_f er ikke flyt.
  const farge = (symbol: string, helt = symbol) => {
    const rolle = helt === "c_f" ? "cf" : CODE_KEY[helt] ?? CODE_KEY[symbol];
    return rolle && codeChip(rolle);
  };
  const ord = (tekst: string, key: string | number) => (
    <Fragment key={key}>{(tekst.match(/[A-Za-z]+|\s+|[^A-Za-z\s]/g) || []).map((p, k) => {
      if (CODE_KEYWORDS.has(p)) return <span key={k} style={{ fontWeight: 600, color: "#e2e8f0" }}>{p}</span>;
      return <span key={k} style={farge(p)}>{p}</span>;
    })}</Fragment>
  );
  return text.split(/(c_f\(p\))/).map((del, k) => (del === "c_f(p)"
    ? <span key={k} style={codeChip("D")}>{medNotasjon(del)}</span>
    : <Fragment key={k}>{medNotasjon(del, ord, farge)}</Fragment>));
}

// Felles ramme for simuleringene i forelesning 12.
// steps: [{ lines, phase, roundStart, vars: [[navn, verdi, nøkkel]], banner, what }]. figure(st, cur) gir SVG.
// Figuren står til venstre, med kontrollknappene under. Kodevindu, variabelpanel og gul boks står til høyre.
export type Step12 = { lines?: string[]; phase?: string; roundStart?: boolean; vars: Var12[]; banner: string; what: string };
type Sim12Props<S extends Step12> = {
  steps: readonly S[]; code?: readonly CodeLine[]; title: string; macTitle?: string; figure: (step: S, index: number) => ReactNode;
  figW: number; figH: number; maxScale: number; minYellow: number;
};
export function Sim12<S extends Step12>({ steps, code, title, macTitle, figure, figW, figH, maxScale, minYellow }: Sim12Props<S>) {
  const { showCode, showExplanation } = useContext(SimulationPresentation);
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  const btn = { minHeight: 32, padding: "4px 9px", fontSize: 14 };
  const roundIdx = steps.map((x, k) => (x.roundStart ? k : -1)).filter(k => k >= 0);
  const nextRound = roundIdx.find(k => k > cur) ?? null;
  const prevRound = [...roundIdx].reverse().find(k => k < cur) ?? 0;
  const controls = (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
        <button onClick={S.reset} style={btn}>⏮ Start</button>
        <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
        <button onClick={() => S.setPlay(!S.play)} style={btn}><SimPlayLabel playing={S.play} /></button>
        <button onClick={S.next} disabled={cur >= steps.length - 1} style={btn}>Neste ▶</button>
        <button onClick={S.end} style={btn}>⏭ Siste</button>
      </div>
      {roundIdx.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center", marginTop: 5 }}>
          <button onClick={() => S.go(prevRound)} disabled={cur === 0} style={btn}>⤺ Forrige runde</button>
          <button onClick={() => nextRound !== null && S.go(nextRound)} disabled={nextRound === null} style={btn}>Neste runde ⤻</button>
        </div>
      )}
    </div>
  );
  const mac = showCode && code ? <PseudocodeWindow lines={code} active={st.lines} title={macTitle} colorLine={colorCode12} fontSize="clamp(12px, 2.2vw, 14px)" /> : null;
  return (
    <section data-sim="1" className="sim12-box" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <style>{`.sim12-box{container-type:inline-size}.sim12-main{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,420px);gap:14px;align-items:start}.sim12-side{display:flex;flex-direction:column;gap:8px;min-width:0}.sim12-ctl,.sim12-code,.sim12-info{min-width:0}@container (max-width:1000px){.sim12-main{grid-template-columns:minmax(0,1fr)}.sim12-side{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-areas:"ctl code" "info code";gap:14px}.sim12-nocode{grid-template-columns:minmax(0,1fr);grid-template-areas:"ctl" "info"}.sim12-ctl{grid-area:ctl}.sim12-info{grid-area:info}.sim12-code{grid-area:code}}@container (max-width:640px){.sim12-side{display:flex;flex-direction:column}}`}</style>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "baseline" }}>
        <b style={{ fontSize: 16 }}>{title}</b>
        <span style={{ fontSize: 14, color: "var(--muted)" }}>Steg {cur + 1}/{steps.length}</span>
      </div>
      {st.phase && <div style={{ margin: "6px 0 0", padding: "3px 10px", borderRadius: 10, background: "var(--line)", fontWeight: 600, fontSize: 14, display: "inline-block" }}>{st.phase}</div>}
      <div className="sim12-main" style={{ marginTop: 6 }}>
        <div style={{ minWidth: 0 }}>
          <FitFig w={figW} h={figH} maxScale={maxScale}>{figure(st, cur)}</FitFig>
        </div>
        <div className={"sim12-side" + (mac ? "" : " sim12-nocode")}>
          <div className="sim12-ctl">{controls}</div>
          {mac && <div className="sim12-code">{mac}</div>}
          <div className="sim12-info">
            <ReservertHoyde steg={steps} st={st} vis={s => <VarsPanel12 vars={s.vars} />} />
            {showExplanation && <ReservertHoyde steg={steps} st={st} vis={s => <YellowBox12 eq={vt(s.banner)} txt={vt(s.what)} minH={minYellow} final={steps.indexOf(s) === steps.length - 1} />} />}
          </div>
        </div>
      </div>
    </section>
  );
}
