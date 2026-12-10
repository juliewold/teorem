import type { ReactNode } from "react";
import { ledningFarge, ROLLE_FOR, rolleStil } from "../shared/farger";
import { halvadderer, portUt, type Bit, type Port } from "./logikk";

// Egne figurer for ekstraforelesning 1. Portsymbolene følger de vanlige symbolene for AND, OR, inverter og sirkel på utgangen,
// men er tegnet på nytt. Farger er Algdat-rollene: aktiv ledning har verdi-fargen, og inaktiv ledning er grå.

const INK = "var(--fg)";
const MUTED = "var(--muted)";
const LINE = "var(--line)";
const PANEL = "var(--surface)";

function Figure({ label, width, height, children }: { label: string; width: number; height: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="t4160-figur" style={{ width: "100%", maxWidth: width, height: "auto", display: "block" }}>
      <title>{label}</title>
      {children}
    </svg>
  );
}

// Verdien som en liten brikke på ledningen. Brikken har samme stil som bitene i resten av forelesningen.
function Verdi({ x, y, verdi }: { x: number; y: number; verdi: Bit }) {
  const aktiv = verdi === 1;
  const stil = aktiv ? rolleStil(ROLLE_FOR.verdi) : { bg: PANEL, tekst: MUTED, c: LINE };
  return (
    <g>
      <rect x={x - 11} y={y - 10} width={22} height={20} rx={5} fill={stil.bg} stroke={stil.c} strokeWidth={1.2} />
      <text x={x} y={y + 4.5} textAnchor="middle" fontSize={13} fontWeight={700} style={{ fill: stil.tekst }}>{verdi}</text>
    </g>
  );
}

// NAND-porten med midtlinjen på yC. Inngangene er på yC − 13 og yC + 13, og utgangen er på x + 62.
function Nand({ x, yC }: { x: number; yC: number }) {
  return (
    <g>
      <path d={`M${x} ${yC - 25} H${x + 27} A25 25 0 0 1 ${x + 27} ${yC + 25} H${x} Z`} fill={PANEL} stroke={INK} strokeWidth={1.8} />
      <circle cx={x + 57} cy={yC} r={5} fill={PANEL} stroke={INK} strokeWidth={1.8} />
    </g>
  );
}

// Ledning med verdi. Aktiv ledning er tykk og har verdi-fargen, og inaktiv ledning er tynn og grå.
function Ledning({ punkter, verdi }: { punkter: Array<[number, number]>; verdi: Bit }) {
  const d = punkter.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ");
  const aktiv = verdi === 1;
  return <path d={d} fill="none" stroke={ledningFarge(aktiv)} strokeWidth={aktiv ? 3 : 1.6} strokeOpacity={aktiv ? 1 : 0.55} strokeLinejoin="round" />;
}

