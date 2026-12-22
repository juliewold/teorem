// Logikkfigurer for TDT4160-flashcards: porter, dekoder, lås, vippe, 1-bits og 32-bits ALU og ALU-kontroll.
// Hver figur tegner det som er gitt i spørsmålet og skjuler svaret. Variant-format er beskrevet ved hver komponent.
import { Svg } from "../../../data/curriculum/lessons/figureKit";
import { Boks, Linje, NOYTRAL, Rute, stil, Tekst } from "./tdt4160FigureKit";

const bit = (tegn: string | undefined) => (tegn === "1" ? 1 : 0);

// ---------------------------------------------------------------------------
// Porter. Variant "NAND:10" gir porten NAND med A = 1 og B = 0. Utgangen Y vises alltid som «?».
// ---------------------------------------------------------------------------

const PORT_FORM: Record<string, string> = {
  AND: "M180 40 H220 A40 40 0 0 1 220 120 H180 Z",
  NAND: "M180 40 H220 A40 40 0 0 1 220 120 H180 Z",
  OR: "M180 40 Q215 80 180 120 Q235 120 265 80 Q235 40 180 40 Z",
  NOR: "M180 40 Q215 80 180 120 Q235 120 265 80 Q235 40 180 40 Z",
  XOR: "M180 40 Q215 80 180 120 Q235 120 265 80 Q235 40 180 40 Z",
  NOT: "M180 40 L180 120 L250 80 Z",
};

/** Utgangen starter her. Porter med sirkel (bobbel) har sirkelen rett etter formen. */
const UT_START: Record<string, number> = { AND: 262, NAND: 272, OR: 268, NOR: 277, XOR: 268, NOT: 262 };
const BOBBEL: Record<string, number> = { NAND: 266, NOR: 271, NOT: 256 };

