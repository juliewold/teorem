import type { ReactNode } from "react";
import { ledningFarge, ROLLE_FOR, rolleStil, type Rolle } from "../shared/farger";
import { type Bit, type TrafikkTilstand, trafikkUtgang } from "./sekvens";

// Egne figurer for ekstraforelesning 2. Kretssymbolene følger de vanlige symbolene for NOR, AND, OR og inverter,
// og lås og vipper er tegnet som blokker med klokkeinngang. Farger er Algdat-rollene.
// Aktiv verdi har rollefargen, og inaktiv verdi er nedtonet.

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

function Tx({ x, y, children, fill = INK, size = 13, bold = false, anchor = "start" }: {
  x: number; y: number; children: ReactNode; fill?: string; size?: number; bold?: boolean; anchor?: "start" | "middle" | "end";
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={bold ? 700 : 400} style={{ fill }}>
      {children}
    </text>
  );
}

// Verdien som en brikke. Aktiv verdi har rollefargen for signalet, og inaktiv verdi er nedtonet.
function Brikke({ x, y, v, rolle = ROLLE_FOR.verdi }: { x: number; y: number; v: Bit; rolle?: Rolle }) {
  const stil = v === 1 ? rolleStil(rolle) : { bg: PANEL, tekst: MUTED, c: LINE };
  return (
    <g>
      <rect x={x - 12} y={y - 11} width={24} height={22} rx={6} fill={stil.bg} stroke={stil.c} strokeWidth={1.3} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={700} style={{ fill: stil.tekst }}>{v}</text>
    </g>
  );
}

function Ledning({ punkter, aktiv, rolle = ROLLE_FOR.verdi, stiplet = false }: { punkter: Array<[number, number]>; aktiv: boolean; rolle?: Rolle; stiplet?: boolean }) {
  const d = punkter.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ");
  return (
    <path d={d} fill="none" stroke={ledningFarge(aktiv, rolle)} strokeWidth={aktiv ? 3 : 1.6}
      strokeOpacity={aktiv ? 1 : 0.6} strokeDasharray={stiplet ? "5 4" : undefined} strokeLinejoin="round" />
  );
}

