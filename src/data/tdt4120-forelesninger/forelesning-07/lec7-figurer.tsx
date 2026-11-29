// @ts-nocheck
// Statiske figurer for forelesning 7. Begreper uten prosess, så de er ikke simuleringer (standarden, punkt 6).
// Tallene følger lærebokens og lysarkenes eksempler, eller er valgt av meg for å vise én idé (mynter, tidslinjer).
import * as React from "react";
import { CL } from "../shared/felles-algoritmefigurer";

const frame = { border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: "10px 12px", margin: "10px 0" };
const rowLbl = { fontSize: 14, fontWeight: 800, marginBottom: 4 };

// Mynter 1, 3 og 4. Beløpet er 6. Grådig tar 4 først, og får 3 mynter. Optimalt er 3 og 3, med 2 mynter.
export function CoinFig() {
  const coin = (v, col) => (
    <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 46, height: 46, borderRadius: "50%", border: "3px solid " + col, color: col, fontWeight: 900, fontSize: 18, background: "var(--surface)", fontVariantNumeric: "tabular-nums" }}>{v}</span>
  );
  const row = (label, vals, col, note) => (
    <div style={{ marginBottom: 12 }}>
      <div style={{ ...rowLbl, color: col }}>{label}</div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        {vals.map((v, i) => <span key={i}>{coin(v, col)}</span>)}
        <span style={{ marginLeft: 8, fontSize: 15, fontWeight: 800 }}>{note}</span>
      </div>
    </div>
  );
  return (
    <div style={frame} role="img" aria-label="Mynter 1, 3 og 4 for beløpet 6">
      {row("Grådig: største mynt først", [4, 1, 1], "#2563eb", "= 6, med 3 mynter")}
      {row("Best: 3 og 3", [3, 3], "#16a34a", "= 6, med 2 mynter")}
    </div>
  );
}

// Tidslinjer med rader og barer. Hver bar har start, slutt, etikett og type: ok (valgt), ny (byttet inn), av (ikke valgt).
function TimeRows({ rows, max }) {
  const pct = t => (t / max) * 100;
  const barStyle = kind => {
    if (kind === "ny") return { background: CL.cur, border: "2px solid " + CL.cur, color: "#1c1917" };
    if (kind === "ok") return { background: CL.ok, border: "2px solid " + CL.ok, color: "#052e16" };
    if (kind === "bort") return { background: "transparent", border: "2px dashed #94a3b8", color: "var(--muted)" };
    return { background: "var(--surface)", border: "2px solid #94a3b8", color: "var(--fg)" };
  };
  return (
    <div>
      {rows.map((r, ri) => (
        <div key={ri} style={{ marginBottom: 12 }}>
          <div style={rowLbl}>{r.label}</div>
          <div style={{ position: "relative", height: 28 * Math.max(1, r.bars.length) + 4 }}>
            {r.bars.map((b, bi) => (
              <div key={bi} style={{ position: "absolute", top: bi * 28 + 2, left: pct(b.s) + "%", width: pct(b.f - b.s) + "%", height: 22, boxSizing: "border-box", borderRadius: 6, display: "flex", alignItems: "center", overflow: "hidden", whiteSpace: "nowrap", ...barStyle(b.kind) }}>
                <span style={{ fontSize: 12, lineHeight: 1, fontWeight: 800, paddingLeft: 5 }}>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div style={{ position: "relative", height: 18, marginLeft: 0, marginRight: 0 }}>
        {Array.from({ length: max / 2 + 1 }, (_, k) => k * 2).map(t => (
          <div key={t} style={{ position: "absolute", left: pct(t) + "%", transform: "translateX(-50%)", fontSize: 11, color: "var(--muted)", fontWeight: 700 }}>{t}</div>
        ))}
      </div>
    </div>
  );
}

// Bytteargumentet for aktivitetsutvelgelse. Optimal løsning med a2 (slutt kl. 5), og så byttes a2 med a1 (slutt kl. 4).
// Begge har fire aktiviteter, og ingen overlapper. Dermed kan vi alltid velge den som slutter først.
export function ExchangeFig() {
  return (
    <div style={frame} role="img" aria-label="Bytte a2 mot a1 i en optimal løsning">
      <TimeRows max={16} rows={[
        { label: "Optimal løsning med a2 (4 aktiviteter)", bars: [
          { s: 3, f: 5, label: "a2", kind: "ny" },
          { s: 5, f: 7, label: "a4", kind: "ok" },
          { s: 8, f: 11, label: "a8", kind: "ok" },
          { s: 12, f: 16, label: "a11", kind: "ok" }
        ] },
        { label: "Etter bytte: a1 i stedet for a2 (fortsatt 4)", bars: [
          { s: 1, f: 4, label: "a1", kind: "ny" },
          { s: 5, f: 7, label: "a4", kind: "ok" },
          { s: 8, f: 11, label: "a8", kind: "ok" },
          { s: 12, f: 16, label: "a11", kind: "ok" }
        ] }
      ]} />
    </div>
  );
}

// Kortest først gir én aktivitet her. Den som slutter tidligst, gir to.
export function ActCounterFig() {
  return (
    <div style={frame} role="img" aria-label="Kortest først gir én aktivitet, optimalt gir to">
      <TimeRows max={12} rows={[
        { label: "«Kortest først»: M (lengde 4) blokkerer både L og R", bars: [
          { s: 0, f: 5, label: "L", kind: "av" },
          { s: 4, f: 8, label: "M", kind: "ok" },
          { s: 7, f: 12, label: "R", kind: "av" }
        ] },
        { label: "Optimalt: L og R, som ikke overlapper", bars: [
          { s: 0, f: 5, label: "L", kind: "ok" },
          { s: 7, f: 12, label: "R", kind: "ok" }
        ] }
      ]} />
    </div>
  );
}

// Byttet i Huffman-korrekthet. Kostnaden for et tre er summen av frekvens · dybde. Den vanlige F (35) bør stå grunt.
// Figuren viser to små trær med samme tegn: F øverst og A nederst, eller byttet om.
function Nivaa({ tegn, dybde, col }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, marginRight: 10 }}>
      <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: "50%", border: "3px solid " + col, color: col, fontWeight: 900, fontSize: 16 }}>{tegn}</span>
      <span style={{ fontSize: 13, color: "var(--muted)", fontWeight: 800 }}>dybde {dybde}</span>
    </span>
  );
}
export function HuffBytteFig() {
  return (
    <div style={frame} role="img" aria-label="Den vanlige bokstaven skal stå grunt, og den sjeldne dypt">
      <div style={{ ...rowLbl, marginBottom: 6 }}>Samme tegn, to plasseringer. Kostnad = frekvens · dybde, summert.</div>
      <div style={{ marginBottom: 10 }}>
        <div style={{ ...rowLbl, color: "#16a34a" }}>Riktig: F (35) grunt, A (5) dypt</div>
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
          <Nivaa tegn="F" dybde={1} col="#16a34a" /><Nivaa tegn="A" dybde={4} col="#16a34a" />
          <span style={{ fontWeight: 900, fontSize: 16 }}>35 · 1 + 5 · 4 = 55</span>
        </div>
      </div>
      <div>
        <div style={{ ...rowLbl, color: "#dc2626" }}>Byttet: A (5) grunt, F (35) dypt</div>
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
          <Nivaa tegn="A" dybde={1} col="#dc2626" /><Nivaa tegn="F" dybde={4} col="#dc2626" />
          <span style={{ fontWeight: 900, fontSize: 16 }}>5 · 1 + 35 · 4 = 145</span>
        </div>
      </div>
    </div>
  );
}
