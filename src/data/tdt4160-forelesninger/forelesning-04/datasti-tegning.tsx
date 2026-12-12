import type { ReactNode } from "react";
import { rolleFarge } from "../forelesning-03/riscv";
import { rolleStil, type Rolle } from "../forelesning-03/lec3-farger";
import { KONTROLL_KOMP, KONTROLL_VEI, KOMP, VEI, VIEWBOX } from "./datasti-data";

// Den komplette enkeltsykel-datastien, tegnet etter figur 4.21 i læreboken (side 277).
// Komponentene og ledningene står på samme koordinater som i originalen, og tegningen brukes både i
// forelesning 4 (steg for steg) og i forelesning 6 (kritisk sti). Teksten og det som er aktivt, bestemmer hver bruker selv.
// Tekst som står under komponentnavnet eller ved en komponent, for eksempel verdier eller latenser.
export type KompTekst = { x: number; y: number; linjer: string[]; farge?: string; storrelse?: number };

// Kontrollsignal-etiketter ved ledningene. Etiketten viser verdien, og er uthevet når ledningen er aktiv.
export type Etikett = { navn: string; x: number; y: number; v: string | number; vei?: string };

// Verdier som står ved en ledning, for eksempel registerverdier eller ALU-resultatet.
export type VerdiTekst = { x: number; y: number; anchor: "start" | "end" | "middle"; rolle: Rolle; tekst: string };

export type TegningProps = {
  komp: Set<string>;
  veier: Set<string>;
  aria: string;
  kompTekst?: KompTekst[];
  signaler?: Etikett[];
  verdier?: VerdiTekst[];
  tillegg?: ReactNode;
  // Når false, skjules kontrollenheten, ALU-kontrollen, AND-porten, kontrolledningene og signalverdiene.
  // Geometrien er den samme, så den forenklede figuren er den samme tegningen med færre deler.
  visKontroll?: boolean;
};

const aluSignal = (s: number | string) => (s === 1 ? "1" : s === 0 ? "0" : String(s));

