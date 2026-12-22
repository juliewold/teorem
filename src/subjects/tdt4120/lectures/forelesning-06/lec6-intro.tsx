// @ts-nocheck
// Forelesning 6, tema 1: figurer som viser tankegangen i dynamisk programmering.
// Eksempelet er trappen: f(n) = antall måter å gå opp n trinn med steg på 1 eller 2 trinn.
// Grunntilfeller: f(0) = 1 (stå på bakken) og f(1) = 1. Da blir f(2) = 2, f(3) = 3 og f(4) = 5.
// Farger: hvert delproblem har én farge (trinn 0 turkis, trinn 1 brun, trinn 2 oransje, trinn 3 blå, trinn 4 skiferblå).
// Svar (f-verdier) er grønne. En pil har fargen til delproblemet den henter svaret fra.
// Alle figurene er statiske. Tallene, kallrekkefølgen og lageret genereres fra algoritmene under.
import * as React from "react";
import { VCOL6 } from "./lec6-farger";
import { ArrowDefs, mk, DpRow } from "./lec6-figurer";

const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";
const GREEN = VCOL6.f;

export const TRIN = { 0: VCOL6.q, 1: VCOL6.p, 2: VCOL6.j, 3: VCOL6.i, 4: VCOL6.n };

// ---------- Trappen: én vei av gangen ----------
// Posisjon q er «q trinn oppe». Posisjon 0 er bakken, og posisjon q ≥ 1 er midt på trinn q.
function posXY(x0, sw, base, sh, q) {
  return q === 0 ? [x0 - sw / 2, base] : [x0 + (q - 0.5) * sw, base - q * sh];
}

// Én vei opp trappen: stigen, og en bue for hvert steg. moves er stegene, for eksempel [1, 2, 1].
// Siste steg kan få en egen farge, slik at det er tydelig hvilket delproblem veien kommer fra.
function Vei({ moves, x0, base, sw = 28, sh = 20, lastColor = null, label = "" }) {
  const n = moves.reduce((a, b) => a + b, 0);
  let d = `M${x0},${base}`;
  for (let p = 0; p < n; p++) d += ` L${x0 + p * sw},${base - (p + 1) * sh} L${x0 + (p + 1) * sw},${base - (p + 1) * sh}`;
  const pts = [0];
  moves.forEach(m => pts.push(pts[pts.length - 1] + m));
  return (
    <g>
      <path d={d} style={{ fill: "none", stroke: FG, strokeWidth: 2.2, strokeLinejoin: "round" }} />
      {moves.map((m, k) => {
        const a = pts[k], b = pts[k + 1];
        const [x1, y1] = posXY(x0, sw, base, sh, a), [x2, y2] = posXY(x0, sw, base, sh, b);
        const last = k === moves.length - 1;
        const hi = last && lastColor;
        const col = hi ? lastColor : "#94a3b8";
        const lift = 14 + (b - a) * 10;
        const ym = Math.min(y1, y2) - lift;
        return (
          <path key={k} d={`M${x1},${y1 - 6} Q${(x1 + x2) / 2},${ym} ${x2},${y2 - 6}`}
            style={{ fill: "none", stroke: col, strokeWidth: hi ? 2.8 : 1.8 }}
            markerEnd={mk(hi ? (lastColor === VCOL6.i ? "i" : "j") : "grey")} />
        );
      })}
      {Array.from({ length: n }, (_, k) => {
        const [x, y] = posXY(x0, sw, base, sh, k + 1);
        return <circle key={k} cx={x} cy={y - 12} r={7} style={{ fill: SURF, stroke: FG, strokeWidth: 1.4 }} />;
      })}
      {label && <text x={x0 + (n * sw) / 2} y={base + 22} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: FG }}>{label}</text>}
    </g>
  );
}