function Forbindelse({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={3.2} fill={INK} />;
}

// Halvadderen fra D22 oppgave 4 og 5. Verdiene på alle ledninger følger med A og B.
export function FigurHalvadderer({ a, b }: { a: Bit; b: Bit }) {
  const h = halvadderer(a, b);
  return (
    <Figure label={`Halvadderer med fire NAND-porter og én inverter. A = ${a} og B = ${b} gir C = ${h.c} og D = ${h.d}.`} width={600} height={300}>
      {/* Innganger og forgreninger */}
      <Ledning punkter={[[60, 72], [270, 72]]} verdi={a} />
      <Ledning punkter={[[60, 248], [270, 248]]} verdi={b} />
      <Ledning punkter={[[110, 72], [110, 147], [150, 147]]} verdi={a} />
      <Ledning punkter={[[130, 248], [130, 173], [150, 173]]} verdi={b} />
      <Forbindelse x={110} y={72} />
      <Forbindelse x={130} y={248} />
      <text x={6} y={77} fontSize={14} fontWeight={700} style={{ fill: INK }}>A = {a}</text>
      <text x={6} y={253} fontSize={14} fontWeight={700} style={{ fill: INK }}>B = {b}</text>

      {/* Porter */}
      <Nand x={150} yC={160} />
      <Nand x={270} yC={85} />
      <Nand x={270} yC={235} />
      <Nand x={400} yC={160} />
      <text x={176} y={124} textAnchor="middle" fontSize={13} style={{ fill: INK }} fontWeight={650}>g1 = {h.g1}</text>
      <text x={296} y={50} textAnchor="middle" fontSize={13} style={{ fill: INK }} fontWeight={650}>g2 = {h.g2}</text>
      <text x={296} y={290} textAnchor="middle" fontSize={13} style={{ fill: INK }} fontWeight={650}>g3 = {h.g3}</text>

      {/* Utgangen fra g1 deles til g2, g3 og inverteren */}
      <Ledning punkter={[[212, 160], [240, 160]]} verdi={h.g1} />
      <Ledning punkter={[[240, 160], [240, 98], [270, 98]]} verdi={h.g1} />
      <Ledning punkter={[[240, 160], [240, 222], [270, 222]]} verdi={h.g1} />
      <Ledning punkter={[[240, 160], [270, 160]]} verdi={h.g1} />
      <Forbindelse x={240} y={160} />

      {/* g2 og g3 går til den siste NAND-porten, som gir C */}
      <Ledning punkter={[[332, 85], [370, 85], [370, 147], [400, 147]]} verdi={h.g2} />
      <Ledning punkter={[[332, 235], [380, 235], [380, 173], [400, 173]]} verdi={h.g3} />
      <Ledning punkter={[[462, 160], [500, 160]]} verdi={h.c} />

      {/* Inverteren: D er motsatt av g1 */}
      <path d="M270 145 L270 175 L300 160 Z" fill={PANEL} stroke={INK} strokeWidth={1.8} />
      <circle cx={305} cy={160} r={5} fill={PANEL} stroke={INK} strokeWidth={1.8} />
      <Ledning punkter={[[310, 160], [345, 160]]} verdi={h.d} />

      <text x={506} y={165} fontSize={14} fontWeight={700} style={{ fill: INK }}>C = {h.c}</text>
      <text x={316} y={186} fontSize={14} fontWeight={700} style={{ fill: INK }}>D = {h.d}</text>
    </Figure>
  );
}

// Symbolet for en port med to innganger. Ledningene og utgangen har verdi-fargen, så du ser hva som er aktivt.
export function FigurPort({ port, a, b }: { port: Port; a: Bit; b: Bit }) {
  const ut = portUt(port, a, b);
  const harSirkel = port === "NAND" || port === "NOR";
  const erAnd = port === "AND" || port === "NAND";
  const kropp = erAnd
    ? "M70 20 H105 A35 35 0 0 1 105 90 H70 Z"
    : "M70 20 Q105 55 70 90 Q115 90 145 55 Q115 20 70 20 Z";
  const spiss = erAnd ? 140 : 145;
  return (
    <Figure label={`Symbolet for ${port}-porten. A = ${a}, B = ${b}, og utgangen er ${ut}.`} width={300} height={120}>
      <Ledning punkter={[[10, 35], [72, 35]]} verdi={a} />
      <Ledning punkter={[[10, 75], [72, 75]]} verdi={b} />
      <path d={kropp} fill={ut === 1 ? rolleStil(ROLLE_FOR.verdi).bg : PANEL} stroke={ledningFarge(ut === 1)} strokeWidth={2.5} />
      {harSirkel && <circle cx={spiss + 6} cy={55} r={5} fill={PANEL} stroke={ledningFarge(ut === 1)} strokeWidth={2.5} />}
      <Ledning punkter={[[harSirkel ? spiss + 11 : spiss, 55], [260, 55]]} verdi={ut} />
      <text x={6} y={30} style={{ fill: MUTED }} fontSize={13}>A</text>
      <text x={6} y={70} style={{ fill: MUTED }} fontSize={13}>B</text>
      <text x={268} y={60} style={{ fill: INK }} fontSize={14} fontWeight={650}>Ut = {ut}</text>
    </Figure>
  );
}

// Multiplekser med to innganger (I0 og I1), velgesignalet S og utgangen Ut. Verdiene vises på ledningene.
export function FigurMux({ s, i0, i1 }: { s: Bit; i0: Bit; i1: Bit }) {
  const ut = s === 0 ? i0 : i1;
  return (
    <Figure label={`Multiplekser med I0 = ${i0}, I1 = ${i1} og S = ${s}. Utgangen er ${ut}.`} width={360} height={170}>
      <path d="M120 25 L220 55 L220 115 L120 145 Z" fill={PANEL} stroke={LINE} strokeWidth={2} />
      <Ledning punkter={[[10, 55], [120, 55]]} verdi={i0} />
      <Ledning punkter={[[10, 115], [120, 115]]} verdi={i1} />
      <Ledning punkter={[[170, 165], [170, 145]]} verdi={s} />
      <Ledning punkter={[[220, 85], [300, 85]]} verdi={ut} />
      <text x={14} y={48} style={{ fill: MUTED }} fontSize={13}>I0</text>
      <text x={14} y={108} style={{ fill: MUTED }} fontSize={13}>I1</text>
      <text x={176} y={162} style={{ fill: MUTED }} fontSize={13}>S</text>
      <text x={170} y={92} textAnchor="middle" style={{ fill: INK }} fontSize={13} fontWeight={650}>MUX</text>
      <Verdi x={70} y={55} verdi={i0} />
      <Verdi x={70} y={115} verdi={i1} />
      <Verdi x={330} y={85} verdi={ut} />
    </Figure>
  );
}

// Dekoder med to inngangsbit. Utgangen med nummer lik tallet på inngangen er 1, og den får verdi-fargen.
export function FigurDekoder({ inn }: { inn: Bit[] }) {
  const nummer = inn.reduce<number>((sum, bit) => sum * 2 + bit, 0);
  const utganger: Bit[] = [0, 1, 2, 3].map(i => (i === nummer ? 1 : 0));
  return (
    <Figure label={`Dekoder med inngang ${inn.join("")}. Utgang ${nummer} er 1.`} width={420} height={210}>
      <rect x={130} y={20} width={110} height={170} rx={10} fill={PANEL} stroke={LINE} strokeWidth={1.8} />
      <text x={185} y={108} textAnchor="middle" style={{ fill: INK }} fontSize={14} fontWeight={650}>Dekoder</text>
      <Ledning punkter={[[20, 70], [130, 70]]} verdi={inn[0]} />
      <Ledning punkter={[[20, 140], [130, 140]]} verdi={inn[1]} />
      <text x={8} y={64} style={{ fill: MUTED }} fontSize={13}>inn 1</text>
      <text x={8} y={134} style={{ fill: MUTED }} fontSize={13}>inn 0</text>
      <Verdi x={70} y={70} verdi={inn[0]} />
      <Verdi x={70} y={140} verdi={inn[1]} />
      {utganger.map((verdi, i) => {
        const y = 50 + i * 36;
        return (
          <g key={i}>
            <Ledning punkter={[[240, y], [320, y]]} verdi={verdi} />
            <Verdi x={345} y={y} verdi={verdi} />
            <text x={370} y={y + 5} style={{ fill: verdi === 1 ? INK : MUTED }} fontSize={13} fontWeight={verdi === 1 ? 700 : 400}>Ut {i}</text>
          </g>
        );
      })}
    </Figure>
  );
}