function Forbindelse({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={3.2} fill={INK} />;
}

// AND-porten: midtlinjen på yC, inngangene på yC ± 13, og utgangen på x + 52.
function AndPort({ x, yC }: { x: number; yC: number }) {
  return <path d={`M${x} ${yC - 25} H${x + 27} A25 25 0 0 1 ${x + 27} ${yC + 25} H${x} Z`} fill={PANEL} stroke={INK} strokeWidth={1.8} />;
}

// NOR-porten: OR-formen med en sirkel (boble) på utgangen. Utgangen er på x + 50.
function NorPort({ x, yC }: { x: number; yC: number }) {
  return (
    <g>
      <path d={`M${x} ${yC - 25} Q${x + 22} ${yC - 25} ${x + 40} ${yC} Q${x + 22} ${yC + 25} ${x} ${yC + 25} Q${x + 12} ${yC} ${x} ${yC - 25} Z`} fill={PANEL} stroke={INK} strokeWidth={1.8} />
      <circle cx={x + 45} cy={yC} r={5} fill={PANEL} stroke={INK} strokeWidth={1.8} />
    </g>
  );
}

// Digitalt signal som et trinndiagram. Verdiene tegnes på rad yH (1) eller yL (0), én verdi for hvert steg på dx.
function Signal({ verdier, x0, dx, yH, yL, rolle, aktiv = true, stiplet = false }: {
  verdier: Bit[]; x0: number; dx: number; yH: number; yL: number; rolle: Rolle; aktiv?: boolean; stiplet?: boolean;
}) {
  if (verdier.length === 0) return null;
  const y = (v: Bit) => (v === 1 ? yH : yL);
  let d = `M${x0} ${y(verdier[0])}`;
  for (let i = 1; i < verdier.length; i++) d += ` H${x0 + i * dx} V${y(verdier[i])}`;
  d += ` H${x0 + verdier.length * dx}`;
  return (
    <path d={d} fill="none" stroke={ledningFarge(aktiv, rolle)} strokeWidth={aktiv ? 2.6 : 1.8}
      strokeOpacity={aktiv ? 1 : 0.7} strokeDasharray={stiplet ? "5 4" : undefined} strokeLinejoin="round" />
  );
}

// ---------- Kombinatorisk og sekvensiell logikk ----------

// Samme innganger, ulik utgang: en AND-port har ingen minne, mens en lås husker forrige verdi.
export function FigurKombinatorisk() {
  return (
    <Figure label="En AND-port gir alltid samme utgang for samme innganger. En SR-lås med S = 0 og R = 0 gir Q = 1 eller Q = 0 avhengig av hva som var lagret." width={640} height={230}>
      <Tx x={20} y={26} bold>Kombinatorisk: utgangen følger inngangene nå</Tx>
      <Ledning punkter={[[52, 93], [120, 93]]} aktiv rolle={ROLLE_FOR.kilde} />
      <Ledning punkter={[[52, 119], [120, 119]]} aktiv={false} rolle={ROLLE_FOR.kilde2} />
      <Brikke x={40} y={93} v={1} rolle={ROLLE_FOR.kilde} />
      <Brikke x={40} y={119} v={0} rolle={ROLLE_FOR.kilde2} />
      <Tx x={20} y={72} size={11} fill={MUTED}>A</Tx>
      <Tx x={20} y={146} size={11} fill={MUTED}>B</Tx>
      <AndPort x={120} yC={106} />
      <Ledning punkter={[[172, 106], [220, 106]]} aktiv={false} rolle={ROLLE_FOR.mål} />
      <Brikke x={240} y={106} v={0} rolle={ROLLE_FOR.mål} />
      <Tx x={20} y={178} size={12} fill={MUTED}>Ut = A · B. Samme A og B gir alltid samme utgang.</Tx>
      <line x1={320} y1={20} x2={320} y2={206} stroke={LINE} strokeWidth={1} strokeDasharray="4 4" />
      <Tx x={340} y={26} bold>Lås: utgangen husker forrige verdi</Tx>
      <Tx x={340} y={64} size={12} fill={MUTED}>Samme innganger S = 0 og R = 0 begge ganger</Tx>
      <rect x={340} y={76} width={130} height={56} rx={8} fill={PANEL} stroke={LINE} strokeWidth={1.2} />
      <Tx x={352} y={98} size={12} fill={MUTED}>satt tidligere</Tx>
      <Tx x={352} y={118} bold>Q = 1</Tx>
      <rect x={490} y={76} width={130} height={56} rx={8} fill={PANEL} stroke={LINE} strokeWidth={1.2} />
      <Tx x={502} y={98} size={12} fill={MUTED}>nullstilt tidligere</Tx>
      <Tx x={502} y={118} bold>Q = 0</Tx>
      <Tx x={340} y={178} size={12} fill={MUTED}>Utgangen avhenger av historien. Det er minnet.</Tx>
    </Figure>
  );
}

// SR-lås av to NOR-porter. Diagonalene er den krysskoblede tilbakekoblingen.
export function FigurSrLas({ s, r, q, nq, udefinert }: { s: Bit; r: Bit; q: Bit; nq: Bit; udefinert: boolean }) {
  const x = 230;
  const yT = 96;
  const yB = 200;
  const ut = udefinert ? "Udefinert: S = R = 1 gir Q = 0 og Q̄ = 0" : q === 1 ? "Q = 1 og Q̄ = 0: låsen er satt" : "Q = 0 og Q̄ = 1: låsen er nullstilt";
  return (
    <Figure label={`SR-lås med S = ${s}, R = ${r}. Q = ${q}, Q̄ = ${nq}. ${udefinert ? "Verdien er udefinert." : ""}`} width={640} height={290}>
      <Tx x={20} y={24} bold>SR-lås av to NOR-porter</Tx>
      <Ledning punkter={[[120, yT - 13], [x, yT - 13]]} aktiv={r === 1} rolle={ROLLE_FOR.kilde2} />
      <Ledning punkter={[[120, yB - 13], [x, yB - 13]]} aktiv={s === 1} rolle={ROLLE_FOR.kilde} />
      <Brikke x={100} y={yT - 13} v={r} rolle={ROLLE_FOR.kilde2} />
      <Brikke x={100} y={yB - 13} v={s} rolle={ROLLE_FOR.kilde} />
      <Tx x={20} y={yT - 9} size={12} fill={MUTED}>R</Tx>
      <Tx x={20} y={yB - 9} size={12} fill={MUTED}>S</Tx>
      {/* Krysskoblingen: Q går til den nederste porten, og Q̄ går til den øverste */}
      <Ledning punkter={[[x + 50, yT], [x - 20, yB + 13], [x, yB + 13]]} aktiv={q === 1} rolle={ROLLE_FOR.mål} />
      <Ledning punkter={[[x + 50, yB], [x - 20, yT + 13], [x, yT + 13]]} aktiv={nq === 1} rolle={ROLLE_FOR.tilstand} />
      <NorPort x={x} yC={yT} />
      <NorPort x={x} yC={yB} />
      <Ledning punkter={[[x + 50, yT], [x + 110, yT]]} aktiv={q === 1} rolle={ROLLE_FOR.mål} />
      <Ledning punkter={[[x + 50, yB], [x + 110, yB]]} aktiv={nq === 1} rolle={ROLLE_FOR.tilstand} />
      <Tx x={x + 118} y={yT - 8} bold>Q</Tx>
      <Tx x={x + 118} y={yB - 8} bold>Q̄</Tx>
      <Brikke x={x + 170} y={yT} v={q} rolle={ROLLE_FOR.mål} />
      <Brikke x={x + 170} y={yB} v={nq} rolle={ROLLE_FOR.tilstand} />
      <Tx x={20} y={266} size={13} bold>{ut}</Tx>
      <Tx x={20} y={282} size={12} fill={MUTED}>S = 1 setter Q til 1. R = 1 nullstiller Q. S = R = 0 holder den lagrede verdien.</Tx>
    </Figure>
  );
}

// Klokkesignal med markerte flanker. Den aktive flanken er merket, og de stiplede linjene viser hvor flankene er.
export function FigurKlokke({ flanker, aktiv, periode }: { flanker: number; aktiv: number; periode: number }) {
  const x0 = 70;
  const dx = 46;
  const yH = 46;
  const yL = 96;
  const n = flanker * 2 + 1;
  const klokke: Bit[] = Array.from({ length: n }, (_, i) => (i % 2 === 1 ? 1 : 0));
  // Stigende flanke: der klokken går fra 0 til 1, altså på oddetallssteg. Synkende flanke: fra 1 til 0.
  const stigende = Array.from({ length: flanker }, (_, k) => x0 + (2 * k + 1) * dx);
  const synkende = Array.from({ length: flanker }, (_, k) => x0 + (2 * k + 2) * dx);
  return (
    <Figure label={`Klokke med ${flanker} stigende og ${flanker} synkende flanker. Den aktive stigende flanken er nummer ${aktiv + 1}.`} width={640} height={170}>
      <Tx x={20} y={24} bold>Klokke</Tx>
      {stigende.map((x, k) => (
        <line key={`s${k}`} x1={x} y1={30} x2={x} y2={150} stroke={k === aktiv ? ledningFarge(true, ROLLE_FOR.tilstand) : LINE} strokeWidth={k === aktiv ? 2 : 1} strokeDasharray="3 4" />
      ))}
      <Signal verdier={klokke} x0={x0} dx={dx} yH={yH} yL={yL} rolle={ROLLE_FOR.tilstand} />
      {stigende.map((x, k) => <Tx key={`st${k}`} x={x} y={28} size={12} anchor="middle" fill={k === aktiv ? INK : MUTED} bold={k === aktiv}>↑</Tx>)}
      {synkende.map((x, k) => <Tx key={`sy${k}`} x={x} y={116} size={12} anchor="middle" fill={MUTED}>↓</Tx>)}
      <Tx x={20} y={yH + 5} size={12} fill={MUTED}>1</Tx>
      <Tx x={20} y={yL + 5} size={12} fill={MUTED}>0</Tx>
      <Tx x={20} y={150} size={12} fill={MUTED}>↑ stigende flanke (0 til 1) · ↓ synkende flanke (1 til 0). Perioden er {periode} ns.</Tx>
    </Figure>
  );
}

// D-lås og D-vippe med samme D og samme klokke. Låsen følger D så lenge C er 1. Vippen endrer seg bare på den stigende flanken.
export function FigurLasVsVippe() {
  const N = 20;
  const dx = 24;
  const x0 = 130;
  const C: Bit[] = Array.from({ length: N }, (_, i) => (Math.floor(i / 2) % 2 === 0 ? 1 : 0));
  const D: Bit[] = [0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0];
  const lasQ: Bit[] = [];
  const vippeQ: Bit[] = [];
  let forrigeLas: Bit = 0;
  let forrigeVippe: Bit = 0;
  for (let i = 0; i < N; i++) {
    forrigeLas = C[i] === 1 ? D[i] : forrigeLas;
    lasQ.push(forrigeLas);
    const stigendeFlanke = i > 0 && C[i - 1] === 0 && C[i] === 1;
    if (stigendeFlanke) forrigeVippe = D[i];
    vippeQ.push(forrigeVippe);
  }
  return (
    <Figure label="D-lås og D-vippe med samme D og klokke. Låsen endrer Q når C er 1. Vippen endrer Q bare på den stigende flanken." width={640} height={250}>
      {C.map((c, i) => (i > 0 && C[i - 1] === 0 && c === 1 ? <line key={`fl${i}`} x1={x0 + i * dx} y1={16} x2={x0 + i * dx} y2={194} stroke={ledningFarge(true, ROLLE_FOR.tilstand)} strokeWidth={1.2} strokeDasharray="3 3" /> : null))}
      {C.map((c, i) => (i > 0 && C[i - 1] === 0 && c === 1 ? <Tx key={`pil${i}`} x={x0 + i * dx} y={12} size={12} anchor="middle" fill={MUTED}>↑</Tx> : null))}
      <Tx x={20} y={30} bold>Klokke C</Tx>
      <Signal verdier={C} x0={x0} dx={dx} yH={22} yL={44} rolle={ROLLE_FOR.tilstand} />
      <Tx x={20} y={80} bold>D</Tx>
      <Signal verdier={D} x0={x0} dx={dx} yH={72} yL={94} rolle={ROLLE_FOR.kilde} />
      <Tx x={20} y={130} bold>Q: lås</Tx>
      <Signal verdier={lasQ} x0={x0} dx={dx} yH={122} yL={144} rolle={ROLLE_FOR.mål} />
      <Tx x={20} y={180} bold>Q: vippe</Tx>
      <Signal verdier={vippeQ} x0={x0} dx={dx} yH={172} yL={194} rolle={ROLLE_FOR.mål} />
      <Tx x={20} y={228} size={12} fill={MUTED}>Låsen følger D når C er 1. Vippen tar D bare ved ↑ (stigende flanke).</Tx>
    </Figure>
  );
}

// D-lås på portnivå, slik foreleseren tegner den: en inverter og to AND-porter gir S = D · C og R = D̄ · C,
// og en krysskoblet SR-lås av to NOR-porter holder verdien. Når C er 1, er S eller R aktiv, og Q følger D.
export function FigurDLas({ d, c, q }: { d: Bit; c: Bit; q: Bit }) {
  const aapen = c === 1;
  const nd: Bit = d === 1 ? 0 : 1;
  const nq: Bit = q === 1 ? 0 : 1;
  const s: Bit = d === 1 && c === 1 ? 1 : 0;
  const r: Bit = nd === 1 && c === 1 ? 1 : 0;
  return (
    <Figure label={`D-lås på portnivå med D = ${d} og C = ${c}. ${aapen ? "Låsen er åpen, og Q følger D." : "Låsen er låst, og Q holder verdien."}`} width={640} height={262}>
      <Tx x={20} y={22} bold>{`D-lås på portnivå: ${aapen ? "åpen" : "låst"}`}</Tx>
      <Tx x={26} y={36} anchor="middle" size={12} fill={MUTED}>D</Tx>
      <Brikke x={26} y={50} v={d} rolle={ROLLE_FOR.kilde} />
      <Tx x={26} y={190} anchor="middle" size={12} fill={MUTED}>C</Tx>
      <Brikke x={26} y={203} v={c} rolle={ROLLE_FOR.tilstand} />

      {/* Inverter på D, gir D̄ */}
      <Ledning punkter={[[38, 50], [100, 50]]} aktiv={d === 1} rolle={ROLLE_FOR.kilde} />
      <path d="M100 40 L100 60 L118 50 Z" fill={PANEL} stroke={INK} strokeWidth={1.8} />
      <circle cx={122} cy={50} r={4} fill={PANEL} stroke={INK} strokeWidth={1.8} />
      <Ledning punkter={[[126, 50], [136, 50], [136, 77], [150, 77]]} aktiv={nd === 1} rolle={ROLLE_FOR.kilde2} />
      <Forbindelse x={60} y={50} />
      <Ledning punkter={[[60, 50], [60, 177], [150, 177]]} aktiv={d === 1} rolle={ROLLE_FOR.kilde} />

      {/* C går til begge AND-portene */}
      <Ledning punkter={[[38, 203], [70, 203], [150, 203]]} aktiv={c === 1} rolle={ROLLE_FOR.tilstand} />
      <Forbindelse x={70} y={203} />
      <Ledning punkter={[[70, 203], [70, 103], [150, 103]]} aktiv={c === 1} rolle={ROLLE_FOR.tilstand} />

      {/* AND-portene: øverst D̄ · C (gir R), nederst D · C (gir S) */}
      <AndPort x={150} yC={90} />
      <AndPort x={150} yC={190} />
      <Ledning punkter={[[202, 90], [226, 90], [226, 77], [250, 77]]} aktiv={r === 1} rolle={ROLLE_FOR.kilde2} />
      <Ledning punkter={[[202, 190], [226, 190], [226, 177], [250, 177]]} aktiv={s === 1} rolle={ROLLE_FOR.kilde} />
      <Tx x={230} y={70} size={11} fill={MUTED}>R</Tx>
      <Tx x={230} y={170} size={11} fill={MUTED}>S</Tx>

      {/* SR-låsen: to NOR-porter med krysskobling */}
      <NorPort x={250} yC={90} />
      <NorPort x={250} yC={190} />
      <Ledning punkter={[[300, 90], [230, 203], [250, 203]]} aktiv={q === 1} rolle={ROLLE_FOR.mål} />
      <Ledning punkter={[[300, 190], [230, 103], [250, 103]]} aktiv={nq === 1} rolle={ROLLE_FOR.tilstand} />
      <Ledning punkter={[[300, 90], [350, 90]]} aktiv={q === 1} rolle={ROLLE_FOR.mål} />
      <Ledning punkter={[[300, 190], [350, 190]]} aktiv={nq === 1} rolle={ROLLE_FOR.tilstand} />
      <Tx x={326} y={82} size={12} bold>Q</Tx>
      <Tx x={326} y={182} size={12} bold>Q̄</Tx>
      <Brikke x={372} y={90} v={q} rolle={ROLLE_FOR.mål} />
      <Brikke x={372} y={190} v={nq} rolle={ROLLE_FOR.tilstand} />

      <Tx x={20} y={238} size={12} fill={MUTED}>C = 1 gir S = D og R = D̄, så Q følger D. C = 0 gir S = R = 0,</Tx>
      <Tx x={20} y={254} size={12} fill={MUTED}>og SR-låsen holder verdien den hadde da C gikk til 0.</Tx>
    </Figure>
  );
}

// D-vippe som to låser i rekke. Med stigende flanke er master-låsen åpen når C er 0, og slave-låsen er åpen når C er 1.
// Med synkende flanke er det omvendt. Q endrer seg bare når klokken skifter, og det skjer på den flanken valget viser.
export function FigurDVippe({ flanke, C, D, Q }: { flanke: "stigende" | "synkende"; C: Bit[]; D: Bit[]; Q: Bit[] }) {
  const n = C.length;
  const dx = 40;
  const x0 = 110;
  const flankeTekst = flanke === "synkende" ? "synkende" : "stigende";
  const masterC = flanke === "synkende" ? 1 : 0;
  const slaveC = 1 - masterC;
  return (
    <Figure label={`D-vippe med ${flankeTekst} klokkeflanke. Q endrer seg bare på flanken.`} width={640} height={300}>
      <Tx x={20} y={24} bold>Master og slave</Tx>
      <rect x={70} y={40} width={110} height={56} rx={8} fill={PANEL} stroke={INK} strokeWidth={1.6} />
      <Tx x={125} y={64} anchor="middle" bold>Master</Tx>
      <Tx x={125} y={84} anchor="middle" size={12} fill={MUTED}>{`åpen når C = ${masterC}`}</Tx>
      <rect x={230} y={40} width={110} height={56} rx={8} fill={PANEL} stroke={INK} strokeWidth={1.6} />
      <Tx x={285} y={64} anchor="middle" bold>Slave</Tx>
      <Tx x={285} y={84} anchor="middle" size={12} fill={MUTED}>{`åpen når C = ${slaveC}`}</Tx>
      <Ledning punkter={[[180, 68], [230, 68]]} aktiv rolle={ROLLE_FOR.mål} />
      <Ledning punkter={[[20, 68], [70, 68]]} aktiv={D[D.length - 1] === 1} rolle={ROLLE_FOR.kilde} />
      <Tx x={20} y={60} size={12} fill={MUTED}>D</Tx>
      <Ledning punkter={[[125, 96], [125, 118], [285, 118], [285, 96]]} aktiv={false} stiplet />
      <Tx x={200} y={132} size={12} fill={MUTED}>{masterC === 0 ? "C̄ (invertert) til master, og C til slave" : "C til master, og C̄ (invertert) til slave"}</Tx>
      <Ledning punkter={[[340, 68], [400, 68]]} aktiv={Q[Q.length - 1] === 1} rolle={ROLLE_FOR.mål} />
      <Tx x={404} y={72} bold>Q</Tx>
      <Tx x={20} y={170} bold>Klokke C</Tx>
      <Signal verdier={C} x0={x0} dx={dx} yH={160} yL={178} rolle={ROLLE_FOR.tilstand} />
      <Tx x={20} y={214} bold>D</Tx>
      <Signal verdier={D} x0={x0} dx={dx} yH={204} yL={222} rolle={ROLLE_FOR.kilde} />
      <Tx x={20} y={258} bold>Q</Tx>
      <Signal verdier={Q} x0={x0} dx={dx} yH={248} yL={266} rolle={ROLLE_FOR.mål} />
      {Array.from({ length: n - 1 }, (_, i) => {
        const erFlanke = flanke === "synkende" ? C[i] === 1 && C[i + 1] === 0 : C[i] === 0 && C[i + 1] === 1;
        return erFlanke ? <line key={i} x1={x0 + (i + 1) * dx} y1={156} x2={x0 + (i + 1) * dx} y2={272} stroke={ledningFarge(true, ROLLE_FOR.tilstand)} strokeWidth={1.2} strokeDasharray="3 3" /> : null;
      })}
      <Tx x={20} y={292} size={12} fill={MUTED}>Stiplede linjer viser {flankeTekst} flanke. Q endrer seg bare der D ble lest.</Tx>
    </Figure>
  );
}

// Kritisk sti: signalet må rekke gjennom alle portene mellom to vipper før neste klokkeflanke.
export function FigurKritiskSti({ porter, tPort }: { porter: number; tPort: number }) {
  const synlige = Math.min(porter, 8);
  const x0 = 170;
  const bredde = 34;
  const gap = 10;
  const stil = rolleStil(ROLLE_FOR.tilstand);
  return (
    <Figure label={`Kritisk sti med ${porter} porter mellom to vipper. Hver port bruker ${tPort} ns, så minste klokkeperiode er ${porter * tPort} ns.`} width={640} height={160}>
      <Tx x={20} y={24} bold>Kritisk sti</Tx>
      <rect x={20} y={56} width={100} height={54} rx={8} fill={PANEL} stroke={INK} strokeWidth={1.6} />
      <Tx x={70} y={88} anchor="middle" bold>Vippe</Tx>
      {Array.from({ length: synlige }, (_, i) => (
        <rect key={i} x={x0 + i * (bredde + gap)} y={62} width={bredde} height={42} rx={5} fill={stil.bg} stroke={stil.c} strokeWidth={1.4} />
      ))}
      {porter > 8 && <Tx x={x0 + 8 * (bredde + gap)} y={90} size={12} fill={MUTED}>… {porter - 8} til</Tx>}
      <rect x={540} y={56} width={100} height={54} rx={8} fill={PANEL} stroke={INK} strokeWidth={1.6} />
      <Tx x={590} y={88} anchor="middle" bold>Vippe</Tx>
      <Ledning punkter={[[120, 83], [170, 83]]} aktiv rolle={ROLLE_FOR.tilstand} />
      <Ledning punkter={[[520, 83], [540, 83]]} aktiv rolle={ROLLE_FOR.tilstand} />
      <Tx x={20} y={144} size={13}>{`T ≥ tProp + ${porter} · ${tPort} ns + tSetup. Med tProp = 0 og tSetup = 0 blir T = ${porter * tPort} ns.`}</Tx>
    </Figure>
  );
}

// Register med fire bit. Write styrer om D-vippene skal ta opp data på klokkeflanken, eller beholde den gamle verdien.
export function FigurRegister({ data, lagret, skriv }: { data: Bit[]; lagret: Bit[]; skriv: boolean }) {
  const x0 = 120;
  const dx = 110;
  return (
    <Figure label={`Register med fire bit. Data er ${data.join("")}, lagret verdi er ${lagret.join("")}, og Write er ${skriv ? 1 : 0}.`} width={640} height={230}>
      <Tx x={20} y={24} bold>Register: fire D-vipper</Tx>
      <Tx x={20} y={60} size={12} fill={MUTED}>Data</Tx>
      <Tx x={20} y={180} size={12} fill={MUTED}>Lagret</Tx>
      {[0, 1, 2, 3].map(i => {
        const x = x0 + i * dx;
        return (
          <g key={i}>
            <Brikke x={x} y={56} v={data[i]} rolle={ROLLE_FOR.kilde} />
            <Ledning punkter={[[x, 67], [x, 88]]} aktiv={data[i] === 1} rolle={ROLLE_FOR.kilde} />
            <rect x={x - 26} y={88} width={52} height={34} rx={5} fill={PANEL} stroke={rolleStil(ROLLE_FOR.valg).c} strokeWidth={1.4} />
            <Tx x={x} y={109} anchor="middle" size={11}>mux</Tx>
            <Ledning punkter={[[x, 122], [x, 140]]} aktiv={skriv} rolle={ROLLE_FOR.mål} />
            <rect x={x - 26} y={140} width={52} height={34} rx={5} fill={PANEL} stroke={INK} strokeWidth={1.4} />
            <Tx x={x} y={161} anchor="middle" size={11}>D-vippe</Tx>
            <Ledning punkter={[[x, 174], [x, 186]]} aktiv={lagret[i] === 1} rolle={ROLLE_FOR.mål} />
            <Brikke x={x} y={200} v={lagret[i]} rolle={ROLLE_FOR.mål} />
          </g>
        );
      })}
      <Ledning punkter={[[20, 104], [x0 - 26, 104]]} aktiv={skriv} rolle={ROLLE_FOR.valg} stiplet={!skriv} />
      <Tx x={20} y={96} size={12} fill={MUTED}>Write</Tx>
      <Tx x={20} y={222} size={12} fill={MUTED}>Write = 0 velger den lagrede verdien i muxen.</Tx>
    </Figure>
  );
}

// Registerfil med fire registre og en multiplekser på hver leseport. Dekoderen velger hvilket register som skrives.
// Hver mux har ett inngangssignal per register, og leseadressen velger hvilket av dem som kommer ut som Les A eller Les B.
export function FigurRegisterfil({ filer, skrivNr, skriv, lesA, lesB }: {
  filer: Bit[][]; skrivNr: number; skriv: boolean; lesA: number; lesB: number;
}) {
  const yRad = (i: number) => 60 + i * 52;
  const xB = (i: number) => 370 + i * 10;
  const yB = (i: number) => 262 + i * 18;
  const muxAY = yRad(0) - 20;
  const muxAH = yRad(3) - yRad(0) + 40;
  const muxBY = yB(0) - 10;
  const muxBH = yB(3) - yB(0) + 20;
  return (
    <Figure label={`Registerfil med fire registre og en mux på hver leseport. Write er ${skriv ? 1 : 0} og skrives til register ${skrivNr}. Les A leser register ${lesA}, og les B leser register ${lesB}.`} width={640} height={404}>
      <Tx x={20} y={24} bold>Registerfil</Tx>
      <rect x={20} y={muxAY} width={130} height={muxAH} rx={8} fill={PANEL} stroke={rolleStil(ROLLE_FOR.valg).c} strokeWidth={1.4} />
      <Tx x={85} y={yRad(0) - 2} anchor="middle" size={12} bold>Dekoder</Tx>
      <Tx x={85} y={yRad(0) + 16} anchor="middle" size={11} fill={MUTED}>velger rad</Tx>
      <Tx x={85} y={yRad(3) + 6} anchor="middle" size={11} fill={MUTED}>{`Write = ${skriv ? 1 : 0}`}</Tx>
      <Ledning punkter={[[150, yRad(skrivNr)], [190, yRad(skrivNr)]]} aktiv={skriv} rolle={ROLLE_FOR.valg} stiplet={!skriv} />

      {filer.map((reg, i) => {
        const y = yRad(i);
        const valgtSkriv = skriv && i === skrivNr;
        return (
          <g key={i}>
            <rect x={190} y={y - 20} width={140} height={40} rx={7} fill={valgtSkriv ? rolleStil(ROLLE_FOR.mål).bg : PANEL} stroke={valgtSkriv ? rolleStil(ROLLE_FOR.mål).c : LINE} strokeWidth={valgtSkriv ? 2.2 : 1.2} />
            <Tx x={196} y={y + 5} size={12} bold fill={valgtSkriv ? rolleStil(ROLLE_FOR.mål).tekst : INK}>{`x${i}`}</Tx>
            {reg.map((b, j) => <Brikke key={j} x={232 + j * 26} y={y} v={b} rolle={ROLLE_FOR.mål} />)}
          </g>
        );
      })}

      {/* Hvert register går til begge multiplekserne: Les A rett over, Les B via en egen ledning ned til mux B */}
      {filer.map((_, i) => (
        <g key={`ut${i}`}>
          <Ledning punkter={[[330, yRad(i)], [420, yRad(i)]]} aktiv={false} />
          <Ledning punkter={[[xB(i), yRad(i)], [xB(i), yB(i)], [420, yB(i)]]} aktiv={false} />
          <Forbindelse x={xB(i)} y={yRad(i)} />
        </g>
      ))}

      {/* Mux for Les A */}
      <rect x={420} y={muxAY} width={36} height={muxAH} rx={8} fill={PANEL} stroke={rolleStil(ROLLE_FOR.valg).c} strokeWidth={1.4} />
      <Tx x={438} y={yRad(0) + 80} anchor="middle" size={11}>Mux</Tx>
      <Ledning punkter={[[438, 24], [438, muxAY]]} aktiv rolle={ROLLE_FOR.valg} />
      <Tx x={438} y={18} anchor="middle" size={11} fill={MUTED}>{`nr ${lesA}`}</Tx>
      <Ledning punkter={[[456, 138], [500, 138]]} aktiv rolle={ROLLE_FOR.mål} />
      <Tx x={540} y={110} anchor="middle" size={12} fill={MUTED}>Les A</Tx>
      <rect x={500} y={118} width={80} height={40} rx={6} fill={PANEL} stroke={rolleStil(ROLLE_FOR.mål).c} strokeWidth={1.4} />
      <Tx x={540} y={143} anchor="middle" size={12} bold>{filer[lesA].join("")}</Tx>

      {/* Mux for Les B */}
      <rect x={420} y={muxBY} width={36} height={muxBH} rx={8} fill={PANEL} stroke={rolleStil(ROLLE_FOR.valg).c} strokeWidth={1.4} />
      <Tx x={438} y={yB(1) + 6} anchor="middle" size={11}>Mux</Tx>
      <Ledning punkter={[[438, muxBY + muxBH + 18], [438, muxBY + muxBH]]} aktiv rolle={ROLLE_FOR.valg} />
      <Tx x={438} y={muxBY + muxBH + 32} anchor="middle" size={11} fill={MUTED}>{`nr ${lesB}`}</Tx>
      <Ledning punkter={[[456, 290], [500, 290]]} aktiv rolle={ROLLE_FOR.mål} />
      <Tx x={540} y={262} anchor="middle" size={12} fill={MUTED}>Les B</Tx>
      <rect x={500} y={270} width={80} height={40} rx={6} fill={PANEL} stroke={rolleStil(ROLLE_FOR.mål).c} strokeWidth={1.4} />
      <Tx x={540} y={295} anchor="middle" size={12} bold>{filer[lesB].join("")}</Tx>

      <Tx x={20} y={378} size={12} fill={MUTED}>Skrivingen skjer på klokkeflanken. Les A og Les B leser samtidig.</Tx>
      <Tx x={20} y={394} size={12} fill={MUTED}>Hver leseport er en mux. Nummeret velger hvilket register som leses, uten klokke.</Tx>
    </Figure>
  );
}

// Tilstandsdiagrammet for trafikklyset. Bytt = 1 gir neste tilstand. Bytt = 0 gir en løkke tilbake til samme tilstand.
export function FigurTrafikkTilstand({ t }: { t: TrafikkTilstand }) {
  const navn: Record<TrafikkTilstand, string> = { 0: "Grønt GV", 1: "Vent 1", 2: "Grønt GH", 3: "Vent 2" };
  const y = (i: number) => 52 + i * 62;
  return (
    <Figure label={`Tilstandsdiagram for trafikklyset. Aktiv tilstand er ${t}, som er ${navn[t]}.`} width={640} height={292}>
      <Tx x={20} y={24} bold>Tilstandsdiagram</Tx>
      {([0, 1, 2, 3] as TrafikkTilstand[]).map(i => {
        const aktiv = i === t;
        const u = trafikkUtgang(i);
        const stil = aktiv ? rolleStil(ROLLE_FOR.tilstand) : { bg: PANEL, tekst: INK, c: LINE };
        return (
          <g key={i}>
            <rect x={200} y={y(i) - 22} width={180} height={44} rx={22} fill={stil.bg} stroke={aktiv ? stil.c : LINE} strokeWidth={aktiv ? 2.4 : 1.2} />
            <Tx x={290} y={y(i) - 2} anchor="middle" bold fill={aktiv ? stil.tekst : INK}>{`${(i >> 1) & 1}${i & 1}  ${navn[i]}`}</Tx>
            <Tx x={290} y={y(i) + 14} anchor="middle" size={11} fill={aktiv ? stil.tekst : MUTED}>{`GV = ${u.gv}, GH = ${u.gh}`}</Tx>
          </g>
        );
      })}
      {[0, 1, 2].map(i => (
        <g key={`pil${i}`}>
          <Ledning punkter={[[290, y(i) + 22], [290, y(i + 1) - 22]]} aktiv={false} />
          <path d={`M290 ${y(i + 1) - 22} l-5 -8 h10 z`} fill={LINE} />
          <Tx x={302} y={(y(i) + y(i + 1)) / 2 + 4} size={12} fill={MUTED}>Bytt = 1</Tx>
        </g>
      ))}
      {([0, 1, 2, 3] as TrafikkTilstand[]).map(i => (
        <g key={`loop${i}`}>
          <path d={`M380 ${y(i) - 6} C 440 ${y(i) - 30}, 440 ${y(i) + 22}, 380 ${y(i) + 8}`} fill="none" stroke={LINE} strokeWidth={1.4} />
          <Tx x={448} y={y(i) + 4} size={12} fill={MUTED}>Bytt = 0</Tx>
        </g>
      ))}
      <path d={`M200 ${y(3)} C 100 ${y(3) + 10}, 100 ${y(0) - 10}, 200 ${y(0)}`} fill="none" stroke={LINE} strokeWidth={1.4} />
      <path d={`M200 ${y(0)} l 8 -4 l 0 8 z`} fill={LINE} />
      <Tx x={70} y={(y(0) + y(3)) / 2 + 4} size={12} fill={MUTED}>Bytt = 1</Tx>
      <Tx x={20} y={284} size={12} fill={MUTED}>Tilstanden er t1 t0 som binært tall. Den lagres i to D-vipper.</Tx>
    </Figure>
  );
}

// Tidsdiagram for trafikklyset: Bytt, tilstandsbitene og utgangene for hvert klokkesteg.
export function FigurTrafikkTid({ tilstander, bytt }: { tilstander: TrafikkTilstand[]; bytt: Bit[] }) {
  const n = tilstander.length;
  const dx = 56;
  const x0 = 120;
  const t1: Bit[] = tilstander.map(t => ((t >> 1) & 1) as Bit);
  const t0: Bit[] = tilstander.map(t => (t & 1) as Bit);
  const gv: Bit[] = tilstander.map(t => trafikkUtgang(t).gv as Bit);
  const gh: Bit[] = tilstander.map(t => trafikkUtgang(t).gh as Bit);
  const b: Bit[] = [0, ...bytt];
  const rader: Array<{ navn: string; data: Bit[]; rolle: Rolle; yH: number; yL: number }> = [
    { navn: "Bytt", data: b, rolle: ROLLE_FOR.kilde, yH: 28, yL: 44 },
    { navn: "t1", data: t1, rolle: ROLLE_FOR.tilstand, yH: 80, yL: 96 },
    { navn: "t0", data: t0, rolle: ROLLE_FOR.tilstand, yH: 130, yL: 146 },
    { navn: "GV", data: gv, rolle: ROLLE_FOR.mål, yH: 182, yL: 198 },
    { navn: "GH", data: gh, rolle: ROLLE_FOR.mål, yH: 226, yL: 242 },
  ];
  return (
    <Figure label={`Tidsdiagram for trafikklyset over ${n - 1} klokkeflanker. Bytt, t1, t0, GV og GH vises for hvert steg.`} width={640} height={265}>
      {rader.map(r => (
        <g key={r.navn}>
          <Tx x={20} y={r.yH + 6} bold>{r.navn}</Tx>
          <Signal verdier={r.data} x0={x0} dx={dx} yH={r.yH} yL={r.yL} rolle={r.rolle} />
        </g>
      ))}
      {Array.from({ length: n }, (_, i) => (
        <Tx key={i} x={x0 + i * dx + dx / 2} y={262} size={11} anchor="middle" fill={MUTED}>{i === 0 ? "start" : `k${i}`}</Tx>
      ))}
    </Figure>
  );
}

// Oppbygging av tilstandsmaskinen: tilstandsregister, neste-tilstand-logikk og utgangslogikk, slik som figur A.10.3 i læreboken.
export function FigurFsmStruktur() {
  return (
    <Figure label="Tilstandsmaskin i maskinvare: et tilstandsregister, logikk som beregner neste tilstand, og logikk som gir utgangene." width={640} height={210}>
      <Tx x={20} y={24} bold>Kombinatorisk logikk</Tx>
      <rect x={20} y={40} width={170} height={110} rx={10} fill={PANEL} stroke={INK} strokeWidth={1.6} />
      <Tx x={105} y={70} anchor="middle" bold>Neste tilstand</Tx>
      <Tx x={105} y={92} anchor="middle" size={11} fill={MUTED}>nt1 nt0 fra t1 t0 og Bytt</Tx>
      <rect x={250} y={40} width={140} height={110} rx={10} fill={PANEL} stroke={INK} strokeWidth={1.6} />
      <Tx x={320} y={70} anchor="middle" bold>Tilstandsregister</Tx>
      <Tx x={320} y={92} anchor="middle" size={12} fill={MUTED}>to D-vipper</Tx>
      <Tx x={320} y={132} anchor="middle" size={12} fill={MUTED}>klokke C</Tx>
      <rect x={450} y={40} width={170} height={110} rx={10} fill={PANEL} stroke={INK} strokeWidth={1.6} />
      <Tx x={535} y={70} anchor="middle" bold>Utgangslogikk</Tx>
      <Tx x={535} y={92} anchor="middle" size={12} fill={MUTED}>GV og GH fra t1 t0</Tx>
      <Ledning punkter={[[0, 95], [20, 95]]} aktiv rolle={ROLLE_FOR.kilde} />
      <Tx x={2} y={86} size={11} fill={MUTED}>Bytt</Tx>
      <Ledning punkter={[[190, 80], [250, 80]]} aktiv rolle={ROLLE_FOR.mål} />
      <Tx x={196} y={72} size={11} fill={MUTED}>nt</Tx>
      <Ledning punkter={[[390, 80], [450, 80]]} aktiv rolle={ROLLE_FOR.tilstand} />
      <Tx x={396} y={72} size={11} fill={MUTED}>t</Tx>
      <Ledning punkter={[[390, 118], [420, 118], [420, 176], [105, 176], [105, 150]]} aktiv rolle={ROLLE_FOR.tilstand} />
      <Tx x={20} y={202} size={12} fill={MUTED}>Tilbakekobling: den lagrede tilstanden går inn i neste-tilstand-logikken.</Tx>
    </Figure>
  );
}

// Kretsen fra D22 oppgave 2, tegnet av oss etter figuren i oppgaven. To D-vipper, en AND-port, en inverter og en OR-port.
// Verdiene er de som står i kretsen etter den siste klokkeflanken som er vist.
export function FigurEksamenKrets({ input, q1, q2, ut }: { input: Bit; q1: Bit; q2: Bit; ut: Bit }) {
  return (
    <Figure label={`Kretsen med to positivt flankestyrte vipper. Input er ${input}, Q1 = ${q1}, Q2 = ${q2} og out = ${ut}.`} width={640} height={250}>
      <Tx x={20} y={24} bold>Krets: to vipper og én utgang</Tx>
      <Tx x={14} y={94} size={11} fill={MUTED}>input</Tx>
      <Ledning punkter={[[52, 110], [110, 110]]} aktiv={input === 1} rolle={ROLLE_FOR.kilde} />
      <Brikke x={40} y={110} v={input} rolle={ROLLE_FOR.kilde} />
      <AndPort x={110} yC={110} />
      {/* Tilbakekobling: out går opp, over, og inn i den nederste inngangen på AND-porten */}
      <Ledning punkter={[[500, 118], [500, 62], [96, 62], [96, 124], [110, 124]]} aktiv={ut === 1} rolle={ROLLE_FOR.mål} />
      <Ledning punkter={[[162, 110], [200, 110]]} aktiv={(input & ut) === 1} rolle={ROLLE_FOR.kilde} />
      <rect x={200} y={84} width={62} height={52} rx={6} fill={PANEL} stroke={INK} strokeWidth={1.6} />
      <Tx x={231} y={106} anchor="middle" size={12} bold>D1</Tx>
      <Tx x={231} y={124} anchor="middle" size={11} fill={MUTED}>{`Q1 = ${q1}`}</Tx>
      {/* Q1 går til inverteren, som gir D2 og den ene inngangen til OR-porten */}
      <Ledning punkter={[[262, 110], [300, 110]]} aktiv={q1 === 1} rolle={ROLLE_FOR.tilstand} />
      <path d="M300 98 L318 110 L300 122 Z" fill={PANEL} stroke={INK} strokeWidth={1.6} />
      <circle cx={322} cy={110} r={3.6} fill={PANEL} stroke={INK} strokeWidth={1.4} />
      <Ledning punkter={[[326, 110], [336, 110], [336, 140], [350, 140]]} aktiv={q1 === 0} rolle={ROLLE_FOR.tilstand} />
      <Ledning punkter={[[336, 110], [380, 110], [380, 104], [430, 104]]} aktiv={q1 === 0} rolle={ROLLE_FOR.tilstand} />
      <Forbindelse x={336} y={110} />
      {/* D2 */}
      <rect x={350} y={130} width={62} height={52} rx={6} fill={PANEL} stroke={INK} strokeWidth={1.6} />
      <Tx x={381} y={152} anchor="middle" size={12} bold>D2</Tx>
      <Tx x={381} y={170} anchor="middle" size={11} fill={MUTED}>{`Q2 = ${q2}`}</Tx>
      {/* Q2 går til den nederste inngangen på OR-porten */}
      <Ledning punkter={[[412, 156], [422, 156], [422, 134], [430, 134]]} aktiv={q2 === 1} rolle={ROLLE_FOR.tilstand} />
      {/* OR-porten og utgangen */}
      <rect x={430} y={92} width={36} height={52} rx={4} fill={PANEL} stroke={INK} strokeWidth={1.6} />
      <Tx x={448} y={122} anchor="middle" size={11} bold>OR</Tx>
      <Ledning punkter={[[466, 118], [500, 118]]} aktiv={ut === 1} rolle={ROLLE_FOR.mål} />
      <Brikke x={516} y={118} v={ut} rolle={ROLLE_FOR.mål} />
      <Tx x={538} y={122} size={13} bold>out</Tx>
      <Tx x={20} y={236} size={12} fill={MUTED}>D1 = input · out, D2 = NOT Q1, og out = NOT Q1 + Q2. Begge vippene er positivt flankestyrte.</Tx>
    </Figure>
  );
}

// Tidstabellen for kretsen: input og utgang for klokkeflankene A–H. Den viser hvordan out følger tilstanden etter hver flanke.
export function FigurEksamenTid({ input, ut, aktiv }: { input: Bit[]; ut: Bit[]; aktiv: number }) {
  const bokstaver = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const dx = 66;
  const x0 = 120;
  return (
    <Figure label={`Tidsskjema for flankene A til H. Input er ${input.join("")}, og out er ${ut.join("")}.`} width={640} height={130}>
      <Tx x={20} y={44} bold>Flanke</Tx>
      <Tx x={20} y={72} bold>input</Tx>
      <Tx x={20} y={100} bold>out</Tx>
      {bokstaver.map((b, i) => {
        const x = x0 + i * dx + dx / 2;
        const stil = rolleStil(ROLLE_FOR.valg);
        return (
          <g key={b}>
            <rect x={x0 + i * dx + 6} y={26} width={dx - 12} height={26} rx={6} fill={i === aktiv ? stil.bg : PANEL} stroke={i === aktiv ? stil.c : LINE} strokeWidth={i === aktiv ? 2 : 1} />
            <Tx x={x} y={44} anchor="middle" bold>{b}</Tx>
            <Brikke x={x} y={72} v={input[i]} rolle={ROLLE_FOR.kilde} />
            <Brikke x={x} y={100} v={ut[i]} rolle={ROLLE_FOR.mål} />
          </g>
        );
      })}
      <Tx x={20} y={124} size={12} fill={MUTED}>out vises etter hver klokkeflanke, og følger tilstanden etter den flanken.</Tx>
    </Figure>
  );
}