// 1. Alle måter å nå trinn 1, 2 og 3. Hver vei er en egen liten trapp, med stegene under.
export function TrappMaater() {
  const groups = [
    { t: 1, ways: [[1]], txt: "1 måte" },
    { t: 2, ways: [[1, 1], [2]], txt: "2 måter" },
    { t: 3, ways: [[1, 1, 1], [1, 2], [2, 1]], txt: "3 måter" }
  ];
  let x = 14;
  const items = [];
  groups.forEach(g => {
    const startX = x;
    g.ways.forEach(w => {
      const n = w.reduce((a, b) => a + b, 0);
      items.push(<Vei key={g.t + "-" + w.join("")} moves={w} x0={x + 16} base={170} sw={28} sh={20} label={w.join(" + ")} />);
      x += n * 28 + 34;
    });
    items.push(<text key={"t" + g.t} x={startX} y={28} textAnchor="start" style={{ fontSize: 17, fontWeight: 800, fill: TRIN[g.t] }}>trinn {g.t}: {g.txt}</text>);
    x = Math.max(x - 34, startX + 200);
    items.push(<line key={"s" + g.t} x1={startX} y1={44} x2={x - 14} y2={44} style={{ stroke: TRIN[g.t], strokeWidth: 3 }} />);
    x += 14;
  });
  const W = Math.max(x, 700);
  return (
    <svg viewBox={`0 0 ${W} 200`} width={W} height="200" style={{ display: "block", maxWidth: "100%", height: "auto" }} role="img" aria-label="Alle måter å nå trinn 1, 2 og 3">
      <ArrowDefs />
      {items}
    </svg>
  );
}

// 2. Trinn 4: de fem veiene, sortert etter hvilket delproblem det siste steget kommer fra.
export function TrappFire() {
  const blue = [[1, 1, 1, 1], [1, 2, 1], [2, 1, 1]];
  const orange = [[1, 1, 2], [2, 2]];
  let x = 14;
  const items = [];
  const place = (ways, col) => {
    ways.forEach(w => {
      items.push(<Vei key={w.join("")} moves={w} x0={x + 16} base={180} sw={26} sh={20} lastColor={col} label={w.join(" + ")} />);
      x += 4 * 26 + 24;
    });
  };
  const startBlue = x;
  place(blue, VCOL6.i);
  const endBlue = x - 24;
  x += 22;
  const startOr = x;
  place(orange, VCOL6.j);
  const endOr = x - 24;
  items.unshift(
    <text key="tb" x={(startBlue + endBlue) / 2} y={28} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: VCOL6.i }}>3 måter: siste steg er ett steg fra trinn 3</text>,
    <line key="lb" x1={startBlue} y1={42} x2={endBlue} y2={42} style={{ stroke: VCOL6.i, strokeWidth: 3 }} />,
    <text key="to" x={(startOr + endOr) / 2} y={28} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: VCOL6.j }}>2 måter: siste steg er hopp fra trinn 2</text>,
    <line key="lo" x1={startOr} y1={42} x2={endOr} y2={42} style={{ stroke: VCOL6.j, strokeWidth: 3 }} />
  );
  return (
    <svg viewBox="0 0 700 215" width="700" height="215" style={{ display: "block", maxWidth: "100%", height: "auto" }} role="img" aria-label="De fem måtene å nå trinn 4">
      <ArrowDefs />
      {items}
    </svg>
  );
}

// 3. Regnestykket: f(4) = f(3) + f(2) = 3 + 2 = 5. Fargen viser hvilket delproblem hvert svar kommer fra.
export function SumFig() {
  const box = (label, val, col) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 112 }}>
      <div style={{ fontSize: 15, fontWeight: 800, color: col }}>{label}</div>
      <div style={{ border: "3px solid " + col, borderRadius: 10, padding: "6px 0", width: 96, textAlign: "center", fontSize: 26, fontWeight: 900, color: GREEN, background: SURF }}>{val}</div>
    </div>
  );
  const op = (t) => <div style={{ fontSize: 30, fontWeight: 900, color: FG, alignSelf: "center" }}>{t}</div>;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "center", margin: "10px 0" }}>
      {box("f(3): trinn 3", 3, TRIN[3])}
      {op("+")}
      {box("f(2): trinn 2", 2, TRIN[2])}
      {op("=")}
      {box("f(4): trinn 4", 5, TRIN[4])}
    </div>
  );
}

