// @ts-nocheck
// Tema 5: Asymptotisk notasjon. Ny fil.
// Fargene er faste i hele forelesningen: f(n) blå, g(n) lilla, konstanten c oransje, n₀ gul,
// en ulikhet som holder grønn, en ulikhet som bryter rød.
import * as React from "react";
import { rt } from "../shared/felles-komponenter";

export const ASYM_COL = {
  f: "var(--blue)",
  g: "var(--purple)",
  c: "var(--orange)",
  n0: "var(--amber)",
  holds: "var(--green)",
  fails: "var(--red)"
};

// ---------- Intuisjon: f(n) under c·g(n) for n ≥ n₀ ----------
export function OgrensFigur() {
  const [c, setC] = React.useState(4);
  const [n0, setN0] = React.useState(10);
  const f = n => 3 * n + 10;
  const g = n => n;
  const X = 30, Ymax = 100;
  const W = 620, H = 300, pad = { l: 44, r: 18, t: 18, b: 34 };
  const sx = x => pad.l + (x / X) * (W - pad.l - pad.r);
  const sy = y => pad.t + (1 - Math.min(y, Ymax) / Ymax) * (H - pad.t - pad.b);
  const xs = Array.from({ length: X + 1 }, (_, k) => k);
  // Finner alle n fra n₀ og til 200 der ulikheten bryter.
  let firstFail = null;
  for (let n = n0; n <= 200; n++) if (f(n) > c * g(n)) { firstFail = n; break; }
  const holdsForever = firstFail === null;
  const checkN = Array.from({ length: 12 }, (_, k) => k + 1);
  return (
    <section className="viz-wrap" aria-label="Når er f(n) under c·g(n)?">
      <div className="viz-head"><b className="viz-title">Når er <span style={{ color: ASYM_COL.f }}>f(n)</span> under <span style={{ color: ASYM_COL.c }}>c</span>·<span style={{ color: ASYM_COL.g }}>g(n)</span>?</b></div>
      <p style={{ margin: "6px 0 4px", fontWeight: 700 }}>
        {rt("$f(n) = 3n + 10$ (blå), $g(n) = n$ (lilla). Vi prøver med $c \\cdot g(n)$ (stiplet).")}
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={`f(n) = 3n + 10 mot c·n for c = ${c}, n₀ = ${n0}`}>
        <title>f(n) under c·g(n) for n ≥ n₀</title>
        <desc>Den blå linjen f(n) ligger under den stiplede linjen c·g(n) fra n₀ og utover, hvis ulikheten holder.</desc>
        <rect x={sx(n0)} y={pad.t} width={W - pad.r - sx(n0)} height={H - pad.t - pad.b} fill={ASYM_COL.n0} opacity="0.12" />
        {[0, 25, 50, 75, 100].map(v => (
          <g key={v}><line x1={pad.l} x2={W - pad.r} y1={sy(v)} y2={sy(v)} stroke="var(--line)" /><text x={pad.l - 6} y={sy(v) + 4} textAnchor="end" fontSize="12" fill="var(--muted)">{v}</text></g>
        ))}
        {[0, 5, 10, 15, 20, 25, 30].map(x => <text key={x} x={sx(x)} y={H - 12} textAnchor="middle" fontSize="12" fill="var(--muted)">{x}</text>)}
        <line x1={pad.l} x2={pad.l} y1={pad.t} y2={H - pad.b} stroke="var(--fg)" />
        <line x1={pad.l} x2={W - pad.r} y1={H - pad.b} y2={H - pad.b} stroke="var(--fg)" />
        <text x={W - pad.r} y={H - 2} textAnchor="end" fontSize="13" fill="var(--fg)">n</text>
        <polyline fill="none" stroke={ASYM_COL.g} strokeWidth="3" strokeDasharray="8 6" points={xs.map(x => sx(x) + "," + sy(c * g(x))).join(" ")} />
        {xs.filter(x => x >= 1).map(x => (
          <circle key={x} cx={sx(x)} cy={sy(f(x))} r="5" fill={f(x) <= c * g(x) ? ASYM_COL.holds : ASYM_COL.fails} />
        ))}
        <polyline fill="none" stroke={ASYM_COL.f} strokeWidth="4" strokeLinejoin="round" points={xs.map(x => sx(x) + "," + sy(f(x))).join(" ")} />
        <line x1={sx(n0)} x2={sx(n0)} y1={pad.t} y2={H - pad.b} stroke={ASYM_COL.n0} strokeWidth="3" />
        <text x={sx(n0) + 6} y={pad.t + 16} fontSize="14" fontWeight="800" fill={ASYM_COL.n0}>n₀ = {n0}</text>
      </svg>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 8 }}>
        <div className="slider" style={{ flex: "1 1 220px" }}>
          <label htmlFor="og-c"><span style={{ color: ASYM_COL.c, fontWeight: 800 }}>c = {c}</span></label>
          <input id="og-c" type="range" min="1" max="6" value={c} onChange={e => setC(Number(e.target.value))} />
        </div>
        <div className="slider" style={{ flex: "1 1 220px" }}>
          <label htmlFor="og-n0"><span style={{ color: ASYM_COL.n0, fontWeight: 800 }}>n₀ = {n0}</span></label>
          <input id="og-n0" type="range" min="1" max="20" value={n0} onChange={e => setN0(Number(e.target.value))} />
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, margin: "10px 0 4px" }} aria-label="Sjekk for n = 1 til 12">
        {checkN.map(n => {
          const ok = f(n) <= c * g(n);
          const inside = n >= n0;
          return (
            <div key={n} style={{ width: 44, textAlign: "center", fontSize: 13, border: inside ? "2px solid " + ASYM_COL.n0 : "1px solid var(--line)", borderRadius: 8, padding: "4px 0", background: "var(--surface)" }}>
              <div style={{ fontWeight: 800 }}>n={n}</div>
              <div style={{ fontWeight: 900, color: ok ? ASYM_COL.holds : ASYM_COL.fails }}>{ok ? "✓" : "✗"}</div>
            </div>
          );
        })}
      </div>
      <p style={{ margin: "8px 0 0", fontWeight: 800, color: holdsForever ? ASYM_COL.holds : ASYM_COL.fails }}>
        {holdsForever
          ? `✓ For alle n fra n₀ = ${n0} og utover ligger f(n) under c·g(n).`
          : `✗ Ikke for alle n fra n₀ = ${n0}. Ved n = ${firstFail} ligger f(n) over c·g(n).`}
      </p>
      <p className="small muted" style={{ margin: "4px 0 0" }}>
        Prøv c = 3: da blir det aldri nok. {rt("$3n + 10$ er alltid $10$ over $3n$.")} Prøv c = 4 og n₀ = 10: da holder det.
      </p>
    </section>
  );
}