export function Port({ variant }: { variant?: string }) {
  const [port = "AND", inn = "10"] = (variant ?? "AND:10").split(":");
  const navn = PORT_FORM[port] ? port : "AND";
  const erNot = navn === "NOT";
  const s = stil("funct3");
  return (
    <Svg label={`${navn}-port med inngangene vist. Utgangen Y er ukjent.`} width={380} height={160}>
      <Linje d="M90 60 H180" pil={false} />
      <Tekst x={30} y={64} anker="start" størrelse={12} fet>A = {bit(inn[0])}</Tekst>
      {!erNot && <Linje d="M90 110 H180" pil={false} />}
      {!erNot && <Tekst x={30} y={114} anker="start" størrelse={12} fet>B = {bit(inn[1])}</Tekst>}
      <path d={PORT_FORM[navn]} fill={s.fill} stroke={s.stroke} strokeWidth={1.5} />
      {navn === "XOR" && <path d="M166 40 Q201 80 166 120" fill="none" stroke={s.stroke} strokeWidth={1.5} />}
      {BOBBEL[navn] !== undefined && <circle cx={BOBBEL[navn]} cy={80} r={6} fill={s.fill} stroke={s.stroke} strokeWidth={1.5} />}
      <Linje d={`M${UT_START[navn]} 80 H330`} pil={false} />
      <Tekst x={340} y={84} anker="start" fet>Y = ?</Tekst>
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// Dekoder 2 til 4. Variant "10" gir I1 = 1 og I0 = 0. Ingen utgang er uthevet, så svaret ligger ikke i figuren.
// ---------------------------------------------------------------------------

export function Dekoder({ variant }: { variant?: string }) {
  const inn = variant ?? "10";
  return (
    <Svg label="2 til 4-dekoder med inngangene I1 og I0. Utgangene Y0 til Y3 vises uten verdi." width={420} height={230}>
      <Tekst x={30} y={64} anker="start" størrelse={12} fet>I1 = {bit(inn[0])}</Tekst>
      <Linje d="M100 60 H150" pil={false} />
      <Tekst x={30} y={144} anker="start" størrelse={12} fet>I0 = {bit(inn[1])}</Tekst>
      <Linje d="M100 140 H150" pil={false} />
      <Rute x={150} y={30} w={110} h={150} s={stil("funct3")}>
        <Tekst x={205} y={100} fet>Dekoder</Tekst>
        <Tekst x={205} y={118} størrelse={11}>2 til 4</Tekst>
      </Rute>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Linje d={`M260 ${50 + i * 36} H320`} pil={false} />
          <Tekst x={330} y={54 + i * 36} anker="start" fet>Y{i}</Tekst>
        </g>
      ))}
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// SR-lås av to kryssede NOR-porter. Variant "10" gir S = 1 og R = 0. Q og Q̄ vises som «?».
// ---------------------------------------------------------------------------

export function SrLas({ variant }: { variant?: string }) {
  const inn = variant ?? "00";
  const s = stil("rd");
  return (
    <Svg label="SR-lås bygget av to NOR-porter. Inngangene S og R er vist, utgangene Q og Q̄ er ukjente." width={460} height={220}>
      <Tekst x={30} y={64} anker="start" størrelse={12} fet>S = {bit(inn[0])}</Tekst>
      <Linje d="M100 60 H170" pil={false} />
      <Tekst x={30} y={164} anker="start" størrelse={12} fet>R = {bit(inn[1])}</Tekst>
      <Linje d="M100 160 H170" pil={false} />
      <Rute x={170} y={36} w={100} h={50} s={s}><Tekst x={220} y={66} fet>NOR</Tekst></Rute>
      <Rute x={170} y={136} w={100} h={50} s={s}><Tekst x={220} y={166} fet>NOR</Tekst></Rute>
      <Linje d="M270 61 H330" pil={false} />
      <Tekst x={340} y={66} anker="start" fet>Q = ?</Tekst>
      <Linje d="M270 161 H330" pil={false} />
      <Tekst x={340} y={166} anker="start" fet>Q̄ = ?</Tekst>
      <Linje d="M330 61 V100 H150 V146 H170" pil={false} />
      <Linje d="M270 161 H320 V112 H140 V76 H170" pil={false} />
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// D-lås (transparent) og D-vippe (kantutløst). D-låsen følger D mens E = 1. D-vippa tar en prøve på klokkekanten.
// Variant "11" gir D = 1 og E = 1 for D-lås, og "1" gir D = 1 for D-vippe.
// ---------------------------------------------------------------------------

export function DLas({ variant }: { variant?: string }) {
  const inn = variant ?? "10";
  return (
    <Svg label="D-lås med inngangene D og E. Utgangen Q er ukjent." width={460} height={220}>
      <Tekst x={30} y={64} anker="start" størrelse={12} fet>D = {bit(inn[0])}</Tekst>
      <Linje d="M90 60 H130" pil={false} />
      <Tekst x={30} y={164} anker="start" størrelse={12} fet>E = {bit(inn[1])}</Tekst>
      <Linje d="M90 160 H130" pil={false} />
      <Boks x={130} y={30} w={180} h={160} label="D-lås" sub="transparent når E = 1" s={stil("rd")} />
      <Linje d="M310 110 H330" pil={false} />
      <Tekst x={340} y={114} anker="start" fet>Q = ?</Tekst>
    </Svg>
  );
}

export function DVippe({ variant }: { variant?: string }) {
  const d = bit(variant?.[0]);
  return (
    <Svg label={`D-vippe med D = ${d} før klokkekanten. Utgangen Q er ukjent.`} width={480} height={240}>
      <Tekst x={30} y={64} anker="start" størrelse={12} fet>D = {d}</Tekst>
      <Linje d="M90 60 H130" pil={false} />
      <Boks x={130} y={30} w={130} h={60} label="Master" sub="klokke lav" s={stil("rd")} />
      <Linje d="M260 60 H290" pil={false} />
      <Boks x={290} y={30} w={130} h={60} label="Slave" sub="klokke høy" s={stil("rd")} />
      <Linje d="M420 60 H450" pil={false} />
      <Tekst x={430} y={52} anker="start" fet>Q = ?</Tekst>
      <Linje d="M195 200 V92" pil={false} />
      <Linje d="M355 200 V92" pil={false} />
      <Linje d="M60 200 H355" pil={false} />
      <Tekst x={30} y={222} anker="start" størrelse={12} fet>Klokke</Tekst>
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// 1-bits ALU: AND, OR og fulladder kobles til en 3:1-multiplekser som velger resultatet.
// Variant "1bit-quiz" markerer multiplekseren og viser operasjonen som «?». Nullstilt verdi vises ikke.
// ---------------------------------------------------------------------------

export function Alu1Bit({ variant }: { variant?: string }) {
  const quiz = variant?.endsWith("-quiz");
  return (
    <Svg label="1-bits ALU med AND, OR, fulladder og resultatmultiplekser. Operasjonen er valgt med ALU-kontrollsignaler." width={600} height={300}>
      <Tekst x={20} y={54} anker="start" størrelse={12} fet>a</Tekst>
      <Linje d="M40 50 H220" pil={false} />
      <Tekst x={20} y={114} anker="start" størrelse={12} fet>b</Tekst>
      <Linje d="M40 110 H100" pil={false} />
      <Boks x={100} y={92} w={80} h={36} label="Inverter" sub="binvert" s={NOYTRAL} />
      <Linje d="M180 110 H220" pil={false} />
      <Linje d="M220 40 V170" pil={false} />
      <Linje d="M220 40 H240" pil={false} />
      <Linje d="M220 100 H240" pil={false} />
      <Linje d="M220 170 H240" pil={false} />
      <Boks x={240} y={20} w={90} h={40} label="AND" s={stil("funct3")} />
      <Boks x={240} y={80} w={90} h={40} label="OR" s={stil("funct3")} />
      <Boks x={240} y={140} w={90} h={60} label="Fulladder" sub="a + b + c_inn" s={stil("rd")} />
      <Linje d="M330 40 H380" pil={false} />
      <Linje d="M330 100 H380" pil={false} />
      <Linje d="M330 170 H380" pil={false} />
      <Rute x={380} y={30} w={90} h={150} s={stil("funct3")} ramme={quiz}>
        <Tekst x={425} y={100} fet>{quiz ? "?" : "Mux"}</Tekst>
        <Tekst x={425} y={120} størrelse={11}>{quiz ? "" : "3 til 1"}</Tekst>
      </Rute>
      <Linje d="M470 105 H530" pil={false} />
      <Tekst x={540} y={110} anker="start" fet>Resultat</Tekst>
      <Linje d="M285 260 V200" pil={false} />
      <Tekst x={285} y={276} størrelse={12} fet>c_inn</Tekst>
      <Tekst x={20} y={290} anker="start" størrelse={12}>Operasjonen velges av ALU-kontrollsignalene.</Tekst>
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// 32-bits ALU: 32 kopier av 1-bits ALU i kjede. Bærebiten rippler fra bit 0 til bit 31.
// Variant "alu32-quiz" markerer kilden til c_inn, som er binvert, og skjuler verdien.
// ---------------------------------------------------------------------------

export function Alu32({ variant }: { variant?: string }) {
  const quiz = variant?.endsWith("-quiz");
  const bokser = [
    { x: 510, label: "ALU 0" },
    { x: 390, label: "ALU 1" },
    { x: 270, label: "ALU 2" },
    { x: 150, label: "…" },
    { x: 30, label: "ALU 31" },
  ];
  return (
    <Svg label="32-bits ALU bygget av 1-bits ALU-er i kjede. Bærebiten går fra bit 0 til bit 31." width={640} height={220}>
      {bokser.map((b, i) => (
        <g key={b.label}>
          <Boks x={b.x} y={80} w={90} h={50} label={b.label} s={stil("funct3")} />
          {i > 0 && <Linje d={`M${b.x + 90} 105 H${bokser[i - 1].x}`} />}
        </g>
      ))}
      <Rute x={480} y={20} w={120} h={36} s={stil("rd")} ramme={quiz}>
        <Tekst x={540} y={43} fet>{quiz ? "?" : "binvert"}</Tekst>
      </Rute>
      <Linje d="M555 56 V78" pil={false} />
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// ALU-kontroll. Variant "10:0:010" gir ALUOp = 10, funct7-bit 0 og funct3 = 010. Operasjonen vises som «?».
// ---------------------------------------------------------------------------

export function AluKontroll({ variant }: { variant?: string }) {
  const [aluop = "10", f7 = "0", f3 = "000"] = (variant ?? "10:0:000").split(":");
  return (
    <Svg label="ALU-kontroll: ALUOp og funct-feltene går inn, ALU-operasjonen er ukjent." width={560} height={230}>
      <Tekst x={20} y={40} anker="start" størrelse={12} fet>ALUOp = {aluop}</Tekst>
      <Linje d="M120 36 H180" pil={false} />
      <Tekst x={20} y={100} anker="start" størrelse={12} fet>funct7 = {f7}</Tekst>
      <Linje d="M120 96 H180" pil={false} />
      <Tekst x={20} y={160} anker="start" størrelse={12} fet>funct3 = {f3}</Tekst>
      <Linje d="M120 156 H180" pil={false} />
      <Rute x={180} y={60} w={130} h={110} s={stil("funct3")}>
        <Tekst x={245} y={112} fet>ALU-kontroll</Tekst>
      </Rute>
      <Linje d="M310 115 H380" pil={false} />
      <Tekst x={390} y={119} anker="start" fet>Operasjon = ?</Tekst>
    </Svg>
  );
}
