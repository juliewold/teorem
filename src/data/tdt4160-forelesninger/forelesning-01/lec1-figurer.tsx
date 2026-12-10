import type { ReactNode } from "react";
import { ledningFarge, ROLLE_FOR, rolleStil, type Rolle } from "../shared/farger";

// Egne figurer for forelesning 1. De viser de samme ideene som lysarkene, men er tegnet på nytt og kopierer ikke lysarkene.
// Farger er Algdat-rollene fra F3 og F4. Tekst på pastellbakgrunn bruker tekstfargen for rollen, så figurene er lesbare i mørk modus.

const INK = "var(--fg)";
const MUTED = "var(--muted)";
const LINE = "var(--line)";
const PANEL = "var(--surface)";

type Farge = { bg: string; tekst: string; c: string };

function rollefarge(r: Rolle): Farge {
  const s = rolleStil(r);
  return { bg: s.bg, tekst: s.tekst, c: s.c };
}

const NORMAL: Farge = { bg: PANEL, tekst: INK, c: LINE };

function Figure({ id, label, width, height, children }: { id: string; label: string; width: number; height: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="t4160-figur" style={{ width: "100%", maxWidth: width, height: "auto", display: "block" }}>
      <title>{label}</title>
      <defs>
        <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={MUTED} />
        </marker>
      </defs>
      {children}
    </svg>
  );
}

// Boks med tittel og valgfri undertekst. Fargen er enten nøytral eller en rollefarge.
function Box({ x, y, w, h, title, sub, farge = NORMAL }: { x: number; y: number; w: number; h: number; title: string; sub?: string; farge?: Farge }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={farge.bg} stroke={farge.c} strokeWidth={1.5} />
      <text x={x + w / 2} y={sub ? y + h / 2 - 2 : y + h / 2 + 5} textAnchor="middle" style={{ fill: farge.tekst === INK ? INK : farge.tekst }} fontSize={14} fontWeight={650}>{title}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 16} textAnchor="middle" style={{ fill: farge.tekst === INK ? MUTED : farge.tekst }} fontSize={12}>{sub}</text>}
    </g>
  );
}

// Pil mellom to punkter. Pilen er nøytral, med mindre en rollefarge er valgt.
function Pil({ id, x1, y1, x2, y2, label, labelX, labelY, farge }: { id: string; x1: number; y1: number; x2: number; y2: number; label?: string; labelX?: number; labelY?: number; farge?: string }) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={farge ?? MUTED} strokeWidth={1.8} markerEnd={`url(#${id})`} />
      {label && <text x={labelX ?? (x1 + x2) / 2} y={labelY ?? (y1 + y2) / 2 - 6} textAnchor="middle" style={{ fill: MUTED }} fontSize={12}>{label}</text>}
    </g>
  );
}

// 1. Inn, datamaskin, ut
export function FigurInnUt() {
  return (
    <Figure id="l1-inn-ut" label="Inndata går inn i datamaskinen, som gir utdata. Datamaskinen bruker energi og avgir varme." width={640} height={210}>
      <Box x={20} y={60} w={160} h={80} title="Inndata" sub="tastatur, mus, nettverk" />
      <Pil id="l1-inn-ut" x1={185} y1={100} x2={245} y2={100} label="inn" labelY={92} />
      <rect x={250} y={24} width={140} height={152} rx={14} fill={PANEL} stroke={LINE} strokeWidth={1.5} />
      <text x={320} y={50} textAnchor="middle" style={{ fill: INK }} fontSize={14} fontWeight={650}>Datamaskin</text>
      <text x={320} y={100} textAnchor="middle" style={{ fill: MUTED }} fontSize={12}>utfører et program,</text>
      <text x={320} y={118} textAnchor="middle" style={{ fill: MUTED }} fontSize={12}>steg for steg</text>
      <Pil id="l1-inn-ut" x1={395} y1={100} x2={455} y2={100} label="ut" labelY={92} />
      <Box x={460} y={60} w={160} h={80} title="Utdata" sub="skjerm, lyd, fil" />
      <Pil id="l1-inn-ut" x1={320} y1={180} x2={320} y2={204} label="varme ut" labelX={350} labelY={198} />
    </Figure>
  );
}

// 2. Effektforbruk: sju datamaskintyper på en skala med ca. 12 størrelsesordener
export function FigurEffektskala() {
  const typer = ["Ultralaveffekt systemer", "Innvevde systemer", "Mobiltelefoner", "Bærbare datamaskiner", "Stasjonære datamaskiner", "Servere", "Datasentere og superdatamaskiner"];
  const farge = rollefarge(ROLLE_FOR.verdi);
  return (
    <Figure id="l1-effekt" label="Sju datamaskintyper plassert etter effektforbruk, fra lavest til høyest." width={640} height={236}>
      <line x1={40} y1={60} x2={610} y2={60} stroke={MUTED} strokeWidth={2} markerEnd="url(#l1-effekt)" />
      <text x={40} y={92} style={{ fill: MUTED }} fontSize={12}>lite effekt</text>
      <text x={610} y={92} textAnchor="end" style={{ fill: MUTED }} fontSize={12}>mye effekt</text>
      {typer.map((navn, i) => {
        const x = 70 + i * 85;
        return (
          <g key={navn}>
            <circle cx={x} cy={60} r={13} fill={farge.bg} stroke={farge.c} strokeWidth={1.5} />
            <text x={x} y={65} textAnchor="middle" style={{ fill: farge.tekst }} fontSize={13} fontWeight={650}>{i + 1}</text>
          </g>
        );
      })}
      {typer.map((navn, i) => (
        <text key={navn + "-tekst"} x={40 + (i % 2) * 300} y={128 + Math.floor(i / 2) * 22} style={{ fill: INK }} fontSize={13}>
          {i + 1}. {navn}
        </text>
      ))}
      <text x={40} y={222} style={{ fill: MUTED }} fontSize={12}>Illustrasjon: plasseringen viser rekkefølgen, ikke målte verdier.</text>
    </Figure>
  );
}

