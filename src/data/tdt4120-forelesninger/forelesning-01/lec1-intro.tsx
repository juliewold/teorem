// @ts-nocheck
// Figurer for innledningen og induksjonsstigen: brute force og induksjonsstigen. Ny fil.
import * as React from "react";
import { rt } from "../shared/felles-komponenter";

const card = (extra = {}) => ({
  width: 54, height: 72, border: "2px solid var(--fg)", borderRadius: 10, background: "var(--surface)", color: "var(--fg)",
  fontSize: 26, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", ...extra
});

// ---------- Brute force mot Ford-Fulkerson (lysark 63–66) ----------
// Logaritmisk skala, slik at 40 320 og 24 kan vises i samme figur.
export function BruteFigur() {
  const rows = [
    { n: 4, brute: 24, ff: 36, bruteLbl: "24 mulige matchinger", ffLbl: "36 operasjoner" },
    { n: 8, brute: 40320, ff: 70, bruteLbl: "40 320 mulige matchinger", ffLbl: "70 operasjoner" }
  ];
  const max = Math.log10(40320);
  const w = v => (Math.log10(v) / max) * 100 + "%";
  return (
    <section className="viz-wrap" aria-label="Brute force mot Ford-Fulkerson">
      <div className="viz-head"><b className="viz-title">Hvor mye arbeid?</b><span className="counter">Logaritmisk skala</span></div>
      {rows.map(r => (
        <div key={r.n} style={{ margin: "12px 0" }}>
          <div style={{ fontWeight: 800, marginBottom: 4 }}>{rt("$n = " + r.n + "$")}</div>
          <div style={{ display: "grid", gridTemplateColumns: "130px 1fr", gap: 8, alignItems: "center", fontSize: 14 }}>
            <span style={{ color: "var(--red)", fontWeight: 800 }}>Brute force</span>
            <div style={{ height: 26, background: "var(--red-soft)", borderRadius: 6, overflow: "hidden" }}><div style={{ width: w(r.brute), height: "100%", background: "var(--red)" }} /></div>
            <span style={{ color: "var(--muted)" }} />
            <span style={{ fontWeight: 700 }}>{r.bruteLbl}</span>
            <span style={{ color: "var(--blue)", fontWeight: 800 }}>Ford-Fulkerson</span>
            <div style={{ height: 26, background: "var(--blue-soft)", borderRadius: 6, overflow: "hidden" }}><div style={{ width: w(r.ff), height: "100%", background: "var(--blue)" }} /></div>
            <span style={{ color: "var(--muted)" }} />
            <span style={{ fontWeight: 700 }}>{r.ffLbl}</span>
          </div>
        </div>
      ))}
      <p style={{ margin: "8px 0 0", fontWeight: 700 }}>
        Å doble <span style={{ color: "var(--pink)" }}>n</span> fra 4 til 8 gir Ford-Fulkerson omtrent dobbelt så mange operasjoner. Brute force går fra 24 til 40 320.
      </p>
    </section>
  );
}

// ---------- Induksjonsstigen (lysark 46–66) ----------
// Hver sprosse er én runde. Tabellen viser A[1 : i] etter runde i. Grunntilfellet er den nederste sprossen.
const LADDER = [
  { i: 1, arr: [4], sorted: 1, txt: "Grunntilfellet: ett kort er alltid sortert." },
  { i: 2, arr: [2, 4], sorted: 2, txt: "Induksjonssteg: sett inn 2. Da er A[1:2] sortert." },
  { i: 3, arr: [1, 2, 4], sorted: 3, txt: "Anta at A[1:2] er sortert. Sett inn 1. Da er A[1:3] sortert." },
  { i: 4, arr: [1, 2, 3, 4], sorted: 4, txt: "Anta at A[1:3] er sortert. Sett inn 3. Da er hele tabellen sortert." }
];
export function StigeFigur() {
  const [k, setK] = React.useState(0);
  const s = LADDER[k];
  const btn = { minHeight: 32, padding: "4px 10px" };
  return (
    <section className="viz-wrap" aria-label="Induksjonsstigen">
      <div className="viz-head"><b className="viz-title">Induksjon er en stige</b><span className="counter">Sprosse {k + 1} av {LADDER.length}</span></div>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(120px, 180px) 1fr", gap: 18, alignItems: "end", marginTop: 10 }}>
        <svg viewBox="0 0 160 300" width="100%" role="img" aria-label="En stige med sprosser">
          <title>Stigen: én sprosse per runde</title>
          <rect x="30" y="10" width="10" height="280" fill="var(--amber-soft)" stroke="var(--amber)" />
          <rect x="120" y="10" width="10" height="280" fill="var(--amber-soft)" stroke="var(--amber)" />
          {[0, 1, 2, 3].map(r => {
            const y = 250 - r * 66;
            const reached = r < k + 1;
            return <rect key={r} x="40" y={y} width="80" height="10" fill={reached ? "var(--amber)" : "var(--line)"} />;
          })}
          <line x1="10" x2="150" y1="262" y2="262" stroke="var(--fg)" strokeWidth="2" />
        </svg>
        <div>
          {[...LADDER].reverse().map(row => {
            const on = row.i === s.i;
            return (
              <div key={row.i} style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 8, opacity: row.i <= s.i ? 1 : 0.35 }}>
                <span style={{ width: 62, fontSize: 13, fontWeight: 800, color: on ? "var(--amber)" : "var(--muted)" }}>{row.i === 1 ? "P(1)" : "P(" + row.i + ")"}</span>
                {row.arr.map((v, idx) => (
                  <div key={idx} style={card({ width: 44, height: 44, fontSize: 19, borderColor: idx < row.sorted && row.i <= s.i ? "var(--green)" : "var(--fg)", borderWidth: 2 })}>{v}</div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
      <p style={{ margin: "10px 0 0", padding: "8px 10px", borderRadius: 10, background: "var(--surface)", border: "1px solid var(--line)", fontWeight: 700, minHeight: 48 }} aria-live="polite">{s.txt}</p>
      <div className="row" style={{ gap: 6, marginTop: 8, flexWrap: "wrap" }}>
        <button style={btn} onClick={() => setK(0)}>⏮ Start</button>
        <button style={btn} onClick={() => setK(Math.max(0, k - 1))} disabled={k === 0}>◀ Forrige sprosse</button>
        <button style={btn} onClick={() => setK(Math.min(LADDER.length - 1, k + 1))} disabled={k === LADDER.length - 1}>Neste sprosse ▶</button>
      </div>
      <p className="small muted" style={{ margin: "8px 0 0" }}>Grunntilfellet er den nederste sprossen. Induksjonssteget gjør at vi kan komme til neste sprosse. Da kommer vi til alle sprossene.</p>
    </section>
  );
}
