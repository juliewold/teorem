// @ts-nocheck
// Tema 2: Å telle steg. Ny fil.
// Figurene viser hva n er, hva en operasjon er, og hvordan én løkke gir lineær og to nøstede løkker gir kvadratisk arbeid.
import * as React from "react";
import { PseudocodeWindow } from "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { rt } from "../shared/felles-komponenter";
import { StepCounters } from "../../../../components/lesson/StepPlayer/StepCounters";
import { StepPlayer } from "../../../../components/lesson/StepPlayer/StepPlayer";

const box = (extra = {}) => ({
  border: "2px solid var(--fg)", borderRadius: 8, background: "var(--surface)", color: "var(--fg)",
  fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", ...extra
});

// ---------- 1. Hva er n? ----------
const N_POOL = [5, 2, 4, 6, 1, 3, 8, 7, 9, 0];
export function NFigur() {
  const [n, setN] = React.useState(6);
  return (
    <section className="viz-wrap" aria-label="Hva er n">
      <div className="viz-head"><b className="viz-title">Hva er <span style={{ color: "var(--pink)" }}>n</span>?</b></div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "10px 0" }}>
        {N_POOL.slice(0, n).map((v, k) => (
          <div key={k} style={box({ width: 52, height: 64, fontSize: 24 })}>{v}</div>
        ))}
      </div>
      <div className="slider">
        <label htmlFor="n-slider">Antall tall: <span style={{ color: "var(--pink)", fontWeight: 600 }}>n = {n}</span></label>
        <input id="n-slider" type="range" min="1" max="10" value={n} onChange={e => setN(Number(e.target.value))} />
      </div>
      <p className="small muted" style={{ margin: "6px 0 0" }}>{rt("Størrelsen $n$ er antall ting algoritmen må jobbe med. Mer input betyr større $n$.")}</p>
    </section>
  );
}

// ---------- 2. Hva er en operasjon? Tell hvert steg ----------
const TELL_CODE = [
  { n: "1", ln: 1, t: "sum = 0" },
  { n: "2", ln: 2, t: "for i = 1 to n" },
  { n: "3", ln: 3, t: "  sum = sum + A[i]" },
  { n: "4", ln: 4, t: "return sum" }
];
const TELL_A = [4, 1, 3];

// Hver hendelse er én operasjon. Vi teller hver gang en linje utføres.
export function tellEvents(A) {
  const n = A.length;
  const ev = [];
  let sum = 0;
  ev.push({ line: "1", i: null, sum, cur: null, txt: "sum får startverdien 0." });
  for (let i = 1; i <= n; i++) {
    ev.push({ line: "2", i, sum, cur: i, txt: `i = ${i}. Er i ≤ n = ${n}? Ja, så vi fortsetter.` });
    sum += A[i - 1];
    ev.push({ line: "3", i, sum, cur: i, txt: `Legg til A[${i}] = ${A[i - 1]}. sum blir ${sum}.` });
  }
  ev.push({ line: "2", i: n + 1, sum, cur: null, txt: `i = ${n + 1}. Er i ≤ n? Nei, løkken stopper.` });
  ev.push({ line: "4", i: n + 1, sum, cur: null, txt: `Returner sum = ${sum}.` });
  return ev;
}

const LINE_TILE = { "1": "var(--amber)", "2": "var(--blue)", "3": "var(--teal)", "4": "var(--muted)" };

