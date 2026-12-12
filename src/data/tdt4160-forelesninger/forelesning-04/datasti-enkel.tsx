import { rolleFarge } from "../forelesning-03/riscv";
import { rolleStil, type Rolle } from "../forelesning-03/lec3-farger";
import { KOMP } from "./datasti-data";
import type { TegningProps } from "./datasti-tegning";

// Datastien uten kontrollenheten, tegnet etter figur 4.19 i læreboken (side 275). Samme figur står i K26-eksamen, oppgave 2.
// Kontrollsignalene vises som etiketter ved komponentene, ikke koblet til en kontrollenhet. ALU control er med, som i figuren.
// Koordinatene er hentet fra PDF-utklippet. Teksten og strekene skaleres med U, så de får samme størrelse på skjermen som i figur 4.21.

const U = 1680 / 1100;
const fs = (n: number) => n * U;
export const VIEWBOX_ENKEL = "90 50 1680 1090";

const aluSignal = (s: number | string) => (s === 1 ? "1" : s === 0 ? "0" : String(s));

// Ledningene. Ledningene for kontrollsignalene går fra etiketten til komponenten den styrer.
const VEI_ENKEL: Record<string, { d: string; rolle: Rolle; tykk?: boolean }> = {
  // Hent og PC
  pcImem: { d: "M212 516 H264", rolle: "pc" },
  pcAdd4: { d: "M228 516 V165 H350", rolle: "pc" },
  pcBr: { d: "M228 428 H783 V245 H1218", rolle: "pc" },
  add4Mux0: { d: "M454 240 H634 V177 H1470", rolle: "pc" },
  brMux1: { d: "M1389 309 H1470", rolle: "pc" },
  pcFb: { d: "M1523 240 H1555 V70 H113 V516 H154", rolle: "pc" },
  imemOut: { d: "M444 620 H465", rolle: "minne" },
  // Instruksjonsfeltene
  trunkBot: { d: "M465 620 V908", rolle: "imm" },
  rs1: { d: "M465 498 H782", rolle: "rs1" },
  rs2: { d: "M465 571 H782", rolle: "rs2" },
  rd: { d: "M465 671 H782", rolle: "rd" },
  immIn: { d: "M465 908 H846", rolle: "imm" },
  funct: { d: "M738 908 V1063 H1093 V925 H1132", rolle: "funct3" },
  // Registerfila, ALU og minne
  rd1: { d: "M1024 541 H1205", rolle: "rs1" },
  rd2: { d: "M1024 660 H1108", rolle: "rs2" },
  rd2Dmem: { d: "M1047 660 V808 H1410", rolle: "rs2" },
  immGenOut: { d: "M960 908 H1070", rolle: "imm" },
  immBr: { d: "M1070 908 V385 H1218", rolle: "imm" },
  immAmux: { d: "M1070 748 H1108", rolle: "imm" },
  aluB: { d: "M1158 700 H1200", rolle: "imm" },
  aluKode: { d: "M1250 925 H1277 V715", rolle: "funct3", tykk: true },
  zero: { d: "M1363 588 H1406", rolle: "pc" },
  aluRes: { d: "M1363 652 H1420", rolle: "rd" },
  aluResUp: { d: "M1383 652 V895 H1650 V745 H1680", rolle: "rd" },
  dmemLes: { d: "M1624 652 H1681", rolle: "minne" },
  mmuxUt: { d: "M1730 700 H1750 V1100 H710 V755 H782", rolle: "rd" },
  // Kontrollsignalene: fra etiketten til komponenten
  dRegWrite: { d: "M980 396 V455", rolle: "opcode" },
  dAluSrc: { d: "M1134 584 V630", rolle: "opcode" },
  pcSel: { d: "M1499 102 V146", rolle: "opcode" },
  dMemWrite: { d: "M1518 506 V565", rolle: "opcode" },
  dMemRead: { d: "M1518 935 V872", rolle: "opcode" },
  dMemToReg: { d: "M1705 586 V626", rolle: "opcode" },
  ctrlALUOp: { d: "M1190 1054 V1012", rolle: "opcode", tykk: true },
};

