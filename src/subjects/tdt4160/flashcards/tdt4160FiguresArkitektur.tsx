// Arkitekturfigurer for TDT4160-flashcards: flersykelprosessorens tilstander og registre, branch prediction,
// ROB og registerrenaming, SIMD og roofline. Variant-formatet er beskrevet ved hver komponent.
import { Svg } from "../../../data/curriculum/lessons/figureKit";
import { AKSENT, Boks, Kant, Linje, NOYTRAL, Rute, stil, Tekst, Tilstand } from "./tdt4160FigureKit";

// ---------------------------------------------------------------------------
// Flersykelprosessorens tilstandsdiagram. Tilstandene går i rekkefølge Hent, Dekod, Utfør, Minne og Skriv.
// Overgangen fra Utfør går til Skriv for R-typer og til Minne for lw og sw. Varianten "quiz-Minne" skjuler navnet på
// en tilstand. Den skjulte tilstanden må svares fra overgangene.
// ---------------------------------------------------------------------------

const FSM = [
  { key: "Hent", label: "Hent", x: 80 },
  { key: "Dekod", label: "Dekod", x: 210 },
  { key: "Utfør", label: "Utfør", x: 340 },
  { key: "Minne", label: "Minne", x: 470 },
  { key: "Skriv", label: "Skriv", x: 600 },
];

