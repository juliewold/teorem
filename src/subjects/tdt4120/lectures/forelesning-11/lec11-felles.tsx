// @ts-nocheck
// Forelesning 11: felles ramme, graf, matrise og kodevindu. Samme oppbygging som Sim10 i forelesning 10:
// figur til venstre, og høyre kolonne med knapper, Mac-kodevindu, variabelpanel og gul forklaringsboks.
// Under 820 px skjermbredde legges delene under hverandre.
import { useContext } from "react";
import { SimulationPresentation } from "../shared/simulationPresentation";
import * as React from "react";
import { WIN_VARS } from "../forelesning-01/lec1-mac-kode";
import { medNotasjon } from "../../../../components/lesson/notation";
import { useSteps } from "../shared/felles-algoritmefigurer";
import { FitFig } from "../forelesning-04/lec4-felles";
import { VarsPanel11, YellowBox11, VCODE11, WIN11, VCOL11, EDGE11, CELL11, fmt, rtc11 } from "./lec11-farger";
import { ReservertHoyde } from "../shared/felles-stabil-hoyde";
import { SimPlayLabel } from "../../../../components/lecture/LectureContent/LectureContent";

// ---------- Nodeplasseringer (stabile i hele forelesningen) ----------
// Grafen for Floyd-Warshall (lysark s. 407) er tegnet uten kryssende kanter. Den er 560 × 270.
// Nodene 1, 2, 4 og 3 ligger som en trekant med 3 inni. Node 5 ligger under, og 4 → 1 går over 3 som en bue.
export const FW_LAYOUT = { 1: [90, 130], 2: [280, 130], 3: [280, 60], 4: [470, 130], 5: [250, 215] };
// Forskyvning av rolle-markørene (i, j, k) i forhold til noden. Standard er over noden.
export const FW_TAGS = { 2: [40, 30], 3: [-64, -4], 5: [0, 40] };
// Buede kanter: den tilhørende kanten tegnes som en bue med denne forskyvningen av kontrollpunktet.
export const FW_CURVED = { "4-1": 210 };
// Vektetiketter: t er posisjonen på kanten (0–1), og side velger hvilken side av kanten teksten legges på (+1 eller −1).
export const FW_LABELS = {
  "1-2": { side: 1 }, "1-3": { side: -1 }, "1-5": { side: 1 }, "2-4": { side: -1 }, "2-5": { side: -1 },
  "3-2": { side: -1 }, "4-1": { dx: 0, dy: -12 }, "4-3": { side: 1 }, "5-4": { side: 1 }
};
// Den statiske figuren med W er mindre, og trenger egne sider for to av etikettene.
export const FW_LABELS_W = { ...FW_LABELS, "1-2": { side: 1 }, "1-3": { side: 1, t: 0.45 }, "4-3": { side: 1, t: 0.6 }, "2-4": { side: -1 } };

// Grafen for transitiv lukning (lysark s. 65). Samme prinsipp: 560 × 270.
export const TC_LAYOUT = { 1: [90, 130], 2: [200, 96], 3: [360, 96], 4: [470, 130], 5: [280, 205] };
export const TC_TAGS = { 3: [44, 0], 5: [-44, 0] };
export const TC_CURVED = { "4-1": 240, "1-4": 240 };

// Skalert versjon av en layout, for figurer der grafen står ved siden av en matrise.
export function scalePos(P, s, ox = 0, oy = 0) {
  const out = {};
  for (const k of Object.keys(P)) out[k] = [ox + P[k][0] * s, oy + P[k][1] * s];
  return out;
}