// 4. Delproblem og svar: samme spørsmål, men to ulike ting.
export function DelSvarFig() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12, alignItems: "stretch" }}>
      <div style={{ border: "3px solid " + TRIN[3], borderRadius: 12, padding: "10px 12px", background: SURF }}>
        <div style={{ fontWeight: 900, color: TRIN[3], fontSize: 17 }}>Delproblem: trinn 3</div>
        <div style={{ fontSize: 16, marginTop: 4 }}>Spørsmålet vi løser nå: hvor mange måter finnes det å nå trinn 3?</div>
      </div>
      <div style={{ border: "3px solid " + GREEN, borderRadius: 12, padding: "10px 12px", background: SURF }}>
        <div style={{ fontWeight: 900, color: GREEN, fontSize: 17 }}>Svar på delproblemet: 3</div>
        <div style={{ fontSize: 16, marginTop: 4 }}>Det er ett tall. Vi lagrer det, så det kan brukes igjen når trinn 4 trenger det.</div>
      </div>
    </div>
  );
}

// ---------- Trærne: generert fra algoritmen ----------
// Hver node er et kall f(n). Trinn 0 og 1 er grunntilfeller, og de har ingen barn.
export function byggF(N) {
  const nodes = [];
  const build = (n, depth, parent) => {
    const id = nodes.length;
    nodes.push({ id, n, depth, parent, kids: [] });
    if (parent !== null) nodes[parent].kids.push(id);
    if (n >= 2) { build(n - 1, depth + 1, id); build(n - 2, depth + 1, id); }
    return id;
  };
  build(N, 0, null);
  let leaf = 0;
  const place = (id, pitch) => {
    const nd = nodes[id];
    if (nd.kids.length === 0) { nd.x = 46 + leaf * pitch; leaf++; }
    else { nd.kids.forEach(k => place(k, pitch)); nd.x = nd.kids.reduce((a, k) => a + nodes[k].x, 0) / nd.kids.length; }
    nd.y = 42 + nd.depth * 78;
  };
  place(0, 96);
  return nodes;
}

// Med lagring: kallene, oppslagene og lagringene, i den rekkefølgen algoritmen gjør dem.
// Oppslag hopper over barna til noden, og de noder blir stående som ikke besøkt.
export function memoHendelser(nodes) {
  const ev = [];
  const cache = {};
  const hit = [];
  const skipped = [];
  const visit = (id) => {
    const nd = nodes[id];
    if (cache[nd.n] !== undefined) {
      ev.push({ type: "hit", n: nd.n, v: cache[nd.n], id });
      hit.push(id);
      nodes.filter(x => x.parent === id).forEach(x => skipped.push(x.id));
      return cache[nd.n];
    }
    ev.push({ type: "call", n: nd.n, id });
    let v;
    if (nd.n < 2) v = 1;
    else { const a = visit(nd.kids[0]); const b = visit(nd.kids[1]); v = a + b; }
    cache[nd.n] = v;
    ev.push({ type: "store", n: nd.n, v, id });
    return v;
  };
  visit(0);
  return { ev, cache, hit, skipped };
}