// Prefiks: 1 GB er 10⁹ byte, og 1 GiB er 2³⁰ byte. Stolpene viser forskjellen i størrelse.
export function FigurPrefiks() {
  const skala = 420 / 1e9;
  const gb = 1e9 * skala;
  const gib = 2 ** 30 * skala;
  const verdi = rollefarge(ROLLE_FOR.verdi);
  const tilleg = rollefarge(ROLLE_FOR.valg);
  return (
    <Figure id="l1-prefiks" label="1 GB er 10⁹ byte, og 1 GiB er 2³⁰ byte. Forskjellen er ca. 7,4 prosent." width={660} height={170}>
      <text x={20} y={46} style={{ fill: INK }} fontSize={14} fontWeight={650}>1 GB</text>
      <text x={20} y={66} style={{ fill: MUTED }} fontSize={12}>10⁹ byte</text>
      <rect x={130} y={26} width={gb} height={44} rx={6} fill={verdi.bg} stroke={verdi.c} strokeWidth={1.5} />
      <text x={130 + gb / 2} y={54} textAnchor="middle" style={{ fill: verdi.tekst }} fontSize={14} fontWeight={650}>1 000 000 000 byte</text>
      <text x={20} y={126} style={{ fill: INK }} fontSize={14} fontWeight={650}>1 GiB</text>
      <text x={20} y={146} style={{ fill: MUTED }} fontSize={12}>2³⁰ byte</text>
      <rect x={130} y={106} width={gib} height={44} rx={6} fill={verdi.bg} stroke={verdi.c} strokeWidth={1.5} />
      <text x={130 + gib / 2} y={134} textAnchor="middle" style={{ fill: verdi.tekst }} fontSize={14} fontWeight={650}>1 073 741 824 byte</text>
      <rect x={130 + gb} y={26} width={gib - gb} height={44} rx={6} fill="none" stroke={tilleg.c} strokeWidth={1.6} strokeDasharray="4 3" />
      <text x={130 + gib + 10} y={134} style={{ fill: rolleStil(ROLLE_FOR.valg).side }} fontSize={13} fontWeight={650}>+7,4 %</text>
    </Figure>
  );
}

// 3. Applikasjon, systemprogramvare og maskinvare
export function FigurLag() {
  return (
    <Figure id="l1-lag" label="Tre lag: applikasjonsprogramvare øverst, systemprogramvare i midten og maskinvare nederst." width={640} height={270}>
      <Box x={150} y={16} w={400} h={60} title="Applikasjonsprogramvare" sub="for eksempel nettleser, tekstbehandling, spill" />
      <Box x={150} y={106} w={400} h={60} title="Systemprogramvare" sub="operativsystemet og kompilatoren" farge={rollefarge(ROLLE_FOR.instruksjon)} />
      <Box x={150} y={196} w={400} h={58} title="Maskinvare" sub="prosessor, minne, inndata og utdata" />
      <Pil id="l1-lag" x1={350} y1={78} x2={350} y2={104} />
      <Pil id="l1-lag" x1={350} y1={168} x2={350} y2={194} />
      <text x={135} y={52} textAnchor="end" style={{ fill: MUTED }} fontSize={12}>det du bruker</text>
      <text x={135} y={142} textAnchor="end" style={{ fill: MUTED }} fontSize={12}>mellomledd</text>
      <text x={135} y={230} textAnchor="end" style={{ fill: MUTED }} fontSize={12}>fysisk</text>
    </Figure>
  );
}

