import type { ReactNode } from "react";
import type { Bit, Port } from "./logikk";

// Egne figurer for ekstraforelesning 1. Portsymbolene følger de vanlige symbolene for AND, OR, inverter og sirkel på utgangen,
// men er tegnet på nytt og kopierer ikke lysarkene. Farger kommer fra CSS-variablene i forelesningsmodulen, så figurene følger lys og mørk modus.

const INK = "var(--fg)";
const MUTED = "var(--muted)";
const LINE = "var(--line)";
const PANEL = "var(--surface)";
const ACCENT = "var(--accent)";
const ACCENT_SOFT = "var(--accent-soft)";

function Figure({ label, width, height, children }: { label: string; width: number; height: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="t4160-figur" style={{ width: "100%", maxWidth: width, height: "auto", display: "block" }}>
      <title>{label}</title>
      {children}
    </svg>
  );
}

// Symbolet for en port med to innganger. Utgangen og kroppen får aksentfarge når utgangen er 1.
export function FigurPort({ port, ut }: { port: Port; ut: Bit }) {
  const harSirkel = port === "NAND" || port === "NOR";
  const erAnd = port === "AND" || port === "NAND";
  const kropp = erAnd
    ? "M70 20 H105 A35 35 0 0 1 105 90 H70 Z"
    : "M70 20 Q105 55 70 90 Q115 90 145 55 Q115 20 70 20 Z";
  const spiss = erAnd ? 140 : 145;
  const utLinje = ut === 1 ? ACCENT : LINE;
  const utFyll = ut === 1 ? ACCENT_SOFT : PANEL;
  return (
    <Figure label={`Symbolet for ${port}-porten. Utgangen er ${ut}.`} width={300} height={120}>
      <line x1={10} y1={35} x2={72} y2={35} stroke={LINE} strokeWidth={3} />
      <line x1={10} y1={75} x2={72} y2={75} stroke={LINE} strokeWidth={3} />
      <path d={kropp} fill={utFyll} stroke={utLinje} strokeWidth={2.5} />
      {harSirkel && <circle cx={spiss + 6} cy={55} r={5} fill={PANEL} stroke={utLinje} strokeWidth={2.5} />}
      <line x1={harSirkel ? spiss + 11 : spiss} y1={55} x2={260} y2={55} stroke={utLinje} strokeWidth={3} />
      <text x={6} y={30} fill={MUTED} fontSize={13}>A</text>
      <text x={6} y={70} fill={MUTED} fontSize={13}>B</text>
      <text x={268} y={60} fill={INK} fontSize={14} fontWeight={650}>Ut = {ut}</text>
    </Figure>
  );
}

// Multiplekser med to innganger (I0 og I1), en velgeinngang S og én utgang. Lysarkene bruker samme form.
export function FigurMux() {
  return (
    <Figure label="Multiplekser med to innganger, I0 og I1, velgeinngangen S og utgangen Ut" width={360} height={170}>
      <path d="M120 25 L220 55 L220 115 L120 145 Z" fill={PANEL} stroke={LINE} strokeWidth={2} />
      <line x1={10} y1={55} x2={120} y2={55} stroke={LINE} strokeWidth={3} />
      <line x1={10} y1={115} x2={120} y2={115} stroke={LINE} strokeWidth={3} />
      <line x1={170} y1={131} x2={170} y2={165} stroke={LINE} strokeWidth={3} />
      <line x1={220} y1={85} x2={350} y2={85} stroke={LINE} strokeWidth={3} />
      <text x={14} y={48} fill={MUTED} fontSize={13}>I0</text>
      <text x={14} y={108} fill={MUTED} fontSize={13}>I1</text>
      <text x={176} y={162} fill={MUTED} fontSize={13}>S</text>
      <text x={330} y={78} fill={INK} fontSize={13}>Ut</text>
      <text x={170} y={92} textAnchor="middle" fill={INK} fontSize={13} fontWeight={650}>MUX</text>
    </Figure>
  );
}
