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
  const erInverter = port === "NOT";
  const harSirkel = port === "NAND" || port === "NOR" || erInverter;
  const erAnd = port === "AND" || port === "NAND";
  const kropp = erInverter
    ? "M70 20 L70 90 L128 55 Z"
    : erAnd
      ? "M70 20 H105 A35 35 0 0 1 105 90 H70 Z"
      : "M70 20 Q105 55 70 90 Q115 90 145 55 Q115 20 70 20 Z";
  const spiss = erInverter ? 128 : erAnd ? 140 : 145;
  return (
    <Figure label={erInverter ? `Symbolet for inverteren. A = ${a}, og utgangen er ${ut}.` : `Symbolet for ${port}-porten. A = ${a}, B = ${b}, og utgangen er ${ut}.`} width={380} height={120}>
      <Ledning punkter={[[10, erInverter ? 55 : 35], [72, erInverter ? 55 : 35]]} verdi={a} />
      {!erInverter && <Ledning punkter={[[10, 75], [72, 75]]} verdi={b} />}
      <path d={kropp} fill={ut === 1 ? rolleStil(ROLLE_FOR.verdi).bg : PANEL} stroke={ledningFarge(ut === 1)} strokeWidth={2.5} />
      {harSirkel && <circle cx={spiss + 6} cy={55} r={5} fill={PANEL} stroke={ledningFarge(ut === 1)} strokeWidth={2.5} />}
      <Ledning punkter={[[harSirkel ? spiss + 11 : spiss, 55], [260, 55]]} verdi={ut} />
      <text x={6} y={erInverter ? 50 : 30} style={{ fill: MUTED }} fontSize={13}>A</text>
      {!erInverter && <text x={6} y={70} style={{ fill: MUTED }} fontSize={13}>B</text>}
      <text x={300} y={60} style={{ fill: INK }} fontSize={14} fontWeight={650}>Ut = {ut}</text>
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

// Tekst i figurene. Fargen settes som inline stil, slik at den vinner over den delte regelen for SVG-tekst.
function Tx({ x, y, fill = INK, size = 13, bold = false, anchor = "start", mono = false, children }: { x: number; y: number; fill?: string; size?: number; bold?: boolean; anchor?: "start" | "middle" | "end"; mono?: boolean; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={bold ? 650 : 400} fontFamily={mono ? "ui-monospace, monospace" : undefined} style={{ fill }}>
      {children}
    </text>
  );
}

// En celle med ett bit i en rad. Et bit som er 1 får radens rollefarge, og et bit som er 0 er nedtonet.
function BitCelle({ x, y, v, rolle }: { x: number; y: number; v: 0 | 1; rolle: keyof typeof ROLLE_FOR }) {
  const s = rolleStil(ROLLE_FOR[rolle]);
  const aktiv = v === 1;
  return (
    <g>
      <rect x={x} y={y} width={40} height={36} rx={6} fill={aktiv ? s.bg : PANEL} stroke={aktiv ? s.c : LINE} strokeWidth={1.4} />
      <Tx x={x + 20} y={y + 24} fill={aktiv ? s.tekst : MUTED} anchor="middle" bold mono size={16}>{v}</Tx>
    </g>
  );
}

// Subtraksjon som addisjon: A − B = A + (−B). Negativt tall i to's komplement: inverter B, og legg til 1.
export function FigurSubtraksjon() {
  const A = [0, 1, 1, 1] as const;
  const B = [0, 0, 1, 1] as const;
  const negB = [1, 1, 0, 1] as const;
  const sum = [0, 1, 0, 0] as const;
  const kol = (i: number) => 130 + i * 50;
  return (
    <Figure label="Subtraksjon 7 − 3 med 4 bit: 0111 + 1101 gir 1 0100. Bærtallet ut forkastes, og svaret er 0100, altså 4." width={640} height={258}>
      <Tx x={20} y={62} bold>A = 7</Tx>
      {A.map((v, i) => <BitCelle key={"a" + i} x={kol(i)} y={40} v={v} rolle="kilde" />)}
      <Tx x={340} y={62} fill={MUTED} size={12}>0111</Tx>

      <Tx x={20} y={112} bold>B = 3</Tx>
      {B.map((v, i) => <BitCelle key={"b" + i} x={kol(i)} y={90} v={v} rolle="kilde2" />)}
      <Tx x={340} y={112} fill={MUTED} size={12}>0011</Tx>

      <Tx x={20} y={162} bold>−B = −3</Tx>
      {negB.map((v, i) => <BitCelle key={"n" + i} x={kol(i)} y={140} v={v} rolle="valg" />)}
      <Tx x={340} y={162} fill={MUTED} size={12}>inverter 0011 til 1100, og legg til 1: 1101</Tx>

      <Tx x={20} y={214} bold>Sum</Tx>
      <BitCelle x={84} y={190} v={1} rolle="tilstand" />
      <Tx x={104} y={242} anchor="middle" fill={MUTED} size={11}>bærtall ut</Tx>
      {sum.map((v, i) => <BitCelle key={"s" + i} x={kol(i)} y={190} v={v} rolle="mål" />)}
      <Tx x={340} y={214} fill={MUTED} size={12}>7 + (−3) = 4. Bærtallet ut forkastes.</Tx>
    </Figure>
  );
}

// Bitvise operasjoner: hver kolonne regnes for seg, og det er ingen bærtall mellom kolonnene.
export function FigurBitvis() {
  const A = [1, 1, 0, 0] as const;
  const B = [1, 0, 1, 0] as const;
  const AND = [1, 0, 0, 0] as const;
  const OR = [1, 1, 1, 0] as const;
  const kol = (i: number) => 170 + i * 70;
  return (
    <Figure label="Bitvis AND og OR av 1100 og 1010. AND gir 1000, og OR gir 1110. Hver kolonne regnes for seg." width={640} height={262}>
      {[3, 2, 1, 0].map((b, i) => <Tx key={"h" + b} x={kol(i) + 20} y={26} anchor="middle" fill={MUTED} size={12}>bit {b}</Tx>)}

      <Tx x={20} y={68} bold>A</Tx>
      {A.map((v, i) => <BitCelle key={"a" + i} x={kol(i)} y={44} v={v} rolle="kilde" />)}
      <Tx x={20} y={118} bold>B</Tx>
      {B.map((v, i) => <BitCelle key={"b" + i} x={kol(i)} y={94} v={v} rolle="kilde2" />)}

      <Tx x={20} y={168} bold>A AND B</Tx>
      {AND.map((v, i) => <BitCelle key={"and" + i} x={kol(i)} y={144} v={v} rolle="valg" />)}
      <Tx x={20} y={218} bold>A OR B</Tx>
      {OR.map((v, i) => <BitCelle key={"or" + i} x={kol(i)} y={194} v={v} rolle="mål" />)}

      <Tx x={20} y={252} fill={MUTED} size={12}>AND gir 1 bare når begge bitene er 1. OR gir 1 når minst én er 1.</Tx>
    </Figure>
  );
}

// Porter med standard symboler. Innganger og utganger er koblet med ledninger.
function AndPort({ x, y }: { x: number; y: number }) {
  return <path d={`M ${x} ${y} H ${x + 25} A 20 20 0 0 1 ${x + 25} ${y + 40} H ${x} Z`} fill={PANEL} stroke={INK} strokeWidth={1.6} />;
}
function OrPort({ x, y }: { x: number; y: number }) {
  return <path d={`M ${x} ${y} Q ${x + 28} ${y} ${x + 46} ${y + 20} Q ${x + 28} ${y + 40} ${x} ${y + 40} Q ${x + 10} ${y + 20} ${x} ${y} Z`} fill={PANEL} stroke={INK} strokeWidth={1.6} />;
}
function InvPort({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M ${x} ${y - 9} L ${x + 22} ${y} L ${x} ${y + 9} Z`} fill={PANEL} stroke={INK} strokeWidth={1.6} />
      <circle cx={x + 26} cy={y} r={3.5} fill={PANEL} stroke={INK} strokeWidth={1.6} />
    </g>
  );
}

// Sum av produkter: sannhetstabellen gir uttrykket, og uttrykket gir kretsen. Uttrykket er O = A̅B + BC.
export function FigurSopKrets() {
  const rader: Array<[0 | 1, 0 | 1, 0 | 1, 0 | 1]> = [[0, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 1], [0, 1, 1, 1], [1, 0, 0, 0], [1, 0, 1, 0], [1, 1, 0, 0], [1, 1, 1, 1]];
  const mal = rolleStil(ROLLE_FOR.mål);
  const linje = (x1: number, y1: number, x2: number, y2: number) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={MUTED} strokeWidth={1.6} />;
  return (
    <Figure label="Sannhetstabell for O = A̅B + BC. O er 1 på radene 010, 011 og 111, og kretsen har en inverter, to AND-porter og en OR-port." width={660} height={310}>
      <Tx x={20} y={22} bold>A B C</Tx>
      <Tx x={150} y={22} bold>O</Tx>
      {rader.map((r, i) => {
        const y = 32 + i * 24;
        const ut = r[0] === 0 && r[1] === 1 || r[1] === 1 && r[2] === 1;
        const aktiv = (r[0] === 0 && r[1] === 1) || (r[1] === 1 && r[2] === 1);
        return (
          <g key={i}>
            <rect x={14} y={y} width={164} height={20} rx={4} fill={aktiv ? mal.bg : "transparent"} />
            <Tx x={24} y={y + 15} mono size={13} fill={aktiv ? mal.tekst : INK}>{r.slice(0, 3).join(" ")}</Tx>
            <Tx x={150} y={y + 15} mono bold size={13} fill={aktiv ? mal.tekst : MUTED}>{ut ? 1 : 0}</Tx>
          </g>
        );
      })}

      <Tx x={210} y={60} size={14} bold>O = A̅B + BC</Tx>
      <Tx x={210} y={84} size={12} fill={MUTED}>A̅B er 1 på radene 010 og 011.</Tx>
      <Tx x={210} y={100} size={12} fill={MUTED}>BC er 1 på radene 011 og 111.</Tx>
      <Tx x={210} y={124} size={12} fill={MUTED}>Hver rad i uttrykket er en AND-port.</Tx>
      <Tx x={210} y={140} size={12} fill={MUTED}>Leddene legges sammen med OR.</Tx>

      <Tx x={402} y={44} fill={MUTED} size={12}>A</Tx>
      <Tx x={402} y={120} fill={MUTED} size={12}>B</Tx>
      <Tx x={402} y={200} fill={MUTED} size={12}>C</Tx>
      {linje(420, 40, 436, 40)}
      <InvPort x={436} y={40} />
      <path d="M 465.5 40 H 474 V 60 H 486" fill="none" stroke={MUTED} strokeWidth={1.6} />
      <AndPort x={486} y={50} />
      {linje(420, 120, 474, 120)}
      {linje(474, 80, 474, 160)}
      <path d="M 474 80 H 486" fill="none" stroke={MUTED} strokeWidth={1.6} />
      <path d="M 474 160 H 486" fill="none" stroke={MUTED} strokeWidth={1.6} />
      <AndPort x={486} y={150} />
      <path d="M 420 200 H 470 V 180 H 486" fill="none" stroke={MUTED} strokeWidth={1.6} />
      <path d="M 531 70 H 556 V 90 H 580" fill="none" stroke={MUTED} strokeWidth={1.6} />
      <path d="M 531 170 H 556 V 110 H 580" fill="none" stroke={MUTED} strokeWidth={1.6} />
      <OrPort x={580} y={80} />
      <line x1={626} y1={100} x2={642} y2={100} stroke={MUTED} strokeWidth={1.6} />
      <Tx x={646} y={104} bold>O</Tx>
      <Tx x={20} y={292} size={12} fill={MUTED}>Kretsen er samme uttrykk som tabellen: én AND-port per ledd, og en OR-port til slutt.</Tx>
    </Figure>
  );
}

// Buss med fem bit. Verdien er summen av 2 i potens av bitnummeret for hver bit som er 1.
export function FigurBuss() {
  const bits: Array<0 | 1> = [1, 0, 1, 0, 0];
  const vekt = [16, 8, 4, 2, 1];
  const verdi = rolleStil(ROLLE_FOR.verdi);
  return (
    <Figure label="Bussen A[4-0] har verdien 10100. Bit 4 og bit 2 er 1, og 16 + 4 = 20." width={640} height={210}>
      {bits.map((b, i) => {
        const x = 110 + i * 100;
        const f = b === 1 ? verdi : { bg: PANEL, tekst: MUTED, c: LINE };
        return (
          <g key={i}>
            <Tx x={x + 30} y={30} fill={MUTED} anchor="middle" size={12}>{vekt[i]}</Tx>
            <rect x={x} y={40} width={60} height={44} rx={6} fill={f.bg} stroke={f.c} strokeWidth={1.5} />
            <Tx x={x + 30} y={68} fill={f.tekst} anchor="middle" bold mono size={18}>{b}</Tx>
            <Tx x={x + 30} y={102} fill={MUTED} anchor="middle" mono size={12}>A[{4 - i}]</Tx>
          </g>
        );
      })}
      <Tx x={20} y={68} bold>A[4-0]</Tx>
      <Tx x={20} y={150} bold size={15}>16 + 4 = 20</Tx>
      <Tx x={20} y={176} fill={MUTED} size={12}>Verdien av bussen er summen av 2 i potens av bitnummeret for hver bit som er 1.</Tx>
    </Figure>
  );
}

// K24 oppgave 2.1: adressen på 8 bit går til to brikker. Les[0] og Les[1] velger hvilken brikke som svarer,
// og hver brikke bruker sitt eget halvbyte av adressen. Tallene i brikkene kommer fra tabellen som sendes inn.
export function FigurSramValg({ bits, les, sram1, sram2 }: { bits: Bit[]; les: Bit[]; sram1: number[]; sram2: number[] }) {
  const hoy = parseInt(bits.slice(0, 4).join(""), 2);
  const lav = parseInt(bits.slice(4).join(""), 2);
  const en1 = les[0] === 1 && les[1] === 0;
  const en2 = les[1] === 1 && les[0] === 0;
  const konflikt = les[0] === 1 && les[1] === 1;
  const verdi = en1 ? sram1[lav] : en2 ? sram2[hoy] : null;
  const s1 = rolleStil(ROLLE_FOR.kilde);
  const s2 = rolleStil(ROLLE_FOR.kilde2);
  const sv = rolleStil(ROLLE_FOR.minne);
  const x = (i: number) => 40 + i * 48;
  const utfall = konflikt
    ? "Les = 11: begge brikker svarer, og bussen har en konflikt"
    : verdi !== null
      ? `Verdi på databussen: ${verdi}`
      : "Les = 00: ingen brikke svarer";
  return (
    <Figure label={`Adressen ${bits.join("")} med Les ${les[1]}${les[0]}. ${utfall}.`} width={640} height={300}>
      <text x={40} y={22} style={{ fill: INK }} fontSize={13} fontWeight={650}>Adresse (8 bit)</text>
      {bits.map((b, i) => {
        const bitNr = 7 - i;
        const lavBit = i >= 4;
        const stil = b === 1 ? (lavBit ? s1 : s2) : null;
        return (
          <g key={i}>
            <text x={x(i) + 19} y={50} textAnchor="middle" fontSize={11} style={{ fill: MUTED }}>{bitNr}</text>
            <rect x={x(i)} y={56} width={38} height={40} rx={6} fill={stil ? stil.bg : PANEL} stroke={stil ? stil.c : LINE} strokeWidth={1.4} />
            <text x={x(i) + 19} y={81} textAnchor="middle" fontSize={15} fontWeight={700} style={{ fill: stil ? stil.tekst : MUTED }}>{b}</text>
          </g>
        );
      })}
      <path d={`M${x(4)} 104 V110 H414 V104`} fill="none" stroke={s1.c} strokeWidth={2} />
      <path d={`M40 104 V110 H222 V104`} fill="none" stroke={s2.c} strokeWidth={2} />
      <text x={323} y={130} textAnchor="middle" fontSize={13} style={{ fill: INK }}>SRAM 1 bruker bit 3–0</text>
      <text x={323} y={148} textAnchor="middle" fontSize={13} fontWeight={700} style={{ fill: INK }}>adresse {lav}</text>
      <text x={131} y={130} textAnchor="middle" fontSize={13} style={{ fill: INK }}>SRAM 2 bruker bit 7–4</text>
      <text x={131} y={148} textAnchor="middle" fontSize={13} fontWeight={700} style={{ fill: INK }}>adresse {hoy}</text>
      {[0, 1].map(k => {
        const aktiv = les[k] === 1;
        const s = k === 0 ? s1 : s2;
        return (
          <g key={k}>
            <rect x={460} y={56 + k * 52} width={160} height={40} rx={6} fill={aktiv ? s.bg : PANEL} stroke={aktiv ? s.c : LINE} strokeWidth={1.4} />
            <text x={472} y={81 + k * 52} fontSize={13} style={{ fill: INK }}>{`Les[${k}] = ${les[k]}`}</text>
          </g>
        );
      })}
      {[
        { navn: "SRAM 1", en: en1, v: en1 ? sram1[lav] : null, s: s1, y: 166 },
        { navn: "SRAM 2", en: en2, v: en2 ? sram2[hoy] : null, s: s2, y: 236 },
      ].map(c => (
        <g key={c.navn}>
          <rect x={460} y={c.y} width={160} height={56} rx={8} fill={c.en ? c.s.bg : PANEL} stroke={c.en ? c.s.c : LINE} strokeWidth={c.en ? 2 : 1.2} />
          <text x={472} y={c.y + 22} fontSize={13} fontWeight={700} style={{ fill: INK }}>{c.navn}</text>
          <text x={472} y={c.y + 41} fontSize={12} style={{ fill: c.en ? INK : MUTED }}>{c.en ? `svarer med ${c.v}` : "svarer ikke"}</text>
        </g>
      ))}
      <rect x={40} y={262} width={580} height={30} rx={6} fill={sv.bg} stroke={sv.c} strokeWidth={1.4} />
      <text x={52} y={282} fontSize={14} fontWeight={650} style={{ fill: sv.tekst }}>{utfall}</text>
    </Figure>
  );
}