const TELL_EV = tellEvents(TELL_A);
const TELL_COL = { i: "var(--blue)", sum: "var(--amber)", n: "var(--pink)" };
const tellVars = (names, values) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", fontSize: 18, fontWeight: 600, marginTop: 8 }}>
    {names.map(name => <span key={name} style={{ color: TELL_COL[name] }}>{name} = {values[name] ?? "–"}</span>)}
  </div>
);
export function TellSteg() {
  const n = TELL_A.length;
  return (
    <StepPlayer
      title="Tell hver operasjon"
      steps={TELL_EV}
      columns="even"
      figure={e => (
        <div style={{ display: "flex", gap: 6 }}>
          {TELL_A.map((v, idx) => (
            <div key={idx} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>{idx + 1}</div>
              <div style={box({ width: 48, height: 52, fontSize: 22, borderColor: e.cur === idx + 1 ? "var(--teal)" : "var(--fg)", borderWidth: e.cur === idx + 1 ? 4 : 2 })}>{v}</div>
            </div>
          ))}
          <span style={{ alignSelf: "center", marginLeft: 8, fontWeight: 600, color: "var(--teal)" }}>A</span>
        </div>
      )}
      belowFigure={e => (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }} aria-label="Operasjoner så langt">
          {TELL_EV.slice(0, TELL_EV.indexOf(e) + 1).map((h, idx) => (
            <span key={idx} style={box({ width: 30, height: 30, fontSize: 13, borderColor: LINE_TILE[h.line], color: LINE_TILE[h.line] })}>{h.line}</span>
          ))}
        </div>
      )}
      code={e => <PseudocodeWindow lines={TELL_CODE} active={[e.line]} title="Summer tallene i A" />}
      variables={e => tellVars(["i", "sum", "n"], { ...e, n })}
      explanation={e => ({
        heading: e.txt,
        text: e === TELL_EV.at(-1) && rt(`Totalt ${TELL_EV.length} operasjoner. Med $n = ${n}$ blir det $2n + 3 = ${2 * n + 3}$.`),
      })}
    />
  );
}

// ---------- 3. Én løkke gir lineær kjøretid ----------
export function EnLokkeFigur() {
  const [n, setN] = React.useState(4);
  const seg = [
    { label: "linje 1: sum = 0", v: 1, c: "var(--amber)" },
    { label: "linje 2: i ≤ n (test)", v: n + 1, c: "var(--blue)" },
    { label: "linje 3: legg til", v: n, c: "var(--teal)" },
    { label: "linje 4: return", v: 1, c: "var(--muted)" }
  ];
  const total = seg.reduce((s, x) => s + x.v, 0);
  // Punkter for n = 1..12, med det valgte n markert.
  const W = 560, H = 220, pad = { l: 40, r: 16, t: 16, b: 32 };
  const xs = Array.from({ length: 12 }, (_, k) => k + 1);
  const sx = x => pad.l + ((x - 1) / 11) * (W - pad.l - pad.r);
  const sy = y => pad.t + (1 - y / 27) * (H - pad.t - pad.b);
  return (
    <section className="viz-wrap" aria-label="Lineær kjøretid">
      <div className="viz-head"><b className="viz-title">Én løkke over <span style={{ color: "var(--pink)" }}>n</span> elementer</b></div>
      <div style={{ display: "flex", height: 44, borderRadius: 10, overflow: "hidden", border: "1px solid var(--line)", margin: "10px 0 6px" }} role="img" aria-label={`Totalt ${total} operasjoner, fordelt på linjene`}>
        {seg.map((s, k) => (
          <div key={k} title={s.label} style={{ width: (s.v / total) * 100 + "%", background: s.c, color: "var(--surface)", fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, borderRight: "1px solid var(--bg)" }}>{s.v}</div>
        ))}
      </div>
      <ul className="plain small" style={{ margin: "0 0 8px" }}>
        {seg.map((s, k) => <li key={k}><span style={{ color: s.c, fontWeight: 600 }}>■</span> {s.label}: <b>{s.v}</b></li>)}
      </ul>
      <p style={{ fontWeight: 600, margin: "4px 0" }}>{rt(`Totalt: $1 + (${n} + 1) + ${n} + 1 = 2n + 3 = ${total}$`)}</p>
      <div className="slider">
        <label htmlFor="lok-n">Velg <span style={{ color: "var(--pink)", fontWeight: 600 }}>n = {n}</span></label>
        <input id="lok-n" type="range" min="1" max="12" value={n} onChange={e => setN(Number(e.target.value))} />
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Antall operasjoner øker rett linje når n øker">
        <title>Antall operasjoner mot n</title>
        <desc>Punktene ligger på en rett linje: dobler vi n, dobler vi ca. antall operasjoner.</desc>
        {[0, 9, 18, 27].map(v => (
          <g key={v}><line x1={pad.l} x2={W - pad.r} y1={sy(v)} y2={sy(v)} stroke="var(--line)" /><text x={pad.l - 6} y={sy(v) + 4} textAnchor="end" fontSize="12" fill="var(--muted)">{v}</text></g>
        ))}
        <polyline fill="none" stroke="var(--teal)" strokeWidth="3" points={xs.map(x => sx(x) + "," + sy(2 * x + 3)).join(" ")} />
        {xs.map(x => <circle key={x} cx={sx(x)} cy={sy(2 * x + 3)} r={x === n ? 7 : 3.5} fill={x === n ? "var(--pink)" : "var(--teal)"} />)}
        {xs.map(x => <text key={"x" + x} x={sx(x)} y={H - 10} textAnchor="middle" fontSize="12" fill="var(--muted)">{x}</text>)}
        <text x={pad.l - 6} y={H - 10} textAnchor="end" fontSize="13" fontWeight="600" fill="var(--pink)">n</text>
      </svg>
      <p style={{ fontWeight: 600, margin: "6px 0 0" }}>Dobler vi <span style={{ color: "var(--pink)" }}>n</span>, omtrent dobler vi antall operasjoner. Det kalles <b>lineær</b> kjøretid.</p>
    </section>
  );
}

