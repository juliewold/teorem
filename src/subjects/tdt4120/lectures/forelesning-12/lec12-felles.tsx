// @ts-nocheck
// Forelesning 12: felles ramme, nettverkstegning, kodevindu og tallbokser. Samme oppbygging som forelesning 11:
// figur til venstre, og høyre kolonne med Mac-kodevindu, variabelpanel og gul forklaringsboks. Kontrollknappene
// står under figuren. Under 1100 px legges kodevinduet og forklaringen ved siden av hverandre under figuren.
//
// Kanter: hver kant er én sti med fast strekbredde og fast pilhode. Når en kant blir aktiv, endres bare fargen
// (visuell standard, avsnitt 20). Pilhodene har fast størrelse i brukerenheter, slik at de ikke vokser med strek.
import { useContext } from "react";
import { SimulationPresentation } from "../shared/simulationPresentation";
import * as React from "react";
import { WIN_VARS } from "../forelesning-01/lec1-mac-kode";
import { medNotasjon } from "../../../../components/lesson/notation";
import { useSteps } from "../shared/felles-algoritmefigurer";
import { FitFig } from "../forelesning-04/lec4-felles";
import { VarsPanel12, YellowBox12, VCOL12, ROLLE12, rtc12, vt, pageCol, isValTok } from "./lec12-farger";
import { rt } from "../shared/felles-komponenter";
import { ReservertHoyde } from "../shared/felles-stabil-hoyde";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

// ---------- Nodeplasseringer (fast i hver simulering) ----------
// Tittelbåndet øverst er TOP piksler, slik at tittelen aldri kolliderer med noder eller etiketter.
export const TOP = 26;
export const PW = 340, PH = 220 + TOP;
// Nettverk A: fire noder.
export const POS_A = { s: [36, 110], a: [150, 44], b: [150, 176], t: [304, 110] };
// Nettverk B (CLRS 24.1): seks noder, uten kryssende kanter.
export const POS_B = { s: [30, 110], v1: [120, 40], v2: [120, 180], v3: [230, 40], v4: [230, 180], t: [318, 110] };
// Ett enkelt rør for tema 2.
export const POS_ONE = { u: [70, 110], v: [270, 110] };
// Bipartitt graf: L2, L1, L3 øverst til nederst og R1–R3 til høyre, uten kryssende kanter.
export const POS_BIP = { L2: [60, 40], L1: [60, 110], L3: [60, 180], R1: [240, 40], R2: [240, 110], R3: [240, 180] };
// Reduksjon til flyt: s til venstre, t til høyre.
export const POS_BIPFLOW = { s: [28, 110], L2: [110, 40], L1: [110, 110], L3: [110, 180], R1: [210, 40], R2: [210, 110], R3: [210, 180], t: [300, 110] };

const R = 17;
const BEND = 14;
// Fast strekbredde for alle kanter og baner. Den endres aldri.
export const STROKE = 2.2;

// Kanttyper: hver type har én farge, og pilhodet får samme farge. Oransje er bare for valgt sti.
// Kantfarger er rollefargen (samme hex i alle moduser). Aktiv kant er oransje med samme strek som andre kanter.
export const KIND_COL = {
  flow: ROLLE12.edge.c,
  active: ROLLE12.o.c,
  cut: "var(--fg)",
  cf: ROLLE12.cf.c,
  back: ROLLE12.back.c,
  match: ROLLE12.f.c
};
const KIND_MK = { flow: "n", active: "o", cut: "k", cf: "g", back: "r", match: "f" };

// Avstand fra et punkt til et linjestykke.
function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const L2 = dx * dx + dy * dy || 1;
  let t = ((px - ax) * dx + (py - ay) * dy) / L2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