export function FlerSyklTilstand({ variant }: { variant?: string }) {
  const skjul = variant?.startsWith("quiz-") ? variant.slice(5) : undefined;
  return (
    <Svg label="Tilstandsdiagram for flersykelprosessoren med tilstandene Hent, Dekod, Utfør, Minne og Skriv." width={680} height={230}>
      {FSM.map((t) => (
        <Tilstand key={t.key} cx={t.x} cy={90} label={skjul === t.key ? "?" : t.label} ramme={skjul === t.key} s={stil("pc")} />
      ))}
      {FSM.slice(0, -1).map((t, i) => (
        <Kant key={t.key} x1={t.x} y1={90} x2={FSM[i + 1].x} y2={90} label={i === 0 ? "" : ""} />
      ))}
      <Kant x1={340} y1={90} x2={600} y2={90} forskyv={-70} label="R-type og grener" />
      <Kant x1={600} y1={90} x2={80} y2={90} forskyv={-95} label="Neste instruksjon" />
      <Tekst x={340} y={210} størrelse={12}>Hver tilstand tar én klokkesyklus. Antall sykluser per instruksjon avhenger av banen.</Tekst>
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// Flersykelprosessorens registre. IR, MDR, A, B og ALUOut holder mellomverdiene mellom syklusene.
// Variant "quiz-ALUOut" skjuler navnet på registeret som holder ALU-resultatet mellom syklusene.
// ---------------------------------------------------------------------------

export function FlerSyklRegistre({ variant }: { variant?: string }) {
  const skjul = variant?.startsWith("quiz-") ? variant.slice(5) : undefined;
  const reg = (x: number, y: number, navn: string) => (
    <Boks x={x} y={y} w={100} h={44} label={skjul === navn ? "?" : navn} s={stil("rd")} ramme={skjul === navn} />
  );
  return (
    <Svg label="Flersykelprosessorens mellomregistre IR, MDR, A, B og ALUOut mellom minne, registerfil og ALU." width={700} height={320}>
      <Boks x={20} y={40} w={100} h={44} label="PC" s={stil("pc")} />
      <Boks x={150} y={40} w={100} h={44} label="Minne" s={stil("minne")} />
      {reg(280, 40, "IR")}
      <Boks x={410} y={40} w={100} h={44} label="Registerfil" s={stil("rs1")} />
      {reg(540, 40, "A")}
      {reg(150, 160, "MDR")}
      {reg(410, 160, "B")}
      <Boks x={540} y={160} w={100} h={44} label="ALU" s={stil("funct3")} />
      {reg(540, 250, "ALUOut")}
      <Linje d="M120 62 H150" pil={false} />
      <Linje d="M250 62 H280" pil={false} />
      <Linje d="M380 62 H410" pil={false} />
      <Linje d="M510 62 H540" pil={false} />
      <Linje d="M200 84 V160" pil={false} />
      <Linje d="M460 84 V160" pil={false} />
      <Linje d="M590 84 V160" pil={false} />
      <Linje d="M510 182 H540" pil={false} />
      <Linje d="M590 204 V250" pil={false} />
      <Tekst x={20} y={290} anker="start" størrelse={12}>Registrene holder mellomverdier mellom syklusene.</Tekst>
      <Tekst x={20} y={306} anker="start" størrelse={12}>Ingen av dem er synlige for programmereren.</Tekst>
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// Branch prediction. "1bit" viser to tilstander: predikerer tatt (T) eller ikke tatt (NT).
// "2bit" viser en metningsteller med fire tilstander: SN, WN, WT og ST. Variant "2bit-quiz" skjuler én overgang.
// ---------------------------------------------------------------------------

export function Prediksjon({ variant }: { variant?: string }) {
  const erToBit = variant?.startsWith("2bit");
  const skjul = variant?.endsWith("-quiz");
  if (!erToBit) {
    return (
      <Svg label="1-bits branch prediction med tilstandene predikert tatt og predikert ikke tatt." width={520} height={230}>
        <Tilstand cx={130} cy={110} label="T" sub="predikerer tatt" s={stil("funct3")} />
        <Tilstand cx={390} cy={110} label="NT" sub="ikke tatt" s={stil("funct3")} />
        <Kant x1={130} y1={110} x2={390} y2={110} forskyv={-14} label="ikke tatt" />
        <Kant x1={390} y1={110} x2={130} y2={110} forskyv={-14} label="tatt" />
        <Tekst x={260} y={200} størrelse={12}>Ved hver gren byttes tilstanden hvis utfallet ikke samsvarer med predikasjonen.</Tekst>
      </Svg>
    );
  }
  return (
    <Svg label="2-bits metningsteller for branch prediction med tilstandene SN, WN, WT og ST." width={680} height={260}>
      <Tilstand cx={90} cy={120} label="SN" sub="ikke tatt" s={stil("funct3")} />
      <Tilstand cx={250} cy={120} label="WN" sub="ikke tatt" s={stil("funct3")} />
      <Tilstand cx={410} cy={120} label="WT" sub="tatt" s={stil("funct3")} />
      <Tilstand cx={570} cy={120} label="ST" sub="tatt" s={stil("funct3")} />
      <Kant x1={90} y1={120} x2={250} y2={120} forskyv={-12} label="tatt" />
      <Kant x1={250} y1={120} x2={90} y2={120} forskyv={-12} label="ikke tatt" />
      <Kant x1={250} y1={120} x2={410} y2={120} forskyv={-12} label={skjul ? "?" : "tatt"} aktiv={skjul} />
      <Kant x1={410} y1={120} x2={250} y2={120} forskyv={-12} label="ikke tatt" />
      <Kant x1={410} y1={120} x2={570} y2={120} forskyv={-12} label="tatt" />
      <Kant x1={570} y1={120} x2={410} y2={120} forskyv={-12} label="ikke tatt" />
      <Tekst x={340} y={230} størrelse={12}>Predikerer tatt når telleren er i WT eller ST. Den må feilpredikere to ganger før den snur.</Tekst>
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// Reorder buffer (ROB) og registerrenaming. Hver rad er én instruksjon i programrekkefølge.
// Variant "rob-quiz" skjuler verdien i rad 2.
// ---------------------------------------------------------------------------

const ROB_RADER = [
  { id: "ROB1", tilstand: "Ferdig", mål: "x5", verdi: "12" },
  { id: "ROB2", tilstand: "Venter", mål: "x6", verdi: "–" },
  { id: "ROB3", tilstand: "Ferdig", mål: "x7", verdi: "3" },
];

export function Rob({ variant }: { variant?: string }) {
  const skjul = variant?.endsWith("-quiz");
  const kolonner = [
    { x: 80, t: "Plass" },
    { x: 200, t: "Tilstand" },
    { x: 320, t: "Mål" },
    { x: 440, t: "Verdi" },
  ];
  return (
    <Svg label="Reorder buffer med tre rader i programrekkefølge: plass, tilstand, målregister og verdi." width={560} height={230}>
      {kolonner.map((k) => <Tekst key={k.t} x={k.x} y={36} fet>{k.t}</Tekst>)}
      {ROB_RADER.map((r, i) => {
        const y = 60 + i * 50;
        const skjulVerdi = skjul && i === 1;
        return (
          <g key={r.id}>
            <Rute x={40} y={y} w={480} h={40} s={NOYTRAL} ramme={skjulVerdi} />
            <Tekst x={80} y={y + 25} fet>{r.id}</Tekst>
            <Tekst x={200} y={y + 25}>{r.tilstand}</Tekst>
            <Tekst x={320} y={y + 25}>{r.mål}</Tekst>
            <Tekst x={440} y={y + 25} fet>{skjulVerdi ? "?" : r.verdi}</Tekst>
          </g>
        );
      })}
      <Tekst x={280} y={225} størrelse={12}>Instruksjonene skrives tilbake i programrekkefølge, selv om de kjøres ute av rekkefølge.</Tekst>
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// SIMD: én instruksjon legger sammen fire par av tall samtidig. Variant "simd-quiz" skjuler ett resultat.
// ---------------------------------------------------------------------------

export function Simd({ variant }: { variant?: string }) {
  const skjul = variant?.endsWith("-quiz");
  const a = ["1", "2", "3", "4"];
  const b = ["5", "6", "7", "8"];
  const c = ["6", "8", "10", "12"];
  return (
    <Svg label="SIMD: fire addisjoner utføres samtidig på hvert par av elementer i to vektorer." width={640} height={230}>
      {a.map((v, i) => <Boks key={`a${i}`} x={60 + i * 110} y={20} w={70} h={40} label={v} s={stil("rs1")} />)}
      {b.map((v, i) => <Boks key={`b${i}`} x={60 + i * 110} y={80} w={70} h={40} label={v} s={stil("rs2")} />)}
      {a.map((_, i) => (
        <Rute key={`alu${i}`} x={60 + i * 110} y={135} w={70} h={30} s={stil("funct3")}>
          <Tekst x={95 + i * 110} y={155} fet>+</Tekst>
        </Rute>
      ))}
      {c.map((v, i) => (
        <Boks key={`c${i}`} x={60 + i * 110} y={185} w={70} h={36} label={skjul && i === 2 ? "?" : v} s={stil("rd")} ramme={skjul && i === 2} />
      ))}
      <Tekst x={20} y={48} anker="start" størrelse={11} fet>A</Tekst>
      <Tekst x={20} y={108} anker="start" størrelse={11} fet>B</Tekst>
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// Roofline-modellen. Den vannrette grensen er toppytelsen. Den skrå grensen er minnebåndbredde ganger intensitet.
// Variant "roofline-quiz" skjuler om programmet er begrenset av minne eller regning.
// ---------------------------------------------------------------------------

export function Roofline({ variant }: { variant?: string }) {
  const skjul = variant?.endsWith("-quiz");
  return (
    <Svg label="Roofline-diagram med en skrå minnegrense og en vannrett toppytelse, og et program plassert på grafen." width={600} height={320}>
      <Linje d="M70 280 H560" pil={false} />
      <Linje d="M70 280 V30" pil={false} />
      <Tekst x={315} y={310} størrelse={12}>Operasjonell intensitet (FLOP per byte)</Tekst>
      <Tekst x={20} y={30} anker="start" størrelse={12}>Ytelse</Tekst>
      <path d="M70 280 L290 80 H560" fill="none" stroke={AKSENT} strokeWidth={3} />
      {!skjul && <Tekst x={150} y={250} anker="start" størrelse={12} fet>Minnebåndbredde</Tekst>}
      <Tekst x={480} y={70} størrelse={12} fet>Toppytelse</Tekst>
      <circle cx={170} cy={189} r={6} fill={AKSENT} />
      <Tekst x={110} y={165} anker="start" størrelse={12} fet>{skjul ? "Program A: ?" : "Program A"}</Tekst>
    </Svg>
  );
}