// Bøyning for en relevant vei som ikke er en kant (for eksempel i → k). Velger den minste bøyningen der buen ikke går
// gjennom andre noder. Brukes både i simuleringene og i de statiske figurene.
export function routeBend(P, u, v, badges = {}, labels = [], minBend = 0) {
  const R = 18;
  const a = P[u], b = P[v];
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const L = Math.hypot(dx, dy) || 1;
  const ux = dx / L, uy = dy / L;
  const sx = a[0] + ux * (R + 9), sy = a[1] + uy * (R + 9), ex = b[0] - ux * (R + 9), ey = b[1] - uy * (R + 9);
  const nx = -uy, ny = ux;
  let best = { bend: 0, margin: -Infinity };
  // Kandidatene prøves fra minst til størst bøyning. Den første som ikke treffer noe, velges.
  // Finnes ingen slik bue, velges den med størst avstand til det den nærmest treffer.
  const cands = [0];
  for (let m = 10; m <= 300; m += 10) cands.push(m, -m);
  for (const bend of cands) {
    if (Math.abs(bend) < minBend) continue;
    const cx = (a[0] + b[0]) / 2 + nx * bend, cy = (a[1] + b[1]) / 2 + ny * bend;
    let margin = Infinity;
    for (let t = 0.08; t <= 0.92; t += 0.02) {
      const x = (1 - t) * (1 - t) * sx + 2 * (1 - t) * t * cx + t * t * ex;
      const y = (1 - t) * (1 - t) * sy + 2 * (1 - t) * t * cy + t * t * ey;
      // Buen skal være innenfor figuren (560 × 270), og ikke gå over tall eller noder.
      margin = Math.min(margin, x - 10, 550 - x, y - 10, 260 - y);
      for (const [lx, ly] of labels) margin = Math.min(margin, Math.hypot(x - lx, y - ly) - 18);
      for (const k of Object.keys(P)) {
        if (k === String(u) || k === String(v)) continue;
        margin = Math.min(margin, Math.hypot(x - P[k][0], y - P[k][1]) - (R + 10));
        const [bdx, bdy] = badges[k] || [0, -35];
        margin = Math.min(margin, Math.hypot(x - (P[k][0] + bdx), y - (P[k][1] + bdy)) - 34);
      }
    }
    if (margin >= 0) return bend;
    if (margin > best.margin) best = { bend, margin };
  }
  return best.bend;
}

// Posisjonene til vektetikettene, slik GraphSvg11 setter dem. Brukes for å unngå at buer går over tallene.
export function labelPoints(P, pairs, labelOpts = {}, curved = {}) {
  const R = 18;
  const out = [];
  for (const [u, v] of pairs) {
    const a = P[u], b = P[v];
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L;
    const key = u + "-" + v;
    const o = labelOpts[key] || {};
    if (curved[key] !== undefined) {
      const nx = -uy, ny = ux, bend = curved[key];
      const cx = (a[0] + b[0]) / 2 + nx * bend, cy = (a[1] + b[1]) / 2 + ny * bend;
      const sx = a[0] + ux * (R + 9), sy = a[1] + uy * (R + 9), ex = b[0] - ux * (R + 9), ey = b[1] - uy * (R + 9);
      out.push([0.25 * sx + 0.5 * cx + 0.25 * ex + (o.dx || 0), 0.25 * sy + 0.5 * cy + 0.25 * ey + (o.dy || 0)]);
    } else {
      const x1 = a[0] + ux * (R + 9), y1 = a[1] + uy * (R + 9), x2 = b[0] - ux * (R + 9), y2 = b[1] - uy * (R + 9);
      const t = o.t ?? 0.5, side = o.side ?? 1, off = 15 * side;
      out.push([x1 + (x2 - x1) * t - uy * off, y1 + (y2 - y1) * t + ux * off]);
    }
  }
  return out;
}

// Kortere algoritmeintroduksjon før simuleringen (problem, input og resultat).
export function SimIntro11({ problem, input, resultat }) {
  return (
    <div className="rule" style={{ fontSize: 15 }}>
      <div><b>Problem:</b> {rtc11(problem)}</div>
      {input && <div><b>Input:</b> {rtc11(input)}</div>}
      {resultat && <div><b>Resultat:</b> {rtc11(resultat)}</div>}
    </div>
  );
}