// Etiketter i grafen er ren farget tekst (rollefargen, med mørk variant på mørk side), uten bokser og uten hvit kontur.
// Brikker (sirkler) brukes bare for noder. Visuell standard, avsnitt 39.
const CH_W = 9.6; // anslag: bredde per tegn ved 15 px fet skrift, brukt til plassering
function tokW(tk) { return tk.t.length * CH_W; }
export function tokensWidth(tokens) { return (tokens || []).reduce((a, tk) => a + tokW(tk), 0); }
// Tegner en etikett sentrert på (cx, cy). Tall og tekst har rollefargen. Skjuler ikke linjer: etiketten ligger på skjermen
// der kanten ikke går, og kanten tegnes først.
function renderTokens(tokens, cx, cy, key) {
  let x = cx - tokensWidth(tokens) / 2;
  const out = [];
  tokens.forEach((tk, i) => {
    const w = tokW(tk);
    out.push(<text key={key + "t" + i} x={x} y={cy + 5.5} fontSize="15" fontWeight="800" style={{ fill: tk.c && ROLLE12[tk.c] ? pageCol(tk.c) : "var(--fg)" }}>{tk.t}</text>);
    x += w;
  });
  return out;
}

// Tegner ett panel i en gruppe. Items er kanter: { from, to, tokens: [{t, c}], kind, dash, side }.
// kind velger farge og pilhode: flow (grå), active (oransje, valgt sti), cut (snitt, tekstfarge), cf (grønn), back (rød),
// match (fiolett, matchet kant). Antiparallelle kanter bøyes fra hverandre. Etiketter velges blant kandidatposisjoner:
// den med størst avstand til kurver, noder, andre etiketter og tittelbåndet vinner (samme regel som overlappskontrollen).
export function NetGroup12({ id, ox = 0, oy = 0, pos, items = [], nodes = {}, title, titleTokens = null, w = PW, h = PH }) {
  const P = (n) => [pos[n][0] + ox, pos[n][1] + oy + TOP];
  const keys = new Set(items.map(it => it.from + ">" + it.to));
  const marker = (suffix, color) => (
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
    const at = (t) => [(1 - t) * (1 - t) * sx + 2 * (1 - t) * t * cx + t * t * ex, (1 - t) * (1 - t) * sy + 2 * (1 - t) * t * cy + t * t * ey];
    const pts = []; for (let k = 0; k <= 12; k++) pts.push(at(k / 12));
    return { sx, sy, ex, ey, cx, cy, nx, ny, bend, at, pts, d: bend ? `M${sx},${sy} Q${cx},${cy} ${ex},${ey}` : `M${sx},${sy} L${ex},${ey}` };
  });
  const nodeNames = Object.keys(pos);
  const polyDist = (px, py, pts) => { let best = Infinity; for (let k = 0; k + 1 < pts.length; k++) best = Math.min(best, segDist(px, py, pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1])); return best; };
  const placed = []; // [x, y, halvbredde] for etiketter som er plassert
  // half er halvparten av etikettens bredde: en brikke skal ikke krysse en kant, en node eller en annen etikett.
  const scoreAt = (lx, ly, half) => {
    let best = Infinity;
    geo.forEach(g => { best = Math.min(best, polyDist(lx, ly, g.pts) - half - 2); });
    placed.forEach(([px, py, ph]) => { best = Math.min(best, Math.hypot(lx - px, ly - py) - half - ph); });
    nodeNames.forEach(k => { const [x, y] = P(k); best = Math.min(best, Math.hypot(lx - x, ly - y) - R - 4 - half); });
    best = Math.min(best, lx - ox - half - 2, ox + w - lx - half - 2, ly - oy - 42, h + oy - ly - 14);
    return best;
  };
  // Rekkefølge: alle kanter først, så etiketter (verdier og tekst), så noder. En etikett skal aldri skjules av en kant.
  const paths = [], labels = [], nodeEls = [];
  items.forEach((it, n) => {
    const g = geo[n];
    const kind = it.kind || "flow";
    const col = KIND_COL[kind];
    const mk = KIND_MK[kind];
    paths.push(<path key={n + "p"} d={g.d} fill="none" style={{ stroke: col, strokeWidth: STROKE }} strokeDasharray={it.dash || undefined} markerEnd={`url(#${id}-${mk})`} />);
    if (it.tokens && it.tokens.length) {
      const half = tokensWidth(it.tokens) / 2 + 3;
      let best = null;
      [0.5, 0.38, 0.62, 0.28, 0.72, 0.2, 0.8].forEach((tt, ti) => [1, -1].forEach(sd => [14, 22, 30, 40, 52].forEach(off => {
        const [mx, my] = g.at(tt);
        const px = mx + g.nx * sd * off, py = my + g.ny * sd * off;
        const sc = scoreAt(px, py, half) - ti * 0.5 - (it.side && it.side !== sd ? 0.8 : 0);
        if (best === null || sc > best.sc) best = { sc, px, py };
      })));
      placed.push([best.px, best.py, half]);
      labels.push(...renderTokens(it.tokens, best.px, best.py, n + "e"));
    }
  });
  nodeNames.forEach(name => {
    const [x, y] = P(name);
    const st = nodes[name] || {};
    const ring = st.ring;
    if (ring) nodeEls.push(<circle key={"ring" + name} cx={x} cy={y} r={R + 5} style={{ fill: "none", stroke: ring, strokeWidth: 2.6 }} />);
    // s og t er sirkler med rollens brikke (samme som i gul boks). Andre noder er nøytrale: hvite med mørk kant, i begge moduser.
    const role = name === "s" || name === "t" ? name : null;
    const brikke = role ? ROLLE12[role] : null;
    // Rollenoder er brikker med rollens tint. Nøytrale noder følger temaet: bakgrunn og kant i tekstfarge.
    const fillDef = brikke ? brikke.bg : "var(--surface)";
    const lineDef = brikke ? brikke.c : "var(--fg)";
    nodeEls.push(<circle key={"c" + name} cx={x} cy={y} r={R} style={{ fill: st.fill || fillDef, stroke: st.stroke || lineDef, strokeWidth: role ? 2.6 : 1.6 }} />);
    nodeEls.push(<text key={"t" + name} x={x} y={y + 5.5} textAnchor="middle" fontSize="16" fontWeight="800" style={{ fill: st.textColor || lineDef }}>{name}</text>);
    if (st.label) {
      const lab = st.label;
      const half = tokensWidth(lab.tokens) / 2 + 3;
      let lx, ly;
      if (lab.dx === undefined && lab.dy === undefined) {
        const cands = [[0, -28], [0, 30], [36, -12], [-36, -12], [36, 14], [-36, 14], [0, -44], [0, 44], [48, -4], [-48, -4], [50, -24], [-50, -24], [50, 22], [-50, 22], [0, -56], [0, 58]];
        let best = null;
        cands.forEach(([dx, dy], k) => {
          const px = x + dx, py = y + dy;
          let sc = Infinity;
          geo.forEach(g => { sc = Math.min(sc, polyDist(px, py, g.pts) - half - 4); });
          nodeNames.forEach(o => { if (o !== name) { const [ox2, oy2] = P(o); sc = Math.min(sc, Math.hypot(px - ox2, py - oy2) - R - 16); } });
          sc = Math.min(sc, Math.hypot(px - x, py - y) - (st.ring ? R + 5 : R) - 12 - half);
          sc = Math.min(sc, py - oy - 36);
          sc = Math.min(sc, px - ox - half - 4, ox + w - px - half - 4, py - 14, h + oy - py - 6);
          placed.forEach(([qx, qy, qh]) => { sc = Math.min(sc, Math.hypot(px - qx, py - qy) - half - qh); });
          const score = sc - k * 0.01;
          if (best === null || score > best.score) best = { score, px, py };
        });
        lx = best.px; ly = best.py;
        placed.push([best.px, best.py, half]);
      } else {
        lx = x + (lab.dx || 0); ly = y + (lab.dy ?? -28) - 5;
      }
      labels.push(...renderTokens(lab.tokens, lx, ly, "l" + name));
    }
  });
  const tx = ox + 4, ty = oy + 17;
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
        <text x={tx} y={ty} fontSize="14" fontWeight="800" style={{ fill: "var(--fg)" }}>
          {titleTokens ? titleTokens.map((tk, k) => <tspan key={k} style={{ fill: tk.c ? "var(--c12-" + tk.c + ")" : "var(--fg)" }}>{tk.t}</tspan>) : title}
        </text>
      )}
      {paths}
      {labels}
      {nodeEls}
    </g>
  );
}