// ---------- Mengder: hvilke funksjoner er med? ----------
const SET_FUNCS = [
  { t: "n", s: "n" },
  { t: "n lg n", s: "n \\lg n" },
  { t: "n²", s: "n^2" },
  { t: "3n² + 2n + 1", s: "3n^2 + 2n + 1" },
  { t: "n² lg n", s: "n^2 \\lg n" },
  { t: "n³", s: "n^3" }
];
// Med g(n) = n²: hvilke funksjoner er med i hver mengde (vekst sammenlignet med n²).
const SET_MEMBERS = {
  O: [true, true, true, true, false, false],
  Omega: [false, false, true, true, true, true],
  Theta: [false, false, true, true, false, false],
  o: [true, true, false, false, false, false],
  omega: [false, false, false, false, true, true]
};
const SET_LABEL = {
  O: { sym: "O(n²)", text: "ikke raskere enn n²" },
  Omega: { sym: "Ω(n²)", text: "ikke tregere enn n²" },
  Theta: { sym: "Θ(n²)", text: "like raskt som n²" },
  o: { sym: "o(n²)", text: "strengt tregere enn n²" },
  omega: { sym: "ω(n²)", text: "strengt raskere enn n²" }
};

export function MengdeFigur() {
  const [kind, setKind] = React.useState("O");
  const mem = SET_MEMBERS[kind];
  return (
    <section className="viz-wrap" aria-label="Mengder av funksjoner">
      <div className="viz-head"><b className="viz-title">En notasjon er en mengde av funksjoner</b></div>
      <div className="row" style={{ gap: 6, flexWrap: "wrap", margin: "8px 0" }}>
        {Object.keys(SET_LABEL).map(k => (
          <button key={k} onClick={() => setKind(k)} aria-pressed={kind === k} style={{ minHeight: 34, background: kind === k ? "var(--accent)" : undefined, color: kind === k ? "#fff" : undefined }}>{SET_LABEL[k].sym}</button>
        ))}
      </div>
      <p style={{ margin: "4px 0 8px", fontWeight: 700 }}>{SET_LABEL[kind].sym} = alle funksjoner som er <b>{SET_LABEL[kind].text}</b>.</p>
      <div style={{ display: "grid", gap: 6 }}>
        {SET_FUNCS.map((fn, k) => (
          <div key={k} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px", borderRadius: 10, border: "2px solid " + (mem[k] ? "var(--green)" : "var(--line)"), background: mem[k] ? "var(--green-soft)" : "var(--surface)", color: "var(--fg)", fontWeight: 700, fontSize: 18 }}>
            <span>{rt("$" + fn.s + "$")}</span>
            <span style={{ fontSize: 14, color: mem[k] ? "var(--green)" : "var(--muted)" }}>{mem[k] ? "med i mengden" : "ikke med"}</span>
          </div>
        ))}
      </div>
      <p className="small muted" style={{ margin: "8px 0 0" }}>Grønne rader er med i mengden. Med g(n) = n² er det samme som å spørre: vokser funksjonen som n² eller raskere/tregere?</p>
    </section>
  );
}