// Kodevindu for forelesning 11. Samme utseende som Mac5, men variabler i koden får variabelfarge (også med indeks,
// som d_ij og π_ij). Den gule linjen er den aktive linjen.
const CODE_KEYWORDS = new Set(["if", "else", "elseif", "for", "to", "return", "print", "initialize", "then", "or", "and"]);
export function colorCode11(text, map) {
  const farge = (navn) => (map[navn] ? { color: map[navn], fontWeight: 800 } : undefined);
  return medNotasjon(String(text), (tekst, key) => (
    <React.Fragment key={key}>{(tekst.match(/[A-Za-zπ]+|\s+|[^A-Za-zπ\s]/g) || []).map((p, k) => {
      if (CODE_KEYWORDS.has(p)) return <span key={k} style={{ fontWeight: 800, color: "#e2e8f0" }}>{p}</span>;
      return <span key={k} style={farge(p)}>{p}</span>;
    })}</React.Fragment>
  ), farge);
}
const CODE_MAP = { i: "var(--c11-i)", j: "var(--c11-j)", k: "var(--c11-k)", d: "var(--c11-d)", w: "var(--c11-w)", π: "var(--c11-pi)", t: "var(--c11-t)" };
const dot = (color) => ({ width: 12, height: 12, borderRadius: "50%", background: color, display: "inline-block", flex: "0 0 auto" });
export function Mac11({ lines, active: activeIn = [], title = "Pseudokode", codeFont = 15 }) {
  const active = activeIn.map(String);
  return (
    <div style={{ ...WIN_VARS, ...WIN11, borderRadius: 14, overflow: "hidden", background: "#1b1f2c", border: "1px solid #2c3245", color: "#e2e8f0" }}>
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
                <span style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", paddingRight: 10 }}>{colorCode11(l.t, CODE_MAP)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Felles ramme for simuleringene i forelesning 11.
// steps: [{ lines, phase, roundStart, vars: [[navn, verdi, nøkkel]], banner, what }]. figure(st, cur) gir SVG.
export function Sim11({ steps, code, title, macTitle, figure, figW = 560, figH = 490, maxScale = 1.1, minYellow = 96, lineFor = null, roundLabel = "k" }) {
  const { showCode, showExplanation } = useContext(SimulationPresentation);
  const S = useSteps(steps.length);
  const cur = Math.min(S.i, steps.length - 1);
  const st = steps[cur];
  const lineSet = lineFor ? lineFor(st) : st.lines;
  const active = Array.isArray(lineSet) ? lineSet.map(String) : [];
  const btn = { minHeight: 32, padding: "4px 9px", fontSize: 14 };
  const roundIdx = steps.map((x, k) => (x.roundStart ? k : -1)).filter(k => k >= 0);
  const nextRound = roundIdx.find(k => k > cur) ?? null;
  const prevRound = [...roundIdx].reverse().find(k => k < cur) ?? 0;
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <style>{`.sim11-grid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(300px,1fr);gap:14px;align-items:start}@media (max-width:820px){.sim11-grid{grid-template-columns:minmax(0,1fr)}}`}</style>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "baseline" }}>
        <b style={{ fontSize: 16 }}>{title}</b>
        <span style={{ fontSize: 14, color: "var(--muted)" }}>Steg {cur + 1}/{steps.length}</span>
      </div>
      {st.phase && <div style={{ margin: "6px 0 0", padding: "3px 10px", borderRadius: 10, background: "var(--line)", fontWeight: 800, fontSize: 14, display: "inline-block" }}>{st.phase}</div>}
      <div className="sim11-grid" style={{ marginTop: 6 }}>
        <div style={{ minWidth: 0 }}>
          <FitFig w={figW} h={figH} maxScale={maxScale}>{figure(st, cur)}</FitFig>
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
            <button onClick={S.reset} style={btn}>⏮ Start</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}><SimPlayLabel playing={S.play} /></button>
            <button onClick={S.next} disabled={cur >= steps.length - 1} style={btn}>Neste ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
          </div>
          {roundIdx.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center", marginTop: 5 }}>
              <button onClick={() => S.go(prevRound)} disabled={cur === 0} style={btn}>⤺ Forrige {roundLabel}-runde</button>
              <button onClick={() => S.go(nextRound)} disabled={nextRound === null} style={btn}>Neste {roundLabel}-runde ⤻</button>
            </div>
          )}
          {showCode && code && <div style={{ marginTop: 6 }}>
            <Mac11 lines={code} active={active} title={macTitle || "Pseudokode"} codeFont="clamp(12px, 2.4vw, 15px)" />
          </div>}
          <ReservertHoyde steg={steps} st={st} vis={s => <VarsPanel11 vars={s.vars} />} />
          {showExplanation && <ReservertHoyde steg={steps} st={st} vis={s => <YellowBox11 eq={s.banner} txt={s.what} minH={minYellow} final={steps.indexOf(s) === steps.length - 1} />} />}
        </div>
      </div>
    </section>
  );
}

