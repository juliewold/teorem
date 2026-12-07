// @ts-nocheck
// Forelesning 6, tema 3: dynamisk programmering. Tre og DAG, top-down med og uten memoisering, og bottom-up.
// Pilkonvensjon som i tema 1 og 2: en pil fra A til B betyr at A trenger svaret til B.
// Tallene i merkene er rekkefølgen: kallrekkefølgen i treet, og beregningsrekkefølgen i bottom-up.
import * as React from "react";
import { VCOL6 } from "./lec6-farger";
import { ArrowDefs, mk } from "./lec6-figurer";
import { byggF, memoHendelser, FTre, TRIN } from "./lec6-intro";

const FG = "var(--fg)";
const MUTED = "var(--muted)";
const SURF = "var(--surface)";
const SVG_STIL = { display: "block", maxWidth: "100%", height: "auto", overflow: "visible" };
const TKEY = ["q", "p", "j", "i", "n"]; // pilspissfarge for f(0…4), samme som TRIN
const F = [1, 1, 2, 3, 5];              // f(0…4)

function Panel({ tittel, undertittel, children }) {
  return (
    <div style={{ flex: "1 1 300px", minWidth: 0, border: "1px solid var(--line)", borderRadius: 12, padding: "10px 12px", background: SURF }}>
      <div style={{ fontWeight: 900, fontSize: 17 }}>{tittel}</div>
      <div style={{ fontSize: 15, color: MUTED, fontWeight: 700, marginBottom: 6 }}>{undertittel}</div>
      {children}
    </div>
  );
}

// DAG for trappen med n = 4. Hver pil går fra det som trenger til det som trengs. f(1) er delt: både f(3) og f(2) trenger den.
const DAG_POS = { 4: [180, 40], 3: [100, 130], 2: [260, 130], 1: [100, 226], 0: [260, 226] };
const DAG_KANTER = [[4, 3], [4, 2], [3, 2], [3, 1], [2, 1], [2, 0]];
export function TrappDAG() {
  const R = 24;
  return (
    <svg viewBox="0 0 360 280" width={360} height={280} style={SVG_STIL} role="img" aria-label="DAG for trappen med n = 4. Pilene går fra f(4) til f(3) og f(2), og så videre. f(1) har to innpiler, fra f(3) og f(2).">
      <ArrowDefs />
      {DAG_KANTER.map(([a, b], k) => {
        const [x1, y1] = DAG_POS[a], [x2, y2] = DAG_POS[b];
        const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
        return <line key={k} x1={x1 + (dx / L) * (R + 3)} y1={y1 + (dy / L) * (R + 3)} x2={x2 - (dx / L) * (R + 9)} y2={y2 - (dy / L) * (R + 9)} style={{ stroke: TRIN[b], strokeWidth: 2.8 }} markerEnd={mk(TKEY[b])} />;
      })}
      {[4, 3, 2, 1, 0].map(k => {
        const [x, y] = DAG_POS[k];
        return (
          <g key={k}>
            <circle cx={x} cy={y} r={R} style={{ fill: SURF, stroke: TRIN[k], strokeWidth: 3 }} />
            <text x={x} y={y + 6} textAnchor="middle" style={{ fontSize: 16, fontWeight: 900, fill: TRIN[k] }}>{`f(${k})`}</text>
            {/* Verdien står der ingen piler går: under f(4), f(1) og f(0), til venstre for f(3) og til høyre for f(2). */}
            {k === 3 && <text x={x - R - 8} y={y + 6} textAnchor="end" style={{ fontSize: 15, fontWeight: 800, fill: VCOL6.f }}>{`= ${F[k]}`}</text>}
            {k === 2 && <text x={x + R + 8} y={y + 6} textAnchor="start" style={{ fontSize: 15, fontWeight: 800, fill: VCOL6.f }}>{`= ${F[k]}`}</text>}
            {(k === 4 || k === 1 || k === 0) && <text x={x} y={y + R + 17} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: VCOL6.f }}>{`= ${F[k]}`}</text>}
          </g>
        );
      })}
      <text x={DAG_POS[1][0] - R - 8} y={DAG_POS[1][1] + 6} textAnchor="end" style={{ fontSize: 14, fontWeight: 800, fill: MUTED }}>delt</text>
    </svg>
  );
}