// Plasseringen av kontrollsignal-etikettene (midtstilt). Verdien og fargen settes av datastien.
const SIGNAL_ENKEL: Record<string, { x: number; y: number }> = {
  RegWrite: { x: 980, y: 386 },
  ALUSrc: { x: 1134, y: 576 },
  PCSrc: { x: 1499, y: 92 },
  MemWrite: { x: 1518, y: 496 },
  MemRead: { x: 1518, y: 956 },
  MemtoReg: { x: 1705, y: 576 },
  ALUOp: { x: 1190, y: 1082 },
};

export function DatastiEnkel({ komp, veier, aria, kompTekst = [], signaler = [], verdier = [] }: TegningProps) {
  const kompStil = (id: string) => {
    const c = KOMP[id];
    if (!komp.has(id)) return { fill: "var(--surface)", stroke: "var(--muted)", tekst: "var(--muted)", op: 0.5 };
    const s = rolleStil(c.rolle);
    return { fill: s.bg, stroke: s.c, tekst: s.tekst, op: 1 };
  };
  const veiFarge = (id: string) => {
    const v = VEI_ENKEL[id];
    if (!veier.has(id)) return { stroke: "var(--muted)", op: 0.4 };
    return { stroke: rolleFarge(v.rolle), op: 1 };
  };
  const veiMarker = (id: string) => (veier.has(id) ? `url(#enkel-pil-${VEI_ENKEL[id].rolle})` : "url(#enkel-pil-inaktiv)");

  // Tekst inne i en komponent. Den første linjen er navnet.
  const tekst = (id: string, x: number, y: number, linje: string, opts: { size?: number; bold?: boolean; anchor?: "start" | "middle" | "end" } = {}) => {
    const st = kompStil(id);
    return (
      <text key={`${id}-${x}-${y}-${linje}`} x={x} y={y} textAnchor={opts.anchor ?? "middle"} style={{ fill: komp.has(id) ? st.tekst : "var(--fg)", fontSize: fs(opts.size ?? 20), fontWeight: opts.bold ? 700 : 400, opacity: komp.has(id) ? 1 : 0.7 }}>
        {linje}
      </text>
    );
  };
  // Tekst som ikke hører til en komponent, for eksempel «4» ved adderen.
  const merke = (x: number, y: number, linje: string, opts: { size?: number; bold?: boolean; anchor?: "start" | "middle" | "end" } = {}) => (
    <text key={`m-${x}-${y}-${linje}`} x={x} y={y} textAnchor={opts.anchor ?? "middle"} style={{ fill: "var(--fg)", fontSize: fs(opts.size ?? 18), fontWeight: opts.bold ? 700 : 400 }}>
      {linje}
    </text>
  );

  const rekt = (id: string, x: number, y: number, w: number, h: number) => {
    const st = kompStil(id);
    return <rect key={id} x={x} y={y} width={w} height={h} rx={3} fill={st.fill} stroke={st.stroke} strokeWidth={fs(komp.has(id) ? 2.6 : 1.8)} opacity={st.op} />;
  };
  const ellipse = (id: string, cx: number, cy: number, rx: number, ry: number) => {
    const st = kompStil(id);
    return <ellipse key={id} cx={cx} cy={cy} rx={rx} ry={ry} fill={st.fill} stroke={st.stroke} strokeWidth={fs(komp.has(id) ? 2.6 : 1.8)} opacity={st.op} />;
  };
  const trapes = (id: string, punkter: string) => {
    const st = kompStil(id);
    return <polygon key={id} points={punkter} fill={st.fill} stroke={st.stroke} strokeWidth={fs(komp.has(id) ? 2.6 : 1.8)} opacity={st.op} />;
  };
  // Multipleksere: avrundet rektangel med to inngangsmerker og M u x i midten, som i læreboken.
  const mux = (id: string, x: number, y: number, w: number, h: number, labelTopp: string, labelBunn: string) => {
    const st = kompStil(id);
    return (
      <g key={id}>
        <rect x={x} y={y} width={w} height={h} rx={w / 2} fill={st.fill} stroke={st.stroke} strokeWidth={fs(komp.has(id) ? 2.6 : 1.8)} opacity={st.op} />
        <text x={x + w / 2} y={y + 22} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: fs(16), fontWeight: 700 }}>{labelTopp}</text>
        <text x={x + w / 2} y={y + h - 10} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: fs(16), fontWeight: 700 }}>{labelBunn}</text>
        {["M", "u", "x"].map((b, i) => (
          <text key={b} x={x + w / 2} y={y + h / 2 - 16 + i * 17} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: fs(13), fontWeight: 700 }}>{b}</text>
        ))}
      </g>
    );
  };
  // Knutepunkter der flere ledninger deler seg.
  const knutepunkt = (x: number, y: number) => <circle key={`k-${x}-${y}`} cx={x} cy={y} r={fs(4.5)} fill="var(--fg)" />;

  const veiEl = (id: string) => {
    const v = VEI_ENKEL[id];
    const f = veiFarge(id);
    const aktiv = veier.has(id);
    return (
      <path
        key={id}
        d={v.d}
        fill="none"
        stroke={f.stroke}
        strokeWidth={fs(aktiv ? (v.tykk ? 6 : 3.4) : 2)}
        opacity={f.op}
        markerEnd={veiMarker(id)}
      />
    );
  };

  return (
    <svg viewBox={VIEWBOX_ENKEL} role="img" aria-label={aria} className="t4160-datasti-svg">
      <defs>
        {(["pc", "opcode", "rs1", "rs2", "rd", "imm", "funct3", "minne"] as Rolle[]).map(r => (
          <marker key={r} id={`enkel-pil-${r}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" style={{ fill: rolleFarge(r) }} />
          </marker>
        ))}
        <marker id="enkel-pil-inaktiv" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--line)" />
        </marker>
        <marker id="enkel-pil-statisk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--fg)" />
        </marker>
      </defs>

      {/* Ledningene først, slik at komponentene ligger over dem */}
      {Object.keys(VEI_ENKEL).map(veiEl)}
      <path d="M292 314 H350" fill="none" stroke="var(--fg)" strokeWidth={fs(2)} markerEnd="url(#enkel-pil-statisk)" />

      {/* Knutepunkter der ledningene deler seg */}
      {[[228, 516], [228, 428], [465, 498], [465, 571], [465, 671], [465, 908], [738, 908], [1047, 660], [1070, 748], [1383, 652]].map(([x, y]) => knutepunkt(x, y))}

      {/* PC, instruksjonsminnet og PC + 4 */}
      {rekt("pc", 155, 423, 57, 185)}
      {tekst("pc", 183, 522, "PC", { bold: true, size: 21 })}
      {rekt("imem", 266, 478, 178, 258)}
      {tekst("imem", 279, 508, "Read", { anchor: "start", size: 17 })}
      {tekst("imem", 279, 536, "address", { anchor: "start", size: 17 })}
      {tekst("imem", 362, 612, "Instruction", { size: 17 })}
      {tekst("imem", 362, 640, "[31-0]", { size: 17 })}
      {tekst("imem", 355, 688, "Instruction", { bold: true, size: 18 })}
      {tekst("imem", 355, 716, "memory", { bold: true, size: 18 })}
      {trapes("add4", "353,124 454,183 454,297 353,358 353,270 383,240 353,208")}
      {tekst("add4", 405, 246, "Add", { bold: true, size: 20 })}
      {merke(272, 322, "4", { anchor: "end" })}

      {/* Registerfila */}
      {rekt("regs", 782, 456, 242, 341)}
      {tekst("regs", 797, 488, "Read", { anchor: "start", size: 17 })}
      {tekst("regs", 797, 516, "register 1", { anchor: "start", size: 17 })}
      {tekst("regs", 797, 556, "Read", { anchor: "start", size: 17 })}
      {tekst("regs", 797, 586, "register 2", { anchor: "start", size: 17 })}
      {tekst("regs", 797, 656, "Write", { anchor: "start", size: 17 })}
      {tekst("regs", 797, 686, "register", { anchor: "start", size: 17 })}
      {tekst("regs", 797, 745, "Write", { anchor: "start", size: 17 })}
      {tekst("regs", 797, 775, "data", { anchor: "start", size: 17 })}
      {tekst("regs", 1008, 530, "Read", { anchor: "end", size: 17 })}
      {tekst("regs", 1008, 556, "data 1", { anchor: "end", size: 17 })}
      {tekst("regs", 1008, 660, "Read", { anchor: "end", size: 17 })}
      {tekst("regs", 1008, 686, "data 2", { anchor: "end", size: 17 })}
      {tekst("regs", 1005, 778, "Registers", { bold: true, size: 18, anchor: "end" })}

      {/* Imm Gen og ALU control. Kontrollenheten er ikke med. */}
      {ellipse("immgen", 903, 908, 57, 88)}
      {tekst("immgen", 903, 900, "Imm", { bold: true, size: 19 })}
      {tekst("immgen", 903, 930, "Gen", { bold: true, size: 19 })}
      {ellipse("actrl", 1192, 925, 58, 85)}
      {tekst("actrl", 1192, 918, "ALU", { bold: true, size: 19 })}
      {tekst("actrl", 1192, 948, "control", { size: 19 })}

      {/* Adderen for hopp, og PCSrc-multiplekseren */}
      {trapes("bradd", "1224,197 1389,256 1389,368 1224,432 1224,345 1245,310 1224,280")}
      {tekst("bradd", 1270, 318, "Add", { bold: true, size: 20 })}
      {tekst("bradd", 1352, 314, "Sum", { size: 17 })}
      {mux("pcmux", 1475, 148, 48, 187, "0", "1")}

      {/* ALU og ALUSrc-multiplekseren */}
      {trapes("alu", "1198,510 1363,568 1363,680 1198,745 1198,683 1224,626 1198,570")}
      {tekst("alu", 1255, 632, "ALU", { bold: true, size: 20 })}
      {tekst("alu", 1318, 584, "Zero", { size: 15 })}
      {tekst("alu", 1316, 630, "ALU", { size: 15 })}
      {tekst("alu", 1312, 662, "result", { size: 15 })}
      {mux("amux", 1110, 632, 48, 143, "0", "1")}

      {/* Dataminnet og MemtoReg-multiplekseren */}
      {rekt("dmem", 1420, 566, 204, 304)}
      {tekst("dmem", 1430, 652, "Address", { anchor: "start", size: 17 })}
      {tekst("dmem", 1616, 636, "Read", { anchor: "end", size: 17 })}
      {tekst("dmem", 1616, 662, "data", { anchor: "end", size: 17 })}
      {tekst("dmem", 1430, 804, "Write", { anchor: "start", size: 17 })}
      {tekst("dmem", 1430, 832, "data", { anchor: "start", size: 17 })}
      {tekst("dmem", 1562, 782, "Data", { bold: true, size: 18 })}
      {tekst("dmem", 1562, 812, "memory", { bold: true, size: 18 })}
      {mux("mmux", 1681, 627, 48, 143, "1", "0")}

      {/* Verdiene inne i komponentene, for eksempel registerverdier og latenser */}
      {kompTekst.map((t, i) => (
        <g key={`kt-${i}`}>
          {t.linjer.map((l, j) => (
            <text key={j} x={t.x} y={t.y + j * fs(t.storrelse ?? 16) * 1.2} textAnchor="middle" style={{ fill: t.farge ?? "var(--fg)", fontSize: fs(t.storrelse ?? 16), fontWeight: 600, paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: fs(3) }}>
              {l}
            </text>
          ))}
        </g>
      ))}

      {/* Kontrollsignalene, som etiketter ved komponentene. Aktive signaler har fiolett farge og tykk ledning. */}
      {signaler.map(s => {
        const p = SIGNAL_ENKEL[s.navn];
        if (!p) return null;
        const aktiv = s.vei !== undefined && veier.has(s.vei);
        return (
          <text key={s.navn} x={p.x} y={p.y} textAnchor="middle" style={{ fill: aktiv ? rolleFarge("opcode") : "var(--muted)", fontSize: fs(15), fontWeight: aktiv ? 700 : 400, paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: fs(4) }}>
            {s.navn} {aluSignal(s.v)}
          </text>
        );
      })}

      {/* Instruksjonsfeltene, slik de står i figuren */}
      {merke(478, 478, "Instruction [19-15]", { anchor: "start", size: 16 })}
      {merke(478, 545, "Instruction [24-20]", { anchor: "start", size: 16 })}
      {merke(478, 650, "Instruction [11-7]", { anchor: "start", size: 16 })}
      {merke(478, 890, "Instruction [31-0]", { anchor: "start", size: 16 })}
      {merke(752, 1046, "Instruction [30,14-12]", { anchor: "start", size: 16 })}

      {/* Verdier og merker som hører til ledningene */}
      {verdier.map((v, i) => (
        <text key={`v-${i}`} x={v.x} y={v.y} textAnchor={v.anchor} style={{ fill: rolleFarge(v.rolle), fontSize: fs(16), fontWeight: 700, paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: fs(4) }}>
          {v.tekst}
        </text>
      ))}
    </svg>
  );
}