// Graf i SVG. nodes: { id: [x, y] }. edges: [[u, v, w]] tegnes som nøytrale kanter, og vektene vises som etiketter.
// arcs: [{ from, to, color, bend, marker, label }] er tegnet over kantene (relevante veier). Strek og pilspiss er de samme som for kanter.
// roles: { id: [[tekst, farge]] } er markører (i, j, k) over noden. tagPos: forskyvning av markørene.
// curved: { "u-v": bend } gjør kanten buet. Vekter under null er røde. Etiketter har en halo i flatens farge.
// Alle kanter og relevante veier har samme strek. Når en kant markeres, endres bare fargen (ingen stiplet linje,
// annen tykkelse, annen pilspiss eller annen plassering).
export const EDGE_W = 1.8;

export function GraphSvg11({ id, W, H, nodes, edges = [], arcs = [], roles = {}, hideEdges = false, labelOpts = {}, tagPos = {}, curved = {}, noLabels = false }) {
  const R = 18;
  const mk = (suffix, color) => (
    <marker id={id + "-" + suffix} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" style={{ fill: color }} />
    </marker>
  );
  const halo = { paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 4, strokeLinejoin: "round" };
  // Start og slutt på kanten, rett ut fra sirklene.
  const ends = (a, b) => {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L;
    return { ux, uy, x1: a[0] + ux * (R + 9), y1: a[1] + uy * (R + 9), x2: b[0] - ux * (R + 9), y2: b[1] - uy * (R + 9) };
  };
  // Kurve med kontrollpunkt forskjøvet bend langs normalen. Returnerer sti og midtpunkt (t = 0.5).
  const curve = (a, b, bend) => {
    const e = ends(a, b);
    const nx = -e.uy, ny = e.ux;
    const cx = (a[0] + b[0]) / 2 + nx * bend, cy = (a[1] + b[1]) / 2 + ny * bend;
    const d = `M${e.x1},${e.y1} Q${cx},${cy} ${e.x2},${e.y2}`;
    const mx = 0.25 * e.x1 + 0.5 * cx + 0.25 * e.x2, my = 0.25 * e.y1 + 0.5 * cy + 0.25 * e.y2;
    return { d, mx, my, e, nx, ny };
  };
  const els = [];
  if (!hideEdges) {
    for (const [u, v, w] of edges) {
      const a = nodes[u], b = nodes[v];
      const key = u + "-" + v;
      const col = w < 0 ? EDGE11.neg : EDGE11.plain;
      if (curved[key] !== undefined) {
        const c = curve(a, b, curved[key]);
        els.push(<path key={"e" + key} d={c.d} fill="none" style={{ stroke: col, strokeWidth: EDGE_W }} markerEnd={`url(#${id}-plain)`} />);
        if (!noLabels) {
          const o = labelOpts[key] || {};
          els.push(<text key={"w" + key} x={c.mx + (o.dx || 0)} y={c.my + (o.dy || 0) + 5} textAnchor="middle" fontSize="15" fontWeight="800" style={{ fill: w < 0 ? VCOL11.neg : VCOL11.w, ...halo }}>{w}</text>);
        }
      } else {
        const e = ends(a, b);
        els.push(<line key={"e" + key} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} style={{ stroke: col, strokeWidth: EDGE_W }} markerEnd={`url(#${id}-plain)`} />);
        if (!noLabels) {
          const o = labelOpts[key] || {};
          const t = o.t ?? 0.5, side = o.side ?? 1;
          const px = e.x1 + (e.x2 - e.x1) * t, py = e.y1 + (e.y2 - e.y1) * t;
          const off = 15 * side;
          els.push(<text key={"w" + key} x={px - e.uy * off} y={py + e.ux * off + 5} textAnchor="middle" fontSize="15" fontWeight="800" style={{ fill: w < 0 ? VCOL11.neg : VCOL11.w, ...halo }}>{w}</text>);
        }
      }
    }
  }
  for (const [n, arc] of arcs.entries()) {
    const a = nodes[arc.from], b = nodes[arc.to];
    const c = curve(a, b, arc.bend || 0);
    els.push(<path key={"a" + n} d={c.d} fill="none" style={{ stroke: arc.color, strokeWidth: EDGE_W }} markerEnd={`url(#${id}-${arc.marker || "plain"})`} />);
    if (arc.label) {
      els.push(<text key={"al" + n} x={c.mx + (arc.lx || 0)} y={c.my + (arc.ly || 0)} textAnchor="middle" fontSize="14" fontWeight="800" style={{ fill: arc.color, ...halo }}>{arc.label}</text>);
    }
  }
  for (const k of Object.keys(nodes)) {
    const [x, y] = nodes[k];
    els.push(<circle key={"c" + k} cx={x} cy={y} r={R} style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 1.6 }} />);
    els.push(<text key={"t" + k} x={x} y={y + 5} textAnchor="middle" fontSize="16" fontWeight="800" style={{ fill: "var(--fg)" }}>{k}</text>);
    const role = roles[k] || [];
    const [tdx, tdy] = tagPos[k] || [0, -35];
    // Rollene vises som ringer rundt noden: i blå, j oransje og k fuchsia (innerst til ytterst). Ingen tekst, så ingenting kan overlappe.
    role.forEach(([, col], idx) => {
      els.push(<circle key={"ring" + k + "-" + idx} cx={x} cy={y} r={R + 3 + idx * 2.6} style={{ fill: "none", stroke: col, strokeWidth: 2.2 }} />);
    });
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" style={{ display: "block", maxWidth: "100%", height: "auto" }}>
      <defs>
        {mk("plain", EDGE11.plain)}
        {mk("d", VCOL11.d)}
        {mk("w", VCOL11.w)}
        {mk("i", VCOL11.i)}
        {mk("j", VCOL11.j)}
        {mk("k", VCOL11.k)}
        {mk("t", VCOL11.t)}
        {mk("pi", VCOL11.pi)}
        {mk("neg", VCOL11.neg)}
        {mk("fg", "var(--fg)")}
      </defs>
      {els}
    </svg>
  );
}