// Tre uten lagring og DAG med lagring, side om side. Samme trappe, n = 4.
export function TreOgDag() {
  const nodes = byggF(4);
  const antall = nodes.length;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "stretch" }}>
      <Panel tittel="Tre: uten lagring" undertittel={`${antall} kall. Noen delinstanser kommer flere ganger`}>
        <FTre nodes={nodes} width={460} height={290} showOrder />
      </Panel>
      <Panel tittel="DAG: med lagring" undertittel="Hver delinstans er én node, og f(1) er delt">
        <TrappDAG />
      </Panel>
    </div>
  );
}

// Bottom-up for trappen: tallene over cellene er beregningsrekkefølgen. Pilene går fra cellen som beregnes til cellene den trenger.
function BottomUpRad() {
  const left = 36, pitch = 84, s = 52, top = 56, W = 440, H = 176;
  const xOf = (k) => left + k * pitch;
  const y0 = top + s + 4;
  const kanter = [];
  for (let k = 2; k <= 4; k++) { kanter.push([k, k - 1, 18]); kanter.push([k, k - 2, 48]); }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={SVG_STIL} role="img" aria-label="Bottom-up for trappen: fem celler f(0) til f(4), beregnet i rekkefølge 1 til 5. Pilene viser hvilke celler hver celle trenger.">
      <ArrowDefs />
      {kanter.map(([a, b, dep], k) => {
        const x1 = xOf(a) + s / 2, x2 = xOf(b) + s / 2;
        const xm = (x1 + x2) / 2;
        return <path key={"b" + k} d={`M${x1},${y0} Q${xm},${y0 + dep * 2} ${x2},${y0}`} style={{ fill: "none", stroke: TRIN[b], strokeWidth: 2.4 }} markerEnd={mk(TKEY[b])} />;
      })}
      {F.map((v, k) => (
        <g key={"c" + k}>
          <circle cx={xOf(k) + s / 2} cy={16} r={11} style={{ fill: FG, stroke: SURF, strokeWidth: 1.4 }} />
          <text x={xOf(k) + s / 2} y={21} textAnchor="middle" style={{ fontSize: 13, fontWeight: 800, fill: SURF }}>{k + 1}</text>
          <text x={xOf(k) + s / 2} y={46} textAnchor="middle" style={{ fontSize: 14, fontWeight: 800, fill: TRIN[k] }}>{`f(${k})`}</text>
          <rect x={xOf(k)} y={top} width={s} height={s} rx={8} style={{ fill: SURF, stroke: TRIN[k], strokeWidth: 2.6 }} />
          <text x={xOf(k) + s / 2} y={top + s / 2 + 8} textAnchor="middle" style={{ fontSize: 22, fontWeight: 900, fill: TRIN[k] }}>{v}</text>
        </g>
      ))}
    </svg>
  );
}

// Top-down uten og med memoisering, og bottom-up. Tallene viser i hvilken rekkefølge de beregnes.
export function TopDownBottomUpT3() {
  const nodes = byggF(4);
  const { ev, hit, skipped } = memoHendelser(nodes);
  const utregninger = ev.filter(e => e.type === "store").length;
  const oppslag = ev.filter(e => e.type === "hit").length;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "stretch" }}>
      <Panel tittel="Top-down, uten lagring" undertittel={`${nodes.length} kall. Tallene er kallrekkefølgen`}>
        <FTre nodes={nodes} width={460} height={290} showOrder />
      </Panel>
      <Panel tittel="Top-down, med memoisering" undertittel={`${utregninger} utregninger, ${oppslag} oppslag. Stiplet node slår opp`}>
        <FTre nodes={nodes} width={460} height={290} hitIds={hit} dimIds={skipped} showOrder={false} />
      </Panel>
      <Panel tittel="Bottom-up" undertittel="Tallene er beregningsrekkefølgen. Pilene viser hva cellen trenger">
        <div style={{ overflowX: "auto" }}>
          <BottomUpRad />
        </div>
      </Panel>
    </div>
  );
}