// Trær: nodene farges etter delproblemet. Kallnummeret står i det lille merket øverst til venstre.
// hitIds får en stiplet ramme og «slå opp». dimIds er noder som ikke besøkes.
export function FTre({ nodes, width = 460, height = 300, hitIds = [], dimIds = [], showOrder = true }) {
  const byId = {};
  nodes.forEach(nd => { byId[nd.id] = nd; });
  const edges = nodes.filter(nd => nd.parent !== null).map(nd => [nd.parent, nd.id]);
  const R = 22;
  let order = 0;
  const ordered = nodes.map(nd => ({ ...nd, ord: ++order }));
  const dimmed = (id) => dimIds.includes(id);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img">
      {edges.map(([a, b], k) => {
        const na = byId[a], nb = byId[b];
        const off = dimmed(b);
        return <line key={k} x1={na.x} y1={na.y + R} x2={nb.x} y2={nb.y - R} style={{ stroke: off ? "#cbd5e1" : FG, strokeWidth: 1.8, strokeDasharray: off ? "4 4" : undefined }} />;
      })}
      {ordered.map(nd => {
        const hit = hitIds.includes(nd.id);
        const off = dimmed(nd.id);
        const col = off ? "#cbd5e1" : TRIN[nd.n];
        return (
          <g key={nd.id}>
            <circle cx={nd.x} cy={nd.y} r={R} style={{ fill: hit ? "transparent" : SURF, stroke: col, strokeWidth: 3, strokeDasharray: hit || off ? "4 3" : undefined }} />
            <text x={nd.x} y={nd.y + 7} textAnchor="middle" style={{ fontSize: 19, fontWeight: 900, fill: col }}>{nd.n}</text>
            {showOrder && !off && <g>
              <circle cx={nd.x - R + 2} cy={nd.y - R + 2} r={9} style={{ fill: FG, stroke: SURF, strokeWidth: 1.4 }} />
              <text x={nd.x - R + 2} y={nd.y - R + 6} textAnchor="middle" style={{ fontSize: 11, fontWeight: 800, fill: SURF }}>{nd.ord}</text>
            </g>}
            {hit && <text x={nd.x} y={nd.y + R + 15} textAnchor="middle" style={{ fontSize: 13, fontWeight: 800, fill: VCOL6.b }}>slå opp</text>}
          </g>
        );
      })}
    </svg>
  );
}

// 5. Overlapp: rekursjonstreet for trinn 4 uten lagring. Samme delproblem får samme farge og kommer opp igjen.
export function OverlappTre() {
  const nodes = byggF(4);
  const count = {};
  nodes.forEach(nd => { count[nd.n] = (count[nd.n] || 0) + 1; });
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
      <FTre nodes={nodes} width={460} height={300} showOrder />
      <div style={{ fontSize: 16, lineHeight: 1.7, flex: "1 1 220px" }}>
        <div><b>{nodes.length} kall</b> for trinn 4.</div>
        <div>Trinn 2 kalles <b style={{ color: TRIN[2] }}>{count[2]} ganger</b>.</div>
        <div>Trinn 1 kalles <b style={{ color: TRIN[1] }}>{count[1]} ganger</b>.</div>
        <div>Trinn 0 kalles <b style={{ color: TRIN[0] }}>{count[0]} ganger</b>.</div>
        <div style={{ marginTop: 6, color: MUTED }}>Tallene i de små merkene viser kallrekkefølgen.</div>
      </div>
    </div>
  );
}

