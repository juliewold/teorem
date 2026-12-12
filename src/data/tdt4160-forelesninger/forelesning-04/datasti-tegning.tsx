import type { ReactNode } from "react";
import { rolleFarge } from "../forelesning-03/riscv";
import { rolleStil, type Rolle } from "../forelesning-03/lec3-farger";
import { KOMP, VEI, VIEWBOX } from "./datasti-data";
import { AddSymbol, AluControlSymbol, AluSymbol, DmemSymbol, ImemSymbol, ImmGenSymbol, MuxSymbol, PcSymbol, RegSymbol, type Boks } from "./datasti-symboler";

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
};

const aluSignal = (s: number | string) => (s === 1 ? "1" : s === 0 ? "0" : String(s));

// Aktive komponenter har pastellfarge og kant i rollefargen. Inaktive har grå kant og nedtonet flate.
export function DatastiTegning({ komp, veier, aria, kompTekst = [], signaler = [], verdier = [], tillegg }: TegningProps) {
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

  // Symbolet for en komponent, med aktiv tilstand og rolle fra datadelen.
  const sym = (id: string, b: Boks) => ({ ...b, aktiv: komp.has(id), rolle: KOMP[id].rolle });

  const ellipse = (id: string, cx: number, cy: number, rx: number, ry: number) => {
    const st = kompStil(id);
    return <ellipse key={id} cx={cx} cy={cy} rx={rx} ry={ry} fill={st.fill} stroke={st.stroke} strokeWidth={komp.has(id) ? 2.6 : 1.8} opacity={st.op} />;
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
      {Object.keys(VEI).map(veiEl)}

      {/* PC, instruksjonsminnet og PC + 4 */}
      <PcSymbol {...sym("pc", { x: 255, y: 625, w: 37, h: 120 })} />
      <ImemSymbol {...sym("imem", { x: 322, y: 660, w: 116, h: 168 })} />
      <AddSymbol {...sym("add4", { x: 378, y: 260, w: 67, h: 155 })} />
      <text x={332} y={392} textAnchor="start" style={{ fill: "var(--fg)", fontSize: 18 }}>4</text>

      {/* Registerfila */}
      <RegSymbol {...sym("regs", { x: 665, y: 645, w: 157, h: 223 })} />

      {/* Kontrollenheten, Imm Gen og ALU-kontroll */}
      {ellipse("ctrl", 655, 532, 37, 102)}
      <text x={655} y={538} textAnchor="middle" style={{ fill: komp.has("ctrl") ? kompStil("ctrl").tekst : "var(--fg)", fontSize: 19, fontWeight: 700, opacity: komp.has("ctrl") ? 1 : 0.7 }}>Control</text>
      <ImmGenSymbol {...sym("immgen", { x: 708, y: 883, w: 74, h: 114 })} />
      <AluControlSymbol {...sym("actrl", { x: 893, y: 895, w: 76, h: 110 })} />

      {/* ALU og ALUSrc-multiplekseren */}
      <AluSymbol {...sym("alu", { x: 935, y: 680, w: 108, h: 152 })} />
      <MuxSymbol {...sym("amux", { x: 878, y: 760, w: 33, h: 92 })} topp="0" bunn="1" />

      {/* Dataminnet */}
      <DmemSymbol {...sym("dmem", { x: 1080, y: 715, w: 133, h: 200 })} />

      {/* MemtoReg-multiplekseren, PCSrc-multiplekseren og AND-porten */}
      <MuxSymbol {...sym("mmux", { x: 1250, y: 757, w: 33, h: 95 })} topp="1" bunn="0" />
      <MuxSymbol {...sym("pcmux", { x: 1115, y: 275, w: 33, h: 125 })} topp="0" bunn="1" />
      <text x={1131} y={262} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 16, fontWeight: 700 }}>PCSrc</text>
      <path key="and" d="M1073 435 H1093 A27 27.5 0 0 1 1093 490 H1073 Z" fill={kompStil("and").fill} stroke={kompStil("and").stroke} strokeWidth={komp.has("and") ? 2.6 : 1.8} opacity={kompStil("and").op} />
      <text x={1100} y={466} textAnchor="middle" style={{ fill: komp.has("and") ? kompStil("and").tekst : "var(--fg)", fontSize: 18, fontWeight: 700, opacity: komp.has("and") ? 1 : 0.7 }}>&amp;</text>

      {/* Branch-adderen (PC + imm) */}
      <AddSymbol {...sym("bradd", { x: 953, y: 310, w: 107, h: 148 })} sum />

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
      {signaler.map(s => {
        const aktiv = s.vei !== undefined && veier.has(s.vei);
        return (
          <text key={s.navn} x={s.x} y={s.y} textAnchor="start" style={{ fill: aktiv ? rolleFarge("opcode") : "var(--muted)", fontSize: 15, fontWeight: aktiv ? 700 : 400, paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 4 }}>
            {s.navn} {aluSignal(s.v)}
          </text>
        );
      })}

      {/* Feltene fra instruksjonen og konstanten */}
      <text x={462} y={518} textAnchor="start" style={{ fill: "var(--fg)", fontSize: 15 }}>Instruction [6-0]</text>
      <text x={468} y={662} textAnchor="start" style={{ fill: "var(--fg)", fontSize: 15 }}>Instruction [19-15]</text>
      <text x={468} y={710} textAnchor="start" style={{ fill: "var(--fg)", fontSize: 15 }}>Instruction [24-20]</text>
      <text x={468} y={776} textAnchor="start" style={{ fill: "var(--fg)", fontSize: 15 }}>Instruction [11-7]</text>
      <text x={468} y={930} textAnchor="start" style={{ fill: "var(--fg)", fontSize: 15 }}>Instruction [31-0]</text>
      <text x={645} y={1030} textAnchor="start" style={{ fill: "var(--fg)", fontSize: 15 }}>Instruction [30,14-12]</text>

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

// Valget mellom de to visningene. Den første er figur 4.21 med kontrollenheten, den andre er figur 4.19 uten.
export type Visning = "med" | "uten";
export function VisningsValg({ visning, onEndre }: { visning: Visning; onEndre: (v: Visning) => void }) {
  return (
    <div className="t4160-datasti-velg" role="group" aria-label="Velg visning av datastien">
      <button type="button" className={`t4160-knapp${visning === "med" ? " is-aktiv" : ""}`} aria-pressed={visning === "med"} onClick={() => onEndre("med")}>Med kontrollenhet</button>
      <button type="button" className={`t4160-knapp${visning === "uten" ? " is-aktiv" : ""}`} aria-pressed={visning === "uten"} onClick={() => onEndre("uten")}>Uten kontrollenhet</button>
    </div>
  );
}