// Aktive komponenter har pastellfarge og kant i rollefargen. Inaktive har grå kant og nedtonet flate.
export function DatastiTegning({ komp: aktivKomp, veier: aktivVei, aria, kompTekst = [], signaler = [], verdier = [], tillegg, visKontroll = true }: TegningProps) {
  // Skjulte kontrolldeler er også inaktive, så de ikke blir stående igjen som aktive i figuren.
  const komp = visKontroll ? aktivKomp : new Set(Array.from(aktivKomp).filter(id => !KONTROLL_KOMP.has(id)));
  const veier = visKontroll ? aktivVei : new Set(Array.from(aktivVei).filter(id => !KONTROLL_VEI.has(id)));
  const kompStil = (id: string) => {
    const c = KOMP[id];
    if (!komp.has(id)) return { fill: "var(--surface)", stroke: "var(--muted)", tekst: "var(--muted)", op: 0.5 };
    const s = rolleStil(c.rolle);
    return { fill: s.bg, stroke: s.c, tekst: s.tekst, op: 1 };
  };
  const veiFarge = (id: string) => {
    const v = VEI[id];
    if (!veier.has(id)) return { stroke: "var(--muted)", op: 0.4 };
    return { stroke: rolleFarge(v.rolle), op: 1 };
  };
  const veiMarker = (id: string) => (veier.has(id) ? `url(#pil-${VEI[id].rolle})` : "url(#pil-inaktiv)");

  // Tekst inne i en komponent. Den første linjen er navnet.
  const tekst = (id: string, x: number, y: number, linje: string, opts: { size?: number; bold?: boolean; anchor?: "start" | "middle" | "end" } = {}) => {
    const st = kompStil(id);
    return (
      <text key={`${id}-${x}-${y}-${linje}`} x={x} y={y} textAnchor={opts.anchor ?? "middle"} style={{ fill: komp.has(id) ? st.tekst : "var(--fg)", fontSize: opts.size ?? 20, fontWeight: opts.bold ? 700 : 400, opacity: komp.has(id) ? 1 : 0.7 }}>
        {linje}
      </text>
    );
  };

  const ellipse = (id: string, cx: number, cy: number, rx: number, ry: number) => {
    const st = kompStil(id);
    return <ellipse key={id} cx={cx} cy={cy} rx={rx} ry={ry} fill={st.fill} stroke={st.stroke} strokeWidth={komp.has(id) ? 2.6 : 1.8} opacity={st.op} />;
  };
  const rekt = (id: string, x: number, y: number, w: number, h: number) => {
    const st = kompStil(id);
    return <rect key={id} x={x} y={y} width={w} height={h} rx={3} fill={st.fill} stroke={st.stroke} strokeWidth={komp.has(id) ? 2.6 : 1.8} opacity={st.op} />;
  };
  const trapes = (id: string, punkter: string) => {
    const st = kompStil(id);
    return <polygon key={id} points={punkter} fill={st.fill} stroke={st.stroke} strokeWidth={komp.has(id) ? 2.6 : 1.8} opacity={st.op} />;
  };
  // Multipleksere: avrundet rektangel med 0 og 1 inngang, og M u x i midten, som i læreboken.
  const mux = (id: string, x: number, y: number, h: number, labelTopp: string, labelBunn: string) => {
    const st = kompStil(id);
    return (
      <g key={id}>
        <rect x={x} y={y} width={33} height={h} rx={16} fill={st.fill} stroke={st.stroke} strokeWidth={komp.has(id) ? 2.6 : 1.8} opacity={st.op} />
        <text x={x + 16.5} y={y + 19} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 16, fontWeight: 700 }}>{labelTopp}</text>
        <text x={x + 16.5} y={y + h - 8} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 16, fontWeight: 700 }}>{labelBunn}</text>
        {["M", "u", "x"].map((b, i) => (
          <text key={b} x={x + 16.5} y={y + h / 2 - 15 + i * 15} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 700 }}>{b}</text>
        ))}
      </g>
    );
  };

  const veiEl = (id: string) => {
    const v = VEI[id];
    const f = veiFarge(id);
    const aktiv = veier.has(id);
    return (
      <path
        key={id}
        d={v.d}
        fill="none"
        stroke={f.stroke}
        strokeWidth={aktiv ? (v.tykk ? 6 : 3.4) : 2}
        opacity={f.op}
        markerEnd={veiMarker(id)}
      />
    );
  };

  return (
    <svg viewBox={VIEWBOX} role="img" aria-label={aria} className="t4160-datasti-svg">
      <defs>
        {(["pc", "opcode", "rs1", "rs2", "rd", "imm", "funct3", "minne"] as Rolle[]).map(r => (
          <marker key={r} id={`pil-${r}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" style={{ fill: rolleFarge(r) }} />
          </marker>
        ))}
        <marker id="pil-inaktiv" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--line)" />
        </marker>
      </defs>

      {/* Ledningene først, slik at komponentene ligger over dem */}
      {Object.keys(VEI).filter(id => visKontroll || !KONTROLL_VEI.has(id)).map(veiEl)}

      {/* PC og instruksjonsminnet */}
      {rekt("pc", 255, 625, 37, 120)}
      {tekst("pc", 273, 692, "PC", { bold: true, size: 21 })}
      {rekt("imem", 322, 660, 116, 168)}
      {tekst("imem", 330, 680, "Read", { anchor: "start", size: 17 })}
      {tekst("imem", 330, 700, "address", { anchor: "start", size: 17 })}
      {tekst("imem", 428, 748, "Instruction", { anchor: "end", size: 17 })}
      {tekst("imem", 428, 768, "[31-0]", { anchor: "end", size: 17 })}
      {tekst("imem", 330, 802, "Instruction", { anchor: "start", size: 18, bold: true })}
      {tekst("imem", 330, 822, "memory", { anchor: "start", size: 18, bold: true })}

      {/* PC + 4 og konstanten 4 */}
      {trapes("add4", "378,260 445,298 445,377 378,415 395,338")}
      {tekst("add4", 412, 346, "Add", { bold: true, size: 20 })}
      {tekst("add4", 332, 392, "4", { anchor: "start", size: 18 })}

      {/* Registerfila */}
      {rekt("regs", 665, 645, 157, 223)}
      {tekst("regs", 675, 670, "Read", { anchor: "start", size: 17 })}
      {tekst("regs", 675, 688, "register 1", { anchor: "start", size: 17 })}
      {tekst("regs", 675, 723, "Read", { anchor: "start", size: 17 })}
      {tekst("regs", 675, 741, "register 2", { anchor: "start", size: 17 })}
      {tekst("regs", 675, 776, "Write", { anchor: "start", size: 17 })}
      {tekst("regs", 675, 794, "register", { anchor: "start", size: 17 })}
      {tekst("regs", 675, 833, "Write", { anchor: "start", size: 17 })}
      {tekst("regs", 675, 851, "data", { anchor: "start", size: 17 })}
      {tekst("regs", 812, 684, "Read", { anchor: "end", size: 17 })}
      {tekst("regs", 812, 702, "data 1", { anchor: "end", size: 17 })}
      {tekst("regs", 812, 764, "Read", { anchor: "end", size: 17 })}
      {tekst("regs", 812, 782, "data 2", { anchor: "end", size: 17 })}
      {tekst("regs", 770, 858, "Registers", { bold: true, size: 18 })}

      {/* Kontrollenheten, Imm Gen og ALU-kontroll */}
      {visKontroll && (
        <>
          {ellipse("ctrl", 655, 532, 37, 102)}
          {tekst("ctrl", 655, 538, "Control", { bold: true, size: 19 })}
        </>
      )}
      {ellipse("immgen", 745, 940, 37, 57)}
      {tekst("immgen", 745, 936, "Imm", { bold: true, size: 19 })}
      {tekst("immgen", 745, 956, "Gen", { bold: true, size: 19 })}
      {visKontroll && (
        <>
          {ellipse("actrl", 931, 950, 38, 55)}
          {tekst("actrl", 931, 944, "ALU", { bold: true, size: 19 })}
          {tekst("actrl", 931, 966, "control", { bold: true, size: 19 })}
        </>
      )}

      {/* ALU og ALUSrc-multiplekseren */}
      {trapes("alu", "935,680 1043,722 1043,790 935,832")}
      {tekst("alu", 968, 762, "ALU", { bold: true, size: 20 })}
      {tekst("alu", 1036, 728, "Zero", { anchor: "end", size: 15 })}
      {tekst("alu", 1036, 752, "ALU", { anchor: "end", size: 15 })}
      {tekst("alu", 1036, 770, "result", { anchor: "end", size: 15 })}
      {mux("amux", 878, 760, 92, "0", "1")}

      {/* Dataminnet */}
      {rekt("dmem", 1080, 715, 133, 200)}
      {tekst("dmem", 1088, 772, "Address", { anchor: "start", size: 17 })}
      {tekst("dmem", 1205, 766, "Read", { anchor: "end", size: 17 })}
      {tekst("dmem", 1205, 784, "data", { anchor: "end", size: 17 })}
      {tekst("dmem", 1088, 872, "Write", { anchor: "start", size: 17 })}
      {tekst("dmem", 1088, 890, "data", { anchor: "start", size: 17 })}
      {tekst("dmem", 1172, 852, "Data", { bold: true, size: 18 })}
      {tekst("dmem", 1172, 872, "memory", { bold: true, size: 18 })}

      {/* MemtoReg-multiplekseren, PCSrc-multiplekseren og AND-porten */}
      {mux("mmux", 1250, 757, 95, "1", "0")}
      {mux("pcmux", 1115, 275, 125, "0", "1")}
      {tekst("pcmux", 1131, 262, "PCSrc", { size: 16, bold: true })}
      {visKontroll && (
        <>
          <path key="and" d="M1073 435 H1093 A27 27.5 0 0 1 1093 490 H1073 Z" fill={kompStil("and").fill} stroke={kompStil("and").stroke} strokeWidth={komp.has("and") ? 2.6 : 1.8} opacity={kompStil("and").op} />
          {tekst("and", 1100, 466, "&", { size: 18, bold: true })}
        </>
      )}

      {/* Branch-adderen (PC + imm) */}
      {trapes("bradd", "953,310 1060,345 1060,420 953,458 970,384")}
      {tekst("bradd", 987, 392, "Add", { bold: true, size: 20 })}
      {tekst("bradd", 1037, 388, "Sum", { size: 16 })}

      {/* Tekst inne i komponentene og ved dem, for eksempel verdier eller latenser */}
      {kompTekst.map((t, i) => (
        <g key={`kt-${i}`}>
          {t.linjer.map((l, j) => (
            <text key={j} x={t.x} y={t.y + j * (t.storrelse ?? 16) * 1.2} textAnchor="middle" style={{ fill: t.farge ?? "var(--fg)", fontSize: t.storrelse ?? 16, fontWeight: 600, paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 3 }}>
              {l}
            </text>
          ))}
        </g>
      ))}

      {/* Kontrollsignalene: etikett med verdi ved hver ledning */}
      {visKontroll && signaler.map(s => {
        const aktiv = s.vei !== undefined && veier.has(s.vei);
        return (
          <text key={s.navn} x={s.x} y={s.y} textAnchor="start" style={{ fill: aktiv ? rolleFarge("opcode") : "var(--muted)", fontSize: 15, fontWeight: aktiv ? 700 : 400, paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 4 }}>
            {s.navn} {aluSignal(s.v)}
          </text>
        );
      })}

      {/* Feltene fra instruksjonen og konstanten */}
      {visKontroll && <text x={462} y={518} textAnchor="start" style={{ fill: "var(--fg)", fontSize: 15 }}>Instruction [6-0]</text>}
      <text x={468} y={662} textAnchor="start" style={{ fill: "var(--fg)", fontSize: 15 }}>Instruction [19-15]</text>
      <text x={468} y={710} textAnchor="start" style={{ fill: "var(--fg)", fontSize: 15 }}>Instruction [24-20]</text>
      <text x={468} y={776} textAnchor="start" style={{ fill: "var(--fg)", fontSize: 15 }}>Instruction [11-7]</text>
      <text x={468} y={930} textAnchor="start" style={{ fill: "var(--fg)", fontSize: 15 }}>Instruction [31-0]</text>
      {visKontroll && <text x={645} y={1030} textAnchor="start" style={{ fill: "var(--fg)", fontSize: 15 }}>Instruction [30,14-12]</text>}

      {/* Verdier og merker som hører til ledningene */}
      {verdier.map((v, i) => (
        <text key={`v-${i}`} x={v.x} y={v.y} textAnchor={v.anchor} style={{ fill: rolleFarge(v.rolle), fontSize: 16, fontWeight: 700, paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 4 }}>
          {v.tekst}
        </text>
      ))}

      {tillegg}
    </svg>
  );
}

// Avkrysning som viser eller skjuler kontrolldelene. Den forenklede figuren er den samme tegningen uten dem.
export function KontrollBryter({ vis, onEndre }: { vis: boolean; onEndre: (v: boolean) => void }) {
  return (
    <label className="t4160-datasti-bryter">
      <input type="checkbox" checked={vis} onChange={e => onEndre(e.target.checked)} />
      Vis kontrollenheten og kontrollsignalene
    </label>
  );
}