// To paneler side om side, med samme nodeplassering. Venstre er flytnettet, høyre er restnettet.
export function PairSvg12({ id, left, right, leftTitle, rightTitle, leftTokens, rightTokens, pos }) {
  const W = PW * 2 + 16, H = PH;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" style={{ display: "block", maxWidth: "100%", height: "auto" }}>
      <rect x="0" y="0" width={PW} height={H} rx="10" style={{ fill: "none", stroke: "var(--line)", strokeWidth: 1 }} />
      <rect x={PW + 16} y="0" width={PW} height={H} rx="10" style={{ fill: "none", stroke: "var(--line)", strokeWidth: 1 }} />
      <NetGroup12 id={id + "L"} ox={0} pos={pos} items={left.items} nodes={left.nodes} title={leftTitle} titleTokens={leftTokens} />
      <NetGroup12 id={id + "R"} ox={PW + 16} pos={pos} items={right.items} nodes={right.nodes} title={rightTitle} titleTokens={rightTokens} />
    </svg>
  );
}

// Ett panel alene (for eksempel ett rør, eller nettverk B med snitt).
export function SingleSvg12({ id, pos, title, titleTokens, items, nodes }) {
  return (
    <svg viewBox={`0 0 ${PW} ${PH}`} width={PW} height={PH} role="img" style={{ display: "block", maxWidth: "100%", height: "auto" }}>
      <rect x="0" y="0" width={PW} height={PH} rx="10" style={{ fill: "none", stroke: "var(--line)", strokeWidth: 1 }} />
      <NetGroup12 id={id} pos={pos} items={items} nodes={nodes} title={title} titleTokens={titleTokens} />
    </svg>
  );
}