// Matrise i SVG: firkantede celler og pilleformede indekser (visuell standard, avsnitt 5).
// M: 1-indeksert matrise. cur: { i, j } aktiv celle (tykk kant). used: [[i, j]] brukte celler (stiplet grønn kant).
// upd: [i, j] oppdatert celle (grønn fyll). rowRole / colRole: { idx: farge } for indeks som er aktive.
export function MatrixSvg11({ M, n, x0 = 0, y0 = 0, title, cell = 36, cur = null, used = [], upd = null, rowRole = {}, colRole = {}, neg = true, oneColor = null, usedColor = VCOL11.d, updColor = CELL11.upd, okAll = false, titleColor = "var(--fg)" }) {
  const lab = 26;
  const cx = (j) => x0 + lab + 8 + (j - 1) * cell;
  const cy = (i) => y0 + lab + 8 + (i - 1) * cell;
  const els = [];
  // En indeks kan ha to roller (i og k er samme tall). Da tegnes to ringer, den ene inni den andre.
  const pill = (x, y, w, h, roles, key) => {
    const list = Array.isArray(roles) ? roles : roles ? [roles] : [];
    if (!list.length) return <rect key={key} x={x} y={y} width={w} height={h} rx={h / 2} style={{ fill: "var(--surface)", stroke: "var(--line)", strokeWidth: 1 }} />;
    return list.map((c, idx) => (
      <rect key={key + idx} x={x + idx * 3} y={y + idx * 3} width={w - idx * 6} height={h - idx * 6} rx={(h - idx * 6) / 2}
        style={{ fill: idx === 0 ? "var(--surface)" : "none", stroke: c, strokeWidth: 2.2 }} />
    ));
  };
  const hdrCol = (roles) => (Array.isArray(roles) && roles.length ? roles[0] : typeof roles === "string" ? roles : "var(--muted)");
  for (let j = 1; j <= n; j++) {
    const roles = colRole[j];
    els.push(
      <g key={"c" + j}>
        {pill(cx(j) + cell / 2 - 14, y0, 28, lab, roles, "cp" + j)}
        <text x={cx(j) + cell / 2} y={y0 + lab / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="800" style={{ fill: hdrCol(roles) }}>{j}</text>
      </g>
    );
  }
  for (let i = 1; i <= n; i++) {
    const roles = rowRole[i];
    els.push(
      <g key={"r" + i}>
        {pill(x0, cy(i) + cell / 2 - lab / 2, lab + 6, lab, roles, "rp" + i)}
        <text x={x0 + (lab + 6) / 2} y={cy(i) + cell / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="800" style={{ fill: hdrCol(roles) }}>{i}</text>
      </g>
    );
  }
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
      const v = M[i][j];
      const isCur = cur && cur.i === i && cur.j === j;
      const isUsed = used.some(([a, b]) => a === i && b === j);
      const isUpd = upd && upd[0] === i && upd[1] === j;
      const active = isCur || isUsed || isUpd;
      const fill = okAll ? CELL11.ok : isUpd ? updColor : CELL11.bg;
      const stroke = isCur ? "var(--fg)" : isUsed ? usedColor : CELL11.line;
      const sw = isCur ? 3.2 : isUsed ? 2.4 : 1.2;
      const isNeg = neg && typeof v === "number" && v < 0;
      // Aktive celler får rollefargen i verdien, slik at verdien står i samme farge som brikken i gul boks.
      const colr = isNeg ? VCOL11.neg : active ? usedColor : v === null ? CELL11.muted : v === 1 && oneColor ? oneColor : "var(--fg)";
      els.push(
        <g key={"c" + i + "-" + j}>
          <rect x={cx(j)} y={cy(i)} width={cell} height={cell} rx={6} style={{ fill, stroke }} strokeWidth={sw} strokeDasharray={isUsed && !isCur ? "5 3" : undefined} />
          <text x={cx(j) + cell / 2} y={cy(i) + cell / 2 + 6} textAnchor="middle" fontSize={17} fontWeight={active ? 900 : 700} style={{ fill: colr, fontVariantNumeric: "tabular-nums" }}>{v === null ? "NIL" : fmt(v)}</text>
        </g>
      );
    }
  }
  return (
    <g>
      {title && <text x={x0} y={y0 - 8} fontSize="16" fontWeight="800" style={{ fill: titleColor }}>{title}</text>}
      {els}
    </g>
  );
}