// ---------- 4. Løkker i løkker gir kvadratisk kjøretid ----------
const LOOP_CODE = ["for i = 1 to n", "  for j = 1 to n", "    m = m + 1"].map((t, k) => ({ n: String(k + 1), t }));
/** Steg k er etter k operasjoner. */
const loopSteps = n => Array.from({ length: n * n + 1 }, (_, k) => ({ k, i: k ? Math.ceil(k / n) : null, j: k ? ((k - 1) % n) + 1 : null }));
export function ToLokkerFigur() {
  const [n, setN] = React.useState(4);
  const steps = React.useMemo(() => loopSteps(n), [n]);
  const total = n * n;
  const range = Array.from({ length: n }, (_, r) => r + 1);
  const cell = (i, j, k) => {
    const nr = (i - 1) * n + j;
    const colour = nr === k ? "var(--orange)" : "var(--teal)";
    return (
      <div key={`${i}-${j}`} style={box({
        width: "100%", aspectRatio: "1 / 1", maxWidth: 46, fontSize: 13,
        background: nr <= k ? colour : "var(--surface)", borderColor: nr <= k ? colour : "var(--line)", color: "var(--surface)"
      })}>{nr <= k ? "1" : ""}</div>
    );
  };
  return (
    <>
      <StepPlayer
        key={n}
        title="To løkker i hverandre"
        steps={steps}
        columns="even"
        interval={380}
        figure={({ k }) => (
          <div style={{ display: "grid", gridTemplateColumns: `28px repeat(${n}, minmax(28px, 46px))`, gap: 4, alignItems: "center" }}>
            <div />
            {range.map(j => <div key={"c" + j} style={{ textAlign: "center", fontWeight: 600, color: "var(--orange)" }}>j={j}</div>)}
            {range.map(i => (
              <React.Fragment key={"r" + i}>
                <div style={{ fontWeight: 600, color: "var(--blue)" }}>i={i}</div>
                {range.map(j => cell(i, j, k))}
              </React.Fragment>
            ))}
          </div>
        )}
        code={({ k }) => <PseudocodeWindow lines={LOOP_CODE} active={k ? ["3"] : []} title="To løkker" />}
        explanation={({ k, i, j }) => ({
          heading: k ? <>Nå: <span style={{ color: "var(--v-i)" }}>i = {i}</span>, <span style={{ color: "var(--v-j)" }}>j = {j}</span>.</> : "Start: ingen operasjoner ennå.",
          text: rt(`Den ytre løkken går $n = ${n}$ ganger. For hver av dem går den indre $n = ${n}$ ganger: $${n} \\cdot ${n} = ${total}$.`),
        })}
        footer={({ k }) => <StepCounters counters={[["Operasjoner", `${k} av ${total}`]]} />}
      />
      <div className="slider">
        <label htmlFor="to-n">n = <span style={{ color: "var(--pink)", fontWeight: 600 }}>{n}</span></label>
        <input id="to-n" type="range" min="1" max="7" value={n} onChange={e => setN(Number(e.target.value))} />
      </div>
      <p style={{ margin: "8px 0 0", fontWeight: 600 }}>Dobler vi <span style={{ color: "var(--pink)" }}>n</span>, blir antall operasjoner <b>fire ganger</b> så stort. Det er <b>kvadratisk</b>: Θ(n²).</p>
    </>
  );
}