// 6. Lagring: hva som skjer i rekkefølgen, og hva som ligger i lageret til slutt.
export function LagringFig() {
  const nodes = byggF(4);
  const { ev, cache } = memoHendelser(nodes);
  const cells = ev.map((e, k) => {
    const col = e.type === "hit" ? VCOL6.b : e.type === "store" ? GREEN : TRIN[e.n];
    const txt = e.type === "call" ? `kall f(${e.n})` : e.type === "store" ? `lagre f(${e.n}) = ${e.v}` : `slå opp f(${e.n}) = ${e.v}`;
    return (
      <div key={k} style={{ border: "2px solid " + col, borderRadius: 10, padding: "6px 8px", minWidth: 0, background: e.type === "hit" ? "color-mix(in srgb, var(--v-ptr) 14%, transparent)" : SURF }}>
        <div style={{ fontSize: 12, color: MUTED, fontWeight: 800 }}>{k + 1}.</div>
        <div style={{ fontSize: 15, fontWeight: 900, color: col }}>{txt}</div>
      </div>
    );
  });
  const keys = Object.keys(cache).map(Number).sort((a, b) => a - b);
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(132px, 1fr))", gap: 8 }}>{cells}</div>
      <div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
        <b>Lageret til slutt:</b>
        {keys.map(k => (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <span style={{ border: "2px solid " + VCOL6.key, borderRadius: 999, padding: "2px 9px", fontWeight: 900, color: VCOL6.key }}>{k}</span>
            <span style={{ fontWeight: 900 }}>→</span>
            <span style={{ border: "2px solid " + GREEN, borderRadius: 6, padding: "2px 8px", fontWeight: 900, color: GREEN }}>{cache[k]}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// 7. Rekursjon og memoisering ved siden av hverandre, med samme tall.
export function RekursjonVsMemo() {
  const nodes = byggF(4);
  const { ev, hit, skipped } = memoHendelser(nodes);
  const computed = ev.filter(e => e.type === "store").length;
  const hits = ev.filter(e => e.type === "hit").length;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "flex-start" }}>
      <div style={{ flex: "1 1 300px", minWidth: 0 }}>
        <div style={{ fontWeight: 900, fontSize: 17, marginBottom: 4 }}>Rekursjon: {nodes.length} kall</div>
        <FTre nodes={nodes} width={460} height={300} showOrder />
      </div>
      <div style={{ flex: "1 1 300px", minWidth: 0 }}>
        <div style={{ fontWeight: 900, fontSize: 17, marginBottom: 4 }}>Memoisering: {computed} utregninger, {hits} oppslag</div>
        <FTre nodes={nodes} width={460} height={300} hitIds={hit} dimIds={skipped} showOrder={false} />
      </div>
    </div>
  );
}

// 8. Tre måter å løse samme problem på: rekursjon, memoisering og bottom-up, med samme tall f(4).
// Venstre: alle kall. Midten: samme tre, men lagrede svar slås opp. Høyre: tabellen fylles fra venstre.
const TKEY = ["q", "p", "j", "i", "n"];
function Panel({ tittel, undertittel, children }) {
  return (
    <div style={{ flex: "1 1 300px", minWidth: 0, border: "1px solid var(--line)", borderRadius: 12, padding: "10px 12px", background: SURF }}>
      <div style={{ fontWeight: 900, fontSize: 17 }}>{tittel}</div>
      <div style={{ fontSize: 15, color: MUTED, fontWeight: 700, marginBottom: 6 }}>{undertittel}</div>
      {children}
    </div>
  );
}
export function TopDownBottomUp() {
  const nodes = byggF(4);
  const { ev, hit, skipped } = memoHendelser(nodes);
  const utregninger = ev.filter(e => e.type === "store").length;
  const oppslag = ev.filter(e => e.type === "hit").length;
  const f = [1, 1, 2, 3, 5];
  const cells = f.map((v, k) => ({ val: v, state: "done", color: TRIN[k], label: "f(" + k + ")" }));
  const arrows = [];
  for (let k = 2; k <= 4; k++) {
    arrows.push({ from: k - 1, to: k, color: TRIN[k - 1], mk: TKEY[k - 1], depth: 18 });
    arrows.push({ from: k - 2, to: k, color: TRIN[k - 2], mk: TKEY[k - 2], depth: 52 });
  }
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "stretch" }}>
      <Panel tittel="Rekursjon" undertittel={`${nodes.length} kall, samme delproblem regnes om og om igjen`}>
        <FTre nodes={nodes} width={460} height={300} showOrder />
      </Panel>
      <Panel tittel="Memoisering" undertittel={`${utregninger} utregninger, ${oppslag} oppslag`}>
        <FTre nodes={nodes} width={460} height={300} hitIds={hit} dimIds={skipped} showOrder={false} />
      </Panel>
      <Panel tittel="Bottom-up" undertittel="5 celler, hver regnes ut én gang, fra venstre">
        <div style={{ overflowX: "auto" }}>
          <DpRow cells={cells} arrows={arrows} width={460} height={190} pitch={84} s={56} top={44} left={20} />
        </div>
      </Panel>
    </div>
  );
}

