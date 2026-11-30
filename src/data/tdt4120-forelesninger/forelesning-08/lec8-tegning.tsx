// Migrert fra TDT4120-artifacten (32-lec8-tegning.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { AlgoPlayer, CL2, StartArray } from "../shared/felles-simuleringer-clrs";
import { CL } from "../shared/felles-farger";
import { VARC } from "../shared/felles-farger";

// ---------- Grafer: tegning og simuleringer (forelesning 8) ----------
// Noder er sirkler med en bokstav. Fargen viser tilstanden:
// hvit = ikke besøkt, gul = oppdaget (i kø eller på stakk), mørk = ferdig.
// Grønne kanter er med i traverseringstreet. Den gule kanten er den vi sjekker nå.

export const GR_R = 18;

// Fargekoder variabler i forklaringene, med samme farger som i koden (se PSEUDO_COL i p3-core).
export const CV_MAP = { u: "blue", v: "pink", Q: "orange", s: "teal", d: "amber", f: "brown", time: "green", "π": "sky", A: "teal", w: "cyan", key: "purple", S: "green" };
export function cv(t) {
  if (typeof t !== "string") return t;
  return t.replace(/\b(u|v|Q|s|d|f|time|A|w|key|S)\b|π/g, m => "[[" + CV_MAP[m] + ":" + m + "]]");
}

export function GraphBoard({ nodes, edges, state, tags, tree, cur, curEdge, directed, h, rej, fills, rings }) {
  const st = state || {}, tg = tags || {}, tr = tree || [], fl = fills || {};
  const isRej = (a, b) => (rej || []).indexOf(a + "-" + b) >= 0 || (rej || []).indexOf(b + "-" + a) >= 0;
  const isTree = (a, b) => tr.indexOf(a + "-" + b) >= 0 || tr.indexOf(b + "-" + a) >= 0;
  const isCurEdge = (a, b) => curEdge === a + "-" + b || curEdge === b + "-" + a;
  // x og y har variabelfarger (som i resten av forelesning 5). "g" er den gamle markeringen.
  // fills: egen farge per node (brukes for komponenter i SCC). Vinner over tilstandsfargene.
  const fillOf = id => fl[id] ? fl[id].bg : st[id] === "b" ? CL2.val : st[id] === "g" ? CL.cur : st[id] === "x" ? VARC.key : st[id] === "y" ? VARC.y : "var(--surface)";
  // fills[id].fg: valgfri tekstfarge (opt-in, for mørke fyll). rings[id]: valgfri ytre ring i variabelfarge (opt-in).
  const textOf = id => fl[id] ? (fl[id].fg || "var(--fg)") : (st[id] === "b" || st[id] === "x" || st[id] === "y") ? "#ffffff" : "var(--fg)";
  // Kanten starter og slutter på kanten av sirklene, så pilene ikke går inn i noden.
  // To kanter a→b og b→a legges litt til siden for hverandre, så begge synes.
  const hasRev = (a, b) => !!directed && edges.some(e => e[0] === b && e[1] === a);
  const ends = (a, b) => {
    const p = nodes[a], q = nodes[b];
    const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L;
    const off = hasRev(a, b) ? (a < b ? 7 : -7) : 0;
    const px = -uy * off, py = ux * off;
    return { x1: p[0] + ux * GR_R + px, y1: p[1] + uy * GR_R + py, x2: q[0] - ux * (GR_R + 3) + px, y2: q[1] - uy * (GR_R + 3) + py };
  };
  return (
    <div style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 4, marginBottom: 10 }}>
      <svg viewBox="0 0 360 260" width="100%" style={{ display: "block", maxHeight: h || 300 }} role="img" aria-label="Graf">
        <defs>
          <marker id="grA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b" /></marker>
          <marker id="grAok" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill={CL.ok} /></marker>
          <marker id="grAcur" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill={CL.cur} /></marker>
        </defs>
        {edges.map((e, k) => {
          const a = e[0], b = e[1], w = e[2];
          const ok = isTree(a, b), cu = isCurEdge(a, b);
          const rj = !ok && !cu && isRej(a, b);
          const stroke = cu ? CL.cur : ok ? CL.ok : rj ? CL.bad : "#64748b";
          const sw = cu || ok ? 4 : 2;
          const mk = !directed ? undefined : cu ? "url(#grAcur)" : ok ? "url(#grAok)" : "url(#grA)";
          if (a === b) {
            const [x, y] = nodes[a];
            return <path key={k} d={`M${x + 8},${y - GR_R} C${x + 46},${y - 78} ${x - 46},${y - 78} ${x - 8},${y - GR_R}`} fill="none" stroke={stroke} strokeWidth={sw} markerEnd={mk} />;
          }
          const p = ends(a, b);
          const mx = (p.x1 + p.x2) / 2, my = (p.y1 + p.y2) / 2;
          return (
            <g key={k}>
              <line x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} stroke={stroke} strokeWidth={sw} markerEnd={mk} strokeDasharray={rj ? "6 4" : undefined} />
              {w !== undefined && <text x={mx + 8} y={my - 6} style={{ fill: "var(--fg)", fontWeight: 800, fontSize: 14 }}>{w}</text>}
            </g>
          );
        })}
        {Object.keys(nodes).map(id => {
          const [x, y] = nodes[id];
          const sel = cur === id;
          const ring = rings && rings[id];
          return (
            <g key={id}>
              <circle cx={x} cy={y} r={GR_R} style={{ fill: fillOf(id), stroke: ring || (sel ? CL.ptr : "#64748b"), strokeWidth: ring || sel ? 4 : 2 }} />
              <text x={x} y={y + 5} textAnchor="middle" style={{ fill: textOf(id), fontWeight: 800, fontSize: 14 }}>{id}</text>
              {tg[id] && <text x={x} y={y + GR_R + 14} textAnchor="middle" style={{ fill: "var(--fg)", fontWeight: 800, fontSize: 13 }}>{tg[id]}</text>}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export const GR_LEG_STATE = [["var(--surface)", "Hvit: ikke besøkt"], [CL.cur, "Gul (grå i pensum): oppdaget, i kø eller på stakk"], [CL2.val, "Svart: ferdig"], [CL.ok, "Grønn kant: i treet"]];