// ---------- Formelle definisjoner (CLRS 3.2), med samme farger som figurene ----------
export function DefinisjonerTabell() {
  const rows = [
    { sym: "O(g)", def: "$f(n) \\in O(g(n))$ hvis det finnes $c > 0$ og $n_0$ slik at $0 \\le f(n) \\le c\\,g(n)$ for alle $n \\ge n_0$.", say: "øvre grense, opp til en konstant" },
    { sym: "\\Omega(g)", def: "$f(n) \\in \\Omega(g(n))$ hvis det finnes $c > 0$ og $n_0$ slik at $0 \\le c\\,g(n) \\le f(n)$ for alle $n \\ge n_0$.", say: "nedre grense, opp til en konstant" },
    { sym: "\\Theta(g)", def: "$f(n) \\in \\Theta(g(n))$ hvis det finnes $c_1, c_2 > 0$ og $n_0$ slik at $c_1 g(n) \\le f(n) \\le c_2 g(n)$ for alle $n \\ge n_0$.", say: "både øvre og nedre grense" },
    { sym: "o(g)", def: "$f(n) \\in o(g(n))$ hvis det for **alle** $c > 0$ finnes $n_0$ slik at $0 \\le f(n) < c\\,g(n)$ for alle $n \\ge n_0$.", say: "øvre grense som ikke er stram" },
    { sym: "\\omega(g)", def: "$f(n) \\in \\omega(g(n))$ hvis det for **alle** $c > 0$ finnes $n_0$ slik at $0 \\le c\\,g(n) < f(n)$ for alle $n \\ge n_0$.", say: "nedre grense som ikke er stram" }
  ];
  return (
    <div>
      <p className="small muted" style={{ margin: "0 0 6px" }}>Likhetstegnet i $f(n) = O(g(n))$ betyr «er med i mengden». Slik skriver CLRS også.</p>
      <table className="tab">
        <thead><tr><th>Notasjon</th><th>Definisjon</th><th>Hva betyr det?</th></tr></thead>
        <tbody>
          {rows.map((r, k) => (
            <tr key={k}>
              <td style={{ fontWeight: 800, whiteSpace: "nowrap" }}>{rt("$" + r.sym + "$")}</td>
              <td>{rt(r.def)}</td>
              <td>{r.say}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small" style={{ margin: "8px 0 0" }}>
        Farger som i figurene: <span style={{ color: ASYM_COL.f, fontWeight: 800 }}>f(n)</span>, <span style={{ color: ASYM_COL.g, fontWeight: 800 }}>g(n)</span>,
        <span style={{ color: ASYM_COL.c, fontWeight: 800 }}> c</span>, <span style={{ color: ASYM_COL.n0, fontWeight: 800 }}>n₀</span>.
      </p>
    </div>
  );
}