// ---------- 5. Hvorfor dropper vi konstanter og mindre ledd? ----------
const KONST_N = [1, 2, 5, 10, 100, 1000];
export function KonstantFigur() {
  const [ni, setNi] = React.useState(3);
  const n = KONST_N[ni];
  const parts = [
    { label: "3n²", v: 3 * n * n, c: "var(--purple)" },
    { label: "5n", v: 5 * n, c: "var(--teal)" },
    { label: "2", v: 2, c: "var(--muted)" }
  ];
  const total = parts.reduce((s, p) => s + p.v, 0);
  const share = parts[0].v / total;
  return (
    <section className="viz-wrap" aria-label="Konstanter og mindre ledd">
      <div className="viz-head"><b className="viz-title">Tenkt algoritme: 3n² + 5n + 2 operasjoner</b></div>
      <div style={{ margin: "10px 0 4px", fontWeight: 600, fontSize: 18 }}>
        n = <span style={{ color: "var(--pink)" }}>{n.toLocaleString("no-NO")}</span>
      </div>
      <div style={{ display: "flex", height: 48, borderRadius: 10, overflow: "hidden", border: "1px solid var(--line)" }} role="img" aria-label={`n²-leddet er ${(share * 100).toFixed(1)} prosent av totalen`}>
        {parts.map((p, k) => (
          <div key={k} style={{ width: Math.max((p.v / total) * 100, 0.6) + "%", background: p.c, color: "var(--surface)", fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, overflow: "hidden", whiteSpace: "nowrap" }}>
            {p.v / total > 0.12 ? p.label : ""}
          </div>
        ))}
      </div>
      <p style={{ margin: "8px 0", fontWeight: 600 }}>
        {rt(`Totalt $${total.toLocaleString("no-NO")}$ operasjoner. $3n^2$-leddet er ${(share * 100).toFixed(1).replace(".", ",")} % av det.`)}
      </p>
      <div className="slider">
        <label htmlFor="konst-n">Velg n</label>
        <input id="konst-n" type="range" min="0" max={KONST_N.length - 1} value={ni} onChange={e => setNi(Number(e.target.value))} />
      </div>
      <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
        {KONST_N.map((v, k) => <button key={v} onClick={() => setNi(k)} aria-pressed={k === ni} style={{ minHeight: 30, background: k === ni ? "var(--accent)" : undefined, color: k === ni ? "var(--surface)" : undefined }}>n = {v.toLocaleString("no-NO")}</button>)}
      </div>
      <p style={{ margin: "10px 0 0" }}>
        Når n blir stor, bestemmer det raskest voksende leddet nesten alt. Vi skriver derfor bare <b>Θ(n²)</b>: konstanten 3 og de mindre leddene 5n og 2 utelates.
      </p>
    </section>
  );
}