// ---------- Delinstansgrafen ----------
export function DelGraf() {
  const pos = { 4: [250, 40], 3: [110, 150], 2: [390, 150], 1: [200, 262], 0: [420, 262] };
  const edges = [[4, 3], [4, 2], [3, 2], [3, 1], [2, 1], [2, 0]];
  const R = 29;
  const f = { 0: 1, 1: 1, 2: 2, 3: 3, 4: 5 };
  return (
    <svg viewBox="0 0 560 330" width="560" height="330" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Delinstansgraf for trappen">
      <ArrowDefs />
      {edges.map(([a, b], k) => {
        const [x1, y1] = pos[a], [x2, y2] = pos[b];
        const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
        return <line key={k} x1={x1 + (dx / L) * (R + 3)} y1={y1 + (dy / L) * (R + 3)} x2={x2 - (dx / L) * (R + 9)} y2={y2 - (dy / L) * (R + 9)} style={{ stroke: TRIN[b], strokeWidth: 3 }} markerEnd={mk(b === 3 ? "i" : b === 2 ? "j" : "grey")} />;
      })}
      {Object.keys(pos).map(k => {
        const [x, y] = pos[k];
        const col = TRIN[k];
        return (
          <g key={k}>
            <circle cx={x} cy={y} r={R} style={{ fill: SURF, stroke: col, strokeWidth: 3 }} />
            <text x={x} y={y - 2} textAnchor="middle" style={{ fontSize: 17, fontWeight: 900, fill: col }}>{k}</text>
            <text x={x} y={y + 17} textAnchor="middle" style={{ fontSize: 15, fontWeight: 900, fill: GREEN }}>= {f[k]}</text>
          </g>
        );
      })}
      <text x={280} y={322} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: MUTED }}>Pilene peker på delproblemene svaret bruker.</text>
    </svg>
  );
}

// ---------- Optimal delstruktur: korteste vei i et lite nett (lysark 25–29) ----------
export function KortesteVei() {
  const pos = { 1: [90, 60], 2: [300, 60], 3: [90, 210], 4: [300, 210] };
  const E = [[1, 2, 1], [2, 4, 2], [1, 3, 3], [3, 4, 1]];
  const R = 24;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
      <svg viewBox="0 0 380 270" width="380" height="270" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Korteste vei fra 1 til 4">
        {E.map(([a, b, w], k) => {
          const onPath = (a === 1 && b === 2) || (a === 2 && b === 4);
          const [x1, y1] = pos[a], [x2, y2] = pos[b];
          return (
            <g key={k}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: onPath ? VCOL6.j : "#94a3b8", strokeWidth: onPath ? 6 : 2.4 }} />
              <rect x={(x1 + x2) / 2 - 15} y={(y1 + y2) / 2 - 13} width={30} height={24} rx={6} style={{ fill: SURF, stroke: VCOL6.v, strokeWidth: 2 }} />
              <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 + 4} textAnchor="middle" style={{ fontSize: 15, fontWeight: 900, fill: VCOL6.v }}>{w}</text>
            </g>
          );
        })}
        {Object.keys(pos).map(k => {
          const [x, y] = pos[k];
          return (
            <g key={k}>
              <circle cx={x} cy={y} r={R} style={{ fill: SURF, stroke: FG, strokeWidth: 2.4 }} />
              <text x={x} y={y + 8} textAnchor="middle" style={{ fontSize: 22, fontWeight: 900, fill: FG }}>{k}</text>
            </g>
          );
        })}
      </svg>
      <div style={{ flex: "1 1 260px", fontSize: 16, lineHeight: 1.7 }}>
        <div><b>Korteste vei 1 → 4:</b> 1 → 2 → 4, med lengde <b style={{ color: GREEN }}>3</b>.</div>
        <div>Den er satt sammen av to delveier:</div>
        <div><b style={{ color: VCOL6.j }}>1 → 2</b> med lengde 1, og <b style={{ color: VCOL6.j }}>2 → 4</b> med lengde 2.</div>
        <div style={{ color: MUTED, marginTop: 6 }}>Via 3 blir det 3 + 1 = 4, så den er lengre.</div>
      </div>
    </div>
  );
}

