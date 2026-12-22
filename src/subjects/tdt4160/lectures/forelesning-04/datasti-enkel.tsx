import { rolleFarge } from "../forelesning-03/riscv";
import type { Rolle } from "../forelesning-03/lec3-farger";
import { KOMP } from "./datasti-data";
import type { TegningProps } from "./datasti-tegning";
import { AddSymbol, AluControlSymbol, AluSymbol, DmemSymbol, ImemSymbol, ImmGenSymbol, MuxSymbol, PcSymbol, RegSymbol, type Boks } from "./datasti-symboler";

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
  // Symbolet for en komponent, med aktiv tilstand og rolle fra datadelen. Skalaen gir samme skrift som i figur 4.21.
  const sym = (id: string, b: Boks) => ({ ...b, aktiv: komp.has(id), rolle: KOMP[id].rolle, u: U });
  const veiFarge = (id: string) => {
    const v = VEI_ENKEL[id];
    if (!veier.has(id)) return { stroke: "var(--muted)", op: 0.4 };
    return { stroke: rolleFarge(v.rolle), op: 1 };
  };
  const veiMarker = (id: string) => (veier.has(id) ? `url(#enkel-pil-${VEI_ENKEL[id].rolle})` : "url(#enkel-pil-inaktiv)");

  // Tekst som ikke hører til en komponent, for eksempel instruksjonsfeltene og «4» ved adderen.
  const merke = (x: number, y: number, linje: string, opts: { size?: number; anchor?: "start" | "end" } = {}) => (
    <text key={`m-${x}-${y}-${linje}`} x={x} y={y} textAnchor={opts.anchor ?? "middle"} style={{ fill: "var(--fg)", fontSize: fs(opts.size ?? 18) }}>
      {linje}
    </text>
  );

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
      <PcSymbol {...sym("pc", { x: 155, y: 423, w: 57, h: 185 })} />
      <ImemSymbol {...sym("imem", { x: 266, y: 478, w: 178, h: 258 })} />
      <AddSymbol {...sym("add4", { x: 353, y: 124, w: 101, h: 234 })} />
      {merke(272, 322, "4", { anchor: "end" })}

      {/* Registerfila */}
      <RegSymbol {...sym("regs", { x: 782, y: 456, w: 242, h: 341 })} />

      {/* Imm Gen og ALU control. Kontrollenheten er ikke med. */}
      <ImmGenSymbol {...sym("immgen", { x: 846, y: 820, w: 114, h: 176 })} />
      <AluControlSymbol {...sym("actrl", { x: 1134, y: 840, w: 116, h: 170 })} />

      {/* Adderen for hopp, og PCSrc-multiplekseren */}
      <AddSymbol {...sym("bradd", { x: 1224, y: 197, w: 165, h: 235 })} sum />
      <MuxSymbol {...sym("pcmux", { x: 1475, y: 148, w: 48, h: 187 })} topp="0" bunn="1" />

      {/* ALU og ALUSrc-multiplekseren */}
      <AluSymbol {...sym("alu", { x: 1198, y: 510, w: 165, h: 235 })} />
      <MuxSymbol {...sym("amux", { x: 1110, y: 632, w: 48, h: 143 })} topp="0" bunn="1" />

      {/* Dataminnet og MemtoReg-multiplekseren */}
      <DmemSymbol {...sym("dmem", { x: 1420, y: 566, w: 204, h: 304 })} />
      <MuxSymbol {...sym("mmux", { x: 1681, y: 627, w: 48, h: 143 })} topp="1" bunn="0" />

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
