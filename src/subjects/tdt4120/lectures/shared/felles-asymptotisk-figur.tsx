// Se docs/fag/tdt4120-forelesninger.md.
import * as React from "react";
import { rt } from "../../../../components/lesson/teachingText";

// ---------- Asymptotisk notasjon som figur ----------
// Fargene er faste: f(n) hvit, O blå, Ω rød, Θ grønn, o lilla, ω oransje.
export type AsymType = "O" | "Omega" | "Theta" | "o" | "omega";
type Fn = (n: number) => number;
type Band = { type: AsymType; g: string; c: number; c2?: number };
export type AsymFigProps = {
  f: string;
  bands: Band[];
  xMax?: number;
  interactive?: boolean;
  title?: string;
  math?: string;
  caption?: React.ReactNode;
};
export const AF_FUNCS: Record<string, { f: Fn; t: string }> = {
  "1": { f: () => 1, t: "1" },
  "n": { f: n => n, t: "n" },
  "5n": { f: n => 5 * n, t: "5n" },
  "5n+3": { f: n => 5 * n + 3, t: "5n + 3" },
  "3n+10": { f: n => 3 * n + 10, t: "3n + 10" },
  "n2": { f: n => n * n, t: "n²" },
  "n2h": { f: n => n * n / 2 - n / 2, t: "n²/2 − n/2" },
  "n2+5n": { f: n => n * n + 5 * n, t: "n² + 5n" },
  "n3": { f: n => n * n * n, t: "n³" },
  "n3p": { f: n => n * n * n + n * n + n, t: "n³ + n² + n" },
  "2^n": { f: n => Math.pow(2, n), t: "2ⁿ" },
  "2^(n+1)": { f: n => Math.pow(2, n + 1), t: "2ⁿ⁺¹" },
  "4^n": { f: n => Math.pow(4, n), t: "4ⁿ" }
};
export const AF_COL = { O: "#3b82f6", Omega: "#ef4444", Theta: "#22c55e", o: "#a855f7", omega: "#f97316" };
export const AF_SYM = { O: "O", Omega: "Ω", Theta: "Θ", o: "o", omega: "ω" };
export const AF_REL = { O: "≤", Omega: "≥", Theta: "mellom", o: "<", omega: ">" };
export const AF_MAXN = 300;
export const AF_CVALS = [0.01, 0.02, 0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 3, 4, 6, 8, 10];

export function afHolds(type: AsymType, fv: number, gv: number, c: number, c2: number) {
  if (type === "O") return fv <= c * gv;
  if (type === "Omega") return c * gv <= fv;
  if (type === "Theta") return c * gv <= fv && fv <= c2 * gv;
  if (type === "o") return fv < c * gv;
  return c * gv < fv; // omega
}
// n₀: den minste n fra der ulikheten holder for alle større n (innen AF_MAXN). null hvis den ikke holder.
export function afN0(type: AsymType, f: Fn, g: Fn, c: number, c2: number) {
  let last = 0;
  for (let n = 1; n <= AF_MAXN; n++) if (!afHolds(type, f(n), g(n), c, c2)) last = n;
  if (last >= AF_MAXN) return null;
  return last + 1;
}
export function afNearest(v: number) {
  let best = 0;
  AF_CVALS.forEach((x, k) => { if (Math.abs(x - v) < Math.abs(AF_CVALS[best] - v)) best = k; });
  return best;
}