// ---------- Gjenkjenning ----------
export function Gjenkjenn() {
  const q = [
    "Kan problemet deles i mindre problemer av samme type?",
    "Kan svaret for hele problemet skrives med svar for de mindre?",
    "Dukker de samme mindre problemene opp flere ganger?"
  ];
  const cols = [TRIN[4], TRIN[3], TRIN[2]];
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 8 }}>
        {q.map((t, k) => (
          <div key={k} style={{ border: "2px solid " + cols[k], borderRadius: 12, padding: "8px 10px", background: SURF }}>
            <div style={{ fontWeight: 900, color: cols[k], fontSize: 18 }}>{k + 1}</div>
            <div style={{ fontSize: 15, lineHeight: 1.4 }}>{t}</div>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 8 }}>Ja på alle tre er et godt tegn på at DP passer. Ord som «antall måter», «størst» eller «minst», og «ta med eller ikke», er vanlige tegn i oppgaven.</p>
    </div>
  );
}

// ---------- Tre og tabell i samme figur (memoisering) ----------
// Venstre: kalltreet for trinn 4 med lagring. Høyre: lagringstabellen, med hvilket kall som regnet ut verdien.
export function RekursjonOgLager() {
  const nodes = byggF(4);
  const { hit, skipped } = memoHendelser(nodes);
  const rows = [0, 1, 2, 3, 4].map(n => ({ n, v: [1, 1, 2, 3, 5][n] }));
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "flex-start" }}>
      <div style={{ flex: "1 1 320px", minWidth: 0 }}>
        <div style={{ fontWeight: 900, fontSize: 16, marginBottom: 4 }}>Kalltreet med lagring</div>
        <FTre nodes={nodes} width={460} height={300} hitIds={hit} dimIds={skipped} showOrder={false} />
      </div>
      <div style={{ flex: "1 1 200px", minWidth: 0 }}>
        <div style={{ fontWeight: 900, fontSize: 16, marginBottom: 4 }}>Lagringstabellen</div>
        <table className="tab" style={{ fontSize: 16 }}>
          <thead><tr><th>n</th><th>f(n)</th><th>lagret</th></tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.n}>
                <td style={{ color: TRIN[r.n], fontWeight: 900 }}>{r.n}</td>
                <td style={{ color: GREEN, fontWeight: 900 }}>{r.v}</td>
                <td style={{ color: MUTED }}>{r.n < 2 ? "grunnlag" : `f(${r.n - 1}) + f(${r.n - 2})`}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ marginTop: 8, fontSize: 15, lineHeight: 1.6 }}>
          <div>Stiplet node: slå opp i tabellen, ingen nye kall.</div>
          <div>Hver rad regnes ut én gang.</div>
        </div>
      </div>
    </div>
  );
}

// ---------- Bottom-up regner ut hver verdi ----------
// Hver linje er én utregning. Tallene som brukes, har samme farge som delproblemet de kommer fra.
export function BottomUpRegning() {
  const f = (n) => <span style={{ color: TRIN[n], fontWeight: 900 }}>f({n})</span>;
  const val = (v) => <span style={{ color: GREEN, fontWeight: 900 }}>{v}</span>;
  const line = (lhs, sym, num, res) => (
    <div style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: 10, alignItems: "center", padding: "8px 10px", border: "2px solid var(--line)", borderRadius: 10, background: SURF, fontSize: 18 }}>
      <div>{lhs}</div>
      <div>{sym} = {num} = {val(res)}</div>
    </div>
  );
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <div style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: 10, alignItems: "center", padding: "8px 10px", border: "2px solid var(--line)", borderRadius: 10, background: SURF, fontSize: 18 }}>
        <div>{f(0)}, {f(1)}</div>
        <div>grunnlag: {val(1)}, {val(1)}</div>
      </div>
      {line(f(2), <span>{f(1)} + {f(0)}</span>, "1 + 1", 2)}
      {line(f(3), <span>{f(2)} + {f(1)}</span>, "2 + 1", 3)}
      {line(f(4), <span>{f(3)} + {f(2)}</span>, "3 + 2", 5)}
    </div>
  );
}
