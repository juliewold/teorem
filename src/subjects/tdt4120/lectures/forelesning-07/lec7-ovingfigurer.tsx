// Figurer til øving 7 (kortene i eksamen/lec7-kort.tsx). Fargene er de samme variablene som i resten av forelesning 7.
import type { CSSProperties } from "react";
import "../../bibliotek/gradighet/gradighet.css";

// Brønnbygging (oppgave 20): landsbyer på veien og brønnene som greedy setter ut, med r = 2.
// Landsbyene ligger på 1, 3, 4, 8, 9 og 12. Første brønn settes på 1 + 2 = 3, og dekker [1, 5].
// Neste uovervåkede landsby er 8, så brønnen settes på 10, og dekker [8, 12].
const X = (p: number) => 30 + p * 30;
export function OvWellFig() {
  const landsbyer = [1, 3, 4, 8, 9, 12];
  const brønner = [3, 10];
  const r = 2;
  return (
    <svg viewBox="0 0 440 132" width="100%" style={{ display: "block", maxWidth: 440, height: "auto" }} role="img" aria-label="Landsbyer og brønner langs veien, med r = 2">
      <text x="30" y="16" style={{ fontSize: 13, fontWeight: 600, fill: "var(--fg)" }}>Hver brønn dekker r = 2 på hver side</text>
      {brønner.map(w => (
        <rect key={"band" + w} x={X(w - r)} y="58" width={X(w + r) - X(w - r)} height="34" rx="8" style={{ fill: "color-mix(in srgb, var(--t7-ok) 16%, transparent)" }} />
      ))}
      <line x1={X(0)} y1="80" x2={X(13)} y2="80" style={{ stroke: "var(--fg)" }} strokeWidth="2" />
      {brønner.map(w => (
        <g key={"well" + w}>
          <polygon points={`${X(w)},46 ${X(w) - 8},60 ${X(w) + 8},60`} style={{ fill: "var(--t7-ok)" }} />
          <text x={X(w)} y="40" textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: "var(--t7-ok)" }}>brønn {w}</text>
        </g>
      ))}
      {landsbyer.map(p => (
        <g key={"v" + p}>
          <circle cx={X(p)} cy="80" r="6" style={{ fill: "var(--t7-C)" }} />
          <text x={X(p)} y="102" textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: "var(--fg)" }}>{p}</text>
        </g>
      ))}
      <text x="30" y="126" style={{ fontSize: 12, fill: "var(--muted)" }}>Blå: landsby. Grønn: brønn. Tall: avstand fra start.</text>
    </svg>
  );
}

// Myntveksling (oppgave 18): beløpet 95 med mynter 1, 15, 30, 45, 50, 60 og 100.
// Grådig tar først 60, så 30, og deretter fem 1-mynter: 7 mynter. Optimalt er 50 + 45: 2 mynter.
const COIN_STYLE = (farge: string): CSSProperties => ({
  display: "inline-flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, boxSizing: "border-box",
  borderRadius: 999, border: "2px solid " + farge, background: "color-mix(in srgb, " + farge + " 16%, var(--surface))",
  color: "color-mix(in srgb, " + farge + " 70%, var(--fg))", fontWeight: 600, fontVariantNumeric: "tabular-nums"
});
// Mynterne står på en rad, og resultatet står under, så den siste mynten ikke bryter linjen.
function MynteRad({ etikett, verdier, farge, forklaring }: { etikett: string; verdier: number[]; farge: string; forklaring: string }) {
  return (
    <div style={{ margin: "8px 0" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
        <b style={{ minWidth: 96, color: farge }}>{etikett}</b>
        {verdier.map((v, k) => <span key={k} style={COIN_STYLE(farge)}>{v}</span>)}
      </div>
      <div style={{ marginTop: 4, marginLeft: 102, fontWeight: 600, color: "var(--fg)" }}>{forklaring}</div>
    </div>
  );
}
export function OvCoinFig() {
  return (
    <div>
      <MynteRad etikett="Grådig" verdier={[60, 30, 1, 1, 1, 1, 1]} farge="var(--t7-bad)" forklaring="= 95, 7 mynter" />
      <MynteRad etikett="Optimalt" verdier={[50, 45]} farge="var(--t7-ok)" forklaring="= 95, 2 mynter" />
    </div>
  );
}