// ---------- Kodevindu (Mac) ----------
const CODE_KEYWORDS = new Set(["if", "else", "for", "to", "return", "while", "each", "in", "then", "or", "and", "do", "with"]);
// Rolle i koden: samme brikke som i variabelpanelet (p er forøkende sti o).
const CODE_KEY = { s: "s", t: "t", c: "c", f: "f", p: "o", cf: "cf", D: "D", d: "d", Q: "Q", back: "back" };
// Kodevinduet er alltid mørkt, så rollen bruker den mørke varianten. Ren farget tekst, uten boks.
// Kodefarger i kodevinduet (alltid mørkt): de mørke variantene av rollene, og lys tekst.
const codeChip = (k) => ({ color: ROLLE12[k].dark, fontWeight: 800 });
export function colorCode12(text) {
  // c_f(p) er flaskehalsen (fuchsia, som i variabelpanelet). c_f(u, v) er restkapasiteten (grønn). G_f er ikke flyt.
  const farge = (symbol, helt) => (helt === "c_f" ? codeChip("cf") : CODE_KEY[helt] || CODE_KEY[symbol] ? codeChip(CODE_KEY[helt] || CODE_KEY[symbol]) : undefined);
  const ord = (tekst, key) => (
    <React.Fragment key={key}>{(tekst.match(/[A-Za-z]+|\s+|[^A-Za-z\s]/g) || []).map((p, k) => {
      if (CODE_KEYWORDS.has(p)) return <span key={k} style={{ fontWeight: 800, color: "#e2e8f0" }}>{p}</span>;
      return <span key={k} style={CODE_KEY[p] ? codeChip(CODE_KEY[p]) : undefined}>{p}</span>;
    })}</React.Fragment>
  );
  return String(text).split(/(c_f\(p\))/).map((del, k) => (del === "c_f(p)"
    ? <span key={k} style={codeChip("D")}>{medNotasjon(del)}</span>
    : <React.Fragment key={k}>{medNotasjon(del, ord, farge)}</React.Fragment>));
}
const dot = (color) => ({ width: 12, height: 12, borderRadius: "50%", background: color, display: "inline-block", flex: "0 0 auto" });
export function Mac12({ lines, active: activeIn = [], title = "Pseudokode", codeFont = 15 }) {
  const active = activeIn.map(String);
  return (
    <div style={{ ...WIN_VARS, borderRadius: 14, overflow: "hidden", background: "#1b1f2c", border: "1px solid #2c3245", color: "#e2e8f0" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: "#2a3044", borderBottom: "1px solid #343b52" }}>
        <span style={dot("#ff5f57")} aria-hidden="true" />
        <span style={dot("#febc2e")} aria-hidden="true" />
        <span style={dot("#28c840")} aria-hidden="true" />
        <span style={{ flex: 1, textAlign: "center", fontSize: 13, fontWeight: 700, color: "#c9cfdd", marginRight: 44 }}>{title}</span>
      </div>
      <div style={{ padding: "6px 0", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: codeFont }}>
        {lines.map((l, k) => {
          if (l.hdr) return <div key={k} style={{ padding: "3px 12px 5px", fontWeight: 800, color: "#c9cfdd" }}>{l.t}</div>;
          const on = active.includes(String(l.n));
          return (
            <div key={k} data-active={on ? "1" : undefined} style={{ background: on ? "rgba(250, 204, 21, 0.22)" : "transparent", borderLeft: "4px solid " + (on ? "#facc15" : "transparent"), fontWeight: on ? 800 : 400, lineHeight: 1.6 }}>
              <div style={{ display: "flex", alignItems: "flex-start" }}>
                <span style={{ width: 34, flex: "0 0 34px", textAlign: "right", paddingRight: 12, color: "#8b93a7", userSelect: "none" }}>{l.n}</span>
                <span style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", paddingRight: 10 }}>{colorCode12(l.t)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Kort introduksjon før simuleringen: problem, input og resultat (én eller to setninger hver).
export function SimIntro12({ problem, input, resultat }) {
  return (
    <div className="rule" style={{ fontSize: 15 }}>
      <div><b>Problem:</b> {rtc12(problem)}</div>
      {input && <div><b>Input:</b> {rtc12(input)}</div>}
      {resultat && <div><b>Resultat:</b> {rtc12(resultat)}</div>}
    </div>
  );
}

// Felles ramme for simuleringene i forelesning 12.
// steps: [{ lines, phase, roundStart, vars: [[navn, verdi, nøkkel]], banner, what }]. figure(st, cur) gir SVG.
// Figuren står til venstre, med kontrollknappene under. Kodevindu, variabelpanel og gul boks står til høyre.
export function Sim12({ steps, code, title, macTitle, figure, figW = 700, figH = 240, maxScale = 1.2, minYellow = 96, roundLabel = "runde" }) {
  const { showCode, showExplanation } = useContext(SimulationPresentation);
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  const active = Array.isArray(st.lines) ? st.lines.map(String) : [];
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
          <button onClick={() => S.go(prevRound)} disabled={cur === 0} style={btn}>⤺ Forrige {roundLabel}</button>
          <button onClick={() => S.go(nextRound)} disabled={nextRound === null} style={btn}>Neste {roundLabel} ⤻</button>
        </div>
      )}
    </div>
  );
  const mac = showCode && code ? <Mac12 lines={code} active={active} title={macTitle || "Pseudokode"} codeFont="clamp(12px, 2.2vw, 14px)" /> : null;
  return (
    <section data-sim="1" className="sim12-box" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <style>{`.sim12-box{container-type:inline-size}.sim12-main{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,420px);gap:14px;align-items:start}.sim12-side{display:flex;flex-direction:column;gap:8px;min-width:0}.sim12-ctl,.sim12-code,.sim12-info{min-width:0}@container (max-width:1000px){.sim12-main{grid-template-columns:minmax(0,1fr)}.sim12-side{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-areas:"ctl code" "info code";gap:14px}.sim12-nocode{grid-template-columns:minmax(0,1fr);grid-template-areas:"ctl" "info"}.sim12-ctl{grid-area:ctl}.sim12-info{grid-area:info}.sim12-code{grid-area:code}}@container (max-width:640px){.sim12-side{display:flex;flex-direction:column}}`}</style>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "baseline" }}>
        <b style={{ fontSize: 16 }}>{title}</b>
        <span style={{ fontSize: 14, color: "var(--muted)" }}>Steg {cur + 1}/{steps.length}</span>
      </div>
      {st.phase && <div style={{ margin: "6px 0 0", padding: "3px 10px", borderRadius: 10, background: "var(--line)", fontWeight: 800, fontSize: 14, display: "inline-block" }}>{st.phase}</div>}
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

// Tall i tekst: [[f:…]] er flyt, [[c:…]] er kapasitet, osv. (klassene c-<navn> finnes i forelesninger.css).
export function fmtFlow(f, c) {
  return <><span style={{ color: VCOL12.f, fontWeight: 800 }}>{f}</span><span style={{ color: "var(--fg)", fontWeight: 800 }}>/</span><span style={{ color: VCOL12.c, fontWeight: 800 }}>{c}</span></>;
}

// Utregning av kjøretid (tema 7). Samme oppsett som tidligere (kodeboks, tabell, utregning og resultat), med
// fargekoding mellom kodelinjer, tabell og utregning (lineColors). Symbolene får rollefargen som CSS-variabel,
// slik at de følger lys og mørk modus. Bare hele symboler farges, slik at p i «på» ikke farges.
const DERIV_SYM = { f: "f", p: "o", "c_f(p)": "D", c_f: "cf" };
const DERIV_KW = new Set(["for", "while", "each", "in", "to", "if", "else", "return"]);
export function colorDerivation12(text) {
  const parts = String(text).match(/c_f\(p\)|c_f|[\p{L}\p{N}_]+|\s+|[^\p{L}\p{N}_\s]/gu) || [];
  return parts.map((p, k) => {
    if (DERIV_KW.has(p)) return <span key={k} className="pk">{medNotasjon(p)}</span>;
    if (DERIV_SYM[p]) return <span key={k} style={{ color: "var(--c12-" + DERIV_SYM[p] + ")", fontWeight: 800 }}>{medNotasjon(p)}</span>;
    return <span key={k}>{medNotasjon(p)}</span>;
  });
}
export function Derivation12({ title, code, cols, rows, sums, result, lineColors }) {
  const lc = (k) => (lineColors && lineColors[String(k)] ? "c-" + lineColors[String(k)] : "");
  // Gruppefargen settes direkte (ikke bare som klasse), for linjenumrene i kodeboksen overstyrer .pseudo .num.
  const gc = (k) => (lineColors && lineColors[String(k)] ? "var(--" + lineColors[String(k)] + ")" : undefined);
  return (
    <div style={{ border: "2px solid var(--line)", borderRadius: 14, padding: "10px 12px", margin: "12px 0", background: "var(--card)", fontSize: 15, lineHeight: 1.5 }}>
      <b style={{ fontSize: 16 }}>Slik finner du kjøretiden: {title}</b>
      <div className="pseudo" style={{ margin: "8px 0" }}>
        {code.map((l, k) => (
          <span key={k} className="ln"><span className={"num " + lc(l[0])} style={{ fontWeight: 800, marginRight: 10, color: gc(l[0]) }}>{l[0]}</span>{colorDerivation12(l[1])}</span>
        ))}
      </div>
      <div style={{ overflowX: "auto" }}>
      <table className="tab" style={{ fontSize: 14 }}>
        <thead><tr><th>Linje</th><th>Kode</th>{cols.map((c, k) => <th key={k}>{c}</th>)}<th>Hvorfor</th></tr></thead>
        <tbody>
          {rows.map((r, k) => (
            <tr key={k}>
              <td><b className={lc(r.line)} style={{ color: gc(r.line) }}>{r.line}</b></td><td style={{ whiteSpace: "pre" }}>{colorDerivation12(r.code)}</td>
              {r.counts.map((c, j) => <td key={j}><span className={lc(r.line)} style={{ fontWeight: 800, color: gc(r.line) }}>{rt(c)}</span></td>)}
              <td>{rt(r.why)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      {sums && sums.map((t, k) => (t.startsWith("Steg") ? <div key={k} style={{ marginTop: 10 }}>{rt(t)}</div> : <div key={k} className="math" style={{ marginTop: 6 }}>{rt(t)}</div>))}
      <div className="rule" style={{ marginTop: 8 }}><b>Resultat:</b> {rt(result)}</div>
    </div>
  );
}