// bands: [{type: "O"|"Omega"|"Theta"|"o"|"omega", g: "n2", c: 1, c2: 2}]
// Det første båndet kan justeres med glidebryter. Θ bruker c som nedre og c2 som øvre grense.
export function AsymFig(props: AsymFigProps) {
  const FX = AF_FUNCS[props.f];
  const bands = props.bands;
  const X = props.xMax || 30;
  const interactive = props.interactive !== false;
  const b0 = bands[0];
  const [ci, setCi] = React.useState(afNearest(b0.c));
  const [c2i, setC2i] = React.useState(afNearest(b0.c2 || 2));
  const c = AF_CVALS[ci];
  const c2 = AF_CVALS[c2i];
  const B = bands.map((b, k) => k === 0 ? Object.assign({}, b, { c: c, c2: b.type === "Theta" ? c2 : b.c2 }) : b) as (Band & { c2: number })[]; // c2 leses bare for Θ, som alltid har den
  const xs: number[] = []; for (let n = 1; n <= X; n++) xs.push(n);
  const fv = xs.map(FX.f);
  const lowVals = B.map(b => xs.map(n => b.c * AF_FUNCS[b.g].f(n)));
  const highVals = B.map(b => b.type === "Theta" ? xs.map(n => b.c2 * AF_FUNCS[b.g].f(n)) : null);
  let yMax = Math.max(fv[X - 1], ...lowVals.map(v => v[X - 1]), ...highVals.filter(v => v !== null).map(v => v[X - 1])) * 1.08;
  if (!isFinite(yMax) || yMax <= 0) yMax = 1;
  const W = 480, H = 260, pl = 40, pr = 12, pt = 12, pb = 34;
  const iw = W - pl - pr, ih = H - pt - pb;
  const sx = (n: number) => pl + ((n - 1) / ((X - 1) || 1)) * iw;
  const sy = (y: number) => pt + (1 - Math.min(Math.max(y, 0), yMax) / yMax) * ih;
  const n0s = B.map(b => afN0(b.type, FX.f, AF_FUNCS[b.g].f, b.c, b.c2));
  const areas = B.map((b, k) => {
    const n0 = n0s[k];
    if (n0 === null || n0 > X) return null;
    const ns: number[] = []; for (let n = n0; n <= X; n++) ns.push(n);
    const gv = (n: number) => b.c * AF_FUNCS[b.g].f(n);
    let top: number[][], bottom: number[][];
    if (b.type === "O" || b.type === "o") {
      top = ns.map(n => [sx(n), sy(gv(n))]);
      bottom = ns.slice().reverse().map(n => [sx(n), sy(0)]);
    } else if (b.type === "Omega" || b.type === "omega") {
      top = ns.map(n => [sx(n), sy(yMax)]);
      bottom = ns.slice().reverse().map(n => [sx(n), sy(gv(n))]);
    } else {
      top = ns.map(n => [sx(n), sy(b.c2 * AF_FUNCS[b.g].f(n))]);
      bottom = ns.slice().reverse().map(n => [sx(n), sy(gv(n))]);
    }
    return "M" + top.concat(bottom).map(p => p[0] + " " + p[1]).join(" L") + " Z";
  });
  const pts = (vals: number[]) => xs.map((n, k) => sx(n) + "," + sy(vals[k])).join(" ");
  const verdict = B.map((b, k) => {
    const sym = AF_SYM[b.type];
    const rel = b.type === "Theta"
      ? `${sym}: f(n) ligger mellom ${b.c}·${AF_FUNCS[b.g].t} og ${b.c2}·${AF_FUNCS[b.g].t}`
      : `${sym}: f(n) ${AF_REL[b.type]} ${b.c}·${AF_FUNCS[b.g].t}`;
    return n0s[k] === null ? rel + ". Ingen n₀ i området: ulikheten holder ikke for store n." : rel + ` for alle n ≥ ${n0s[k]}.`;
  });
  return (
    <figure className="asym">
      {props.title && <figcaption className="asym-title">{props.title}</figcaption>}
      <svg viewBox={"0 0 " + W + " " + H} width="100%" role="img" aria-label={"Figur: " + (props.title || "asymptotisk notasjon")}>
        {areas.map((d, k) => d ? <path key={"a" + k} d={d} fill={AF_COL[B[k].type]} opacity="0.28" /> : null)}
        {[0, 0.25, 0.5, 0.75, 1].map((t, k) => (
          <line key={"g" + k} x1={pl} x2={W - pr} y1={sy(yMax * t)} y2={sy(yMax * t)} stroke="#334155" strokeWidth="1" />
        ))}
        <line x1={pl} x2={pl} y1={pt} y2={H - pb} stroke="#94a3b8" />
        <line x1={pl} x2={W - pr} y1={H - pb} y2={H - pb} stroke="#94a3b8" />
        {[1, Math.round(X / 2), X].map((t, k) => (
          <text key={"x" + k} x={sx(t)} y={H - pb + 16} textAnchor="middle" style={{ fill: "#cbd5e1" }} fontSize="13">{t}</text>
        ))}
        <text x={W - pr} y={H - 4} textAnchor="end" style={{ fill: "#cbd5e1" }} fontSize="13">n</text>
        {B.map((b, k) => (
          <g key={"b" + k}>
            <polyline points={pts(lowVals[k])} fill="none" stroke={AF_COL[b.type]} strokeWidth="2.5" strokeDasharray="7 5" />
            {b.type === "Theta" && <polyline points={pts(highVals[k] ?? [])} fill="none" stroke={AF_COL[b.type]} strokeWidth="2.5" strokeDasharray="7 5" />}
            {n0s[k] !== null && n0s[k] <= X && (
              <g>
                <line x1={sx(n0s[k])} x2={sx(n0s[k])} y1={pt} y2={H - pb} stroke={AF_COL[b.type]} strokeWidth="1.5" strokeDasharray="3 4" />
                <text x={sx(n0s[k]) + 5} y={pt + 14 + k * 16} style={{ fill: `color-mix(in srgb, ${AF_COL[b.type]} 60%, white)` }} fontSize="13" fontWeight="600">n₀ = {n0s[k]} ({AF_SYM[b.type]})</text>
              </g>
            )}
          </g>
        ))}
        <polyline points={pts(fv)} fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinejoin="round" />
      </svg>
      <div className="asym-legend">
        <span><i style={{ background: "#ffffff" }} />f(n) = {FX.t}</span>
        {B.map((b, k) => (
          <span key={k}><i style={{ background: AF_COL[b.type] }} />{AF_SYM[b.type]}({AF_FUNCS[b.g].t}) {n0s[k] === null ? "ingen n₀" : "n₀ = " + n0s[k]}</span>
        ))}
      </div>
      {interactive && (
        <div className="asym-ctrl">
          <label>c = <b>{c}</b>
            <input type="range" min="0" max={AF_CVALS.length - 1} value={ci} onChange={e => setCi(Number(e.target.value))} aria-label="Konstanten c" />
          </label>
          {B[0].type === "Theta" && (
            <label>c₂ = <b>{c2}</b>
              <input type="range" min="0" max={AF_CVALS.length - 1} value={c2i} onChange={e => setC2i(Number(e.target.value))} aria-label="Konstanten c2" />
            </label>
          )}
        </div>
      )}
      <div className="asym-verdict">
        {verdict.map((v, k) => <div key={k} style={{ color: AF_COL[B[k].type] }}>{v}</div>)}
      </div>
      {props.math && <div className="asym-math">{rt(props.math)}</div>}
      {props.caption && <p className="small muted" style={{ margin: "4px 0 0" }}>{props.caption}</p>}
    </figure>
  );
}

export function AsymGrid({ children }: { children: React.ReactNode }) {
  return <div className="asym-grid">{children}</div>;
}