// 4. De fem hovedkomponentene
export function FigurFemKomponenter() {
  return (
    <Figure id="l1-fem" label="Prosessoren består av kontrollenhet og datasti. Den er koblet til minne og til inndata og utdata." width={640} height={300}>
      <rect x={170} y={26} width={270} height={170} rx={14} fill={PANEL} stroke={LINE} strokeWidth={1.5} />
      <text x={305} y={50} textAnchor="middle" style={{ fill: INK }} fontSize={14} fontWeight={650}>Prosessor (CPU)</text>
      <Box x={190} y={66} w={230} h={54} title="Kontrollenhet" sub="bestemmer hva som skjer" farge={rollefarge(ROLLE_FOR.instruksjon)} />
      <Box x={190} y={134} w={230} h={54} title="Datasti" sub="utfører beregningene" farge={rollefarge(ROLLE_FOR.mål)} />
      <Box x={480} y={26} w={140} h={170} title="Minne" sub="instruksjoner og data" farge={rollefarge(ROLLE_FOR.minne)} />
      <Pil id="l1-fem" x1={478} y1={90} x2={442} y2={90} label="les" labelY={84} />
      <Pil id="l1-fem" x1={442} y1={150} x2={478} y2={150} label="skriv" labelY={170} />
      <Box x={170} y={230} w={270} h={52} title="Inndata og utdata (I/O)" sub="skjerm, tastatur, nettverk" />
      <Pil id="l1-fem" x1={305} y1={196} x2={305} y2={228} />
    </Figure>
  );
}

// 5. Lagrede program: instruksjoner og data i samme minne
export function FigurLagretProgram() {
  const celler = [
    { adresse: "0", tekst: "instruksjon", instr: true },
    { adresse: "4", tekst: "instruksjon", instr: true },
    { adresse: "8", tekst: "data", instr: false },
    { adresse: "12", tekst: "data", instr: false },
  ];
  const instr = rollefarge(ROLLE_FOR.instruksjon);
  const data = rollefarge(ROLLE_FOR.verdi);
  return (
    <Figure id="l1-lagret" label="Fire minneceller etter hverandre: to inneholder instruksjoner og to inneholder data." width={640} height={170}>
      {celler.map((c, i) => {
        const x = 60 + i * 140;
        const f = c.instr ? instr : data;
        return (
          <g key={c.adresse}>
            <text x={x + 55} y={40} textAnchor="middle" style={{ fill: MUTED }} fontSize={12}>adresse {c.adresse}</text>
            <rect x={x} y={50} width={110} height={56} rx={8} fill={f.bg} stroke={f.c} strokeWidth={1.5} />
            <text x={x + 55} y={84} textAnchor="middle" style={{ fill: f.tekst }} fontSize={13}>{c.tekst}</text>
          </g>
        );
      })}
      <text x={320} y={140} textAnchor="middle" style={{ fill: MUTED }} fontSize={12}>Prosessoren ser bare tall. Hvordan tallet brukes, avgjør om det er en instruksjon eller data.</text>
    </Figure>
  );
}

// 6. Transistor som strømstyrt bryter. Strømmen går bare når bryteren er på, og da har ledningen verdi-fargen.
export function FigurTransistor() {
  return (
    <Figure id="l1-bryter" label="En bryter som er av, slik at strømmen ikke går, og en bryter som er på, slik at strømmen går." width={640} height={170}>
      <g>
        <circle cx={120} cy={100} r={5} fill={INK} />
        <circle cx={230} cy={100} r={5} fill={INK} />
        <line x1={120} y1={100} x2={190} y2={62} stroke={INK} strokeWidth={3} strokeLinecap="round" />
        <line x1={120} y1={100} x2={230} y2={100} stroke={ledningFarge(false)} strokeWidth={1.6} strokeOpacity={0.55} />
        <text x={175} y={150} textAnchor="middle" style={{ fill: MUTED }} fontSize={13}>av: ingen strøm</text>
      </g>
      <g>
        <circle cx={380} cy={100} r={5} fill={INK} />
        <circle cx={490} cy={100} r={5} fill={INK} />
        <line x1={380} y1={100} x2={490} y2={100} stroke={ledningFarge(true)} strokeWidth={3} strokeLinecap="round" />
        <text x={435} y={150} textAnchor="middle" style={{ fill: MUTED }} fontSize={13}>på: strøm går</text>
      </g>
    </Figure>
  );
}

// 7. Produksjon av integrerte kretser (forenklet)
export function FigurProduksjon() {
  const rad1 = ["Silisiumstav", "Skiver", "Prosesstrinn", "Test av skiver"];
  const rad2 = ["Kutt i brikker", "Pakk brikker", "Test", "Levering"];
  return (
    <Figure id="l1-prod" label="Produksjon av integrerte kretser: silisiumstav, skiver, prosesstrinn, test, kutting, pakking, ny test og levering." width={640} height={230}>
      {rad1.map((t, i) => <Box key={t} x={20 + i * 150} y={24} w={120} h={56} title={t} />)}
      {[0, 1, 2].map(i => <Pil key={"a" + i} id="l1-prod" x1={142 + i * 150} y1={52} x2={168 + i * 150} y2={52} />)}
      <Pil id="l1-prod" x1={530} y1={82} x2={530} y2={124} />
      {rad2.map((t, i) => <Box key={t} x={470 - i * 150} y={130} w={120} h={56} title={t} farge={i === 0 ? rollefarge(ROLLE_FOR.mål) : NORMAL} />)}
      {[0, 1, 2].map(i => <Pil key={"b" + i} id="l1-prod" x1={470 - i * 150} y1={158} x2={444 - i * 150} y2={158} />)}
      <text x={20} y={214} style={{ fill: MUTED }} fontSize={12}>Forenklet tegning av hovedtrinnene. Den viser ikke alle steg.</text>
    </Figure>
  );
}
