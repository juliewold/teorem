import { useState } from "react";
import { rolleFarge } from "./riscv";
import { rolleStil } from "./lec3-farger";
import { SimIntro } from "../shared/simulering";

// Minnekartet, stakken og heapen. Fargene følger fargeregelen i docs/standarder/tdt4160-pedagogisk-standard.md.

// ---- Minnekartet (figur 2.13) ----
// Adressene står til venstre, pekerne til høyre, og segmentene i midten. Ingen tekst går utenfor sin plass.

const KART_W = 720;
const SEG_X = 250;
const SEG_W = 300;

type Segment = { navn: string; tekst: string; y: number; h: number; fill: string; fg: string; kant: string; pil?: "ned" | "opp" };

const SEGMENTER: Segment[] = [
  { navn: "Stack", tekst: "Lokale variabler og stakkrammer", y: 40, h: 96, fill: rolleStil("rs2").bg, fg: rolleStil("rs2").tekst, kant: rolleStil("rs2").c, pil: "ned" },
  { navn: "Dynamiske data (heap)", tekst: "Lages under kjøring, for eksempel med malloc", y: 146, h: 74, fill: rolleStil("imm").bg, fg: rolleStil("imm").tekst, kant: rolleStil("imm").c, pil: "opp" },
  { navn: "Statiske data", tekst: "Globale variabler og konstanter", y: 230, h: 64, fill: rolleStil("rd").bg, fg: rolleStil("rd").tekst, kant: rolleStil("rd").c },
  { navn: "Tekst", tekst: "Maskinkoden til programmet", y: 304, h: 64, fill: rolleStil("opcode").bg, fg: rolleStil("opcode").tekst, kant: rolleStil("opcode").c },
  { navn: "Reservert", tekst: "Ikke brukt", y: 378, h: 48, fill: rolleStil("minne").bg, fg: rolleStil("minne").tekst, kant: rolleStil("minne").c },
];

// Adressene settes på grensene der de gjelder, med en kort strek til segmentet.
const GRENSER: Array<{ y: number; adresse: string; tekst: string; farge: string }> = [
  { y: 40, adresse: "0x0000 003F FFFF FFF0", tekst: "sp starter her", farge: rolleFarge("rs1") },
  { y: 294, adresse: "0x0000 0000 1000 0000", tekst: "start på statiske data", farge: rolleStil("minne").side },
  { y: 368, adresse: "0x0000 0000 0040 0000", tekst: "pc starter her", farge: rolleFarge("pc") },
];

export function MinneLab() {
  return (
    <figure className="t4160-minnefig">
      <svg viewBox={`0 0 ${KART_W} 462`} role="img" aria-label="Minnekartet i RISC-V. Stack øverst, heap over statiske data, deretter tekst og reservert område. Sp starter øverst i stakken, og pc starter nederst i tekstsegmentet.">
        {SEGMENTER.map(s => (
          <g key={s.navn}>
            <rect x={SEG_X} y={s.y} width={SEG_W} height={s.h} rx={10} style={{ fill: s.fill, stroke: s.kant }} strokeWidth={1.5} />
            <text x={SEG_X + SEG_W / 2} y={s.y + (s.h > 60 ? 28 : 22)} textAnchor="middle" fontWeight={600} style={{ fill: s.fg, fontSize: 15 }}>
              {s.navn}{s.pil === "ned" ? "  ↓" : s.pil === "opp" ? "  ↑" : ""}
            </text>
            <text x={SEG_X + SEG_W / 2} y={s.y + (s.h > 60 ? 50 : 38)} textAnchor="middle" style={{ fill: s.fg, fontSize: 13 }}>{s.tekst}</text>
          </g>
        ))}
        {GRENSER.map(g => (
          <g key={g.adresse}>
            <line x1={SEG_X - 14} y1={g.y} x2={SEG_X} y2={g.y} strokeWidth={2} style={{ stroke: g.farge }} />
            <text x={SEG_X - 22} y={g.y + 5} textAnchor="end" fontFamily="ui-monospace, monospace" className="t4160-svg-tekst" style={{ fontSize: 13 }}>{g.adresse}</text>
          </g>
        ))}
        <g>
          <line x1={SEG_X + SEG_W + 10} y1={40} x2={SEG_X + SEG_W + 40} y2={40} strokeWidth={2} style={{ stroke: rolleFarge("rs1") }} />
          <polygon points={`${SEG_X + SEG_W + 40},34 ${SEG_X + SEG_W + 48},40 ${SEG_X + SEG_W + 40},46`} style={{ fill: rolleFarge("rs1") }} />
          <text x={SEG_X + SEG_W + 56} y={37} fontWeight={600} style={{ fill: "var(--fg)", fontSize: 14 }}>sp (x2)</text>
          <text x={SEG_X + SEG_W + 56} y={55} className="t4160-svg-tekst" style={{ fontSize: 12 }}>starter øverst</text>
        </g>
        <g>
          <line x1={SEG_X + SEG_W + 10} y1={368} x2={SEG_X + SEG_W + 40} y2={368} strokeWidth={2} style={{ stroke: rolleFarge("pc") }} />
          <polygon points={`${SEG_X + SEG_W + 40},362 ${SEG_X + SEG_W + 48},368 ${SEG_X + SEG_W + 40},374`} style={{ fill: rolleFarge("pc") }} />
          <text x={SEG_X + SEG_W + 56} y={365} fontWeight={600} style={{ fill: "var(--fg)", fontSize: 14 }}>pc</text>
          <text x={SEG_X + SEG_W + 56} y={383} className="t4160-svg-tekst" style={{ fontSize: 12 }}>starter i tekst</text>
        </g>
        <text x={SEG_X} y={450} className="t4160-svg-tekst" style={{ fontSize: 12 }}>Adressene er 64-bit, som i læreboka. I RV32 er de 32-bit.</text>
      </svg>
    </figure>
  );
}

// ---- Stakken, steg for steg ----
// Verdiene er de samme som i programmet «Funksjonskall med stakk»: sp = 256, ra = 12, s0 = 0 før kallet.

type Celle = "ledig" | "reservert" | "skrevet" | "gammel";
type Pil = { fra: "ra" | "s0" | number; til: "ra" | "s0" | number; farge: string };
type StakkSteg = {
  tittel: string;
  tekst: string;
  sp: number;
  celler: Record<number, { status: Celle; verdi?: number; navn?: string }>;
  regs: { ra: number; s0: number; ra_farge?: string; s0_farge?: string };
  piler?: Pil[];
};

const ADRESSER = [256, 252, 248];
const RAD_Y: Record<number, number> = { 256: 40, 252: 124, 248: 208 };
const STAKK_STEG: StakkSteg[] = [
  {
    tittel: "Funksjonen er kalt",
    tekst: "jal har lagret returadressen i ra. sp er 256, og ingen ord er brukt på stakken ennå.",
    sp: 256,
    celler: { 256: { status: "ledig" }, 252: { status: "ledig" }, 248: { status: "ledig" } },
    regs: { ra: 12, s0: 0 },
  },
  {
    tittel: "Reserver plass",
    tekst: "addi sp, sp, −8 flytter sp 8 byte ned. To ord er reservert, men ingen verdi er skrevet ennå.",
    sp: 248,
    celler: { 256: { status: "ledig" }, 252: { status: "reservert" }, 248: { status: "reservert" } },
    regs: { ra: 12, s0: 0 },
  },
  {
    tittel: "Lagre ra",
    tekst: "sw ra, 4(sp) skriver ra til adressen sp + 4 = 252.",
    sp: 248,
    celler: { 256: { status: "ledig" }, 252: { status: "skrevet", verdi: 12, navn: "ra" }, 248: { status: "reservert" } },
    regs: { ra: 12, s0: 0, ra_farge: rolleFarge("rs2") },
    piler: [{ fra: "ra", til: 252, farge: rolleFarge("rs2") }],
  },
  {
    tittel: "Lagre s0",
    tekst: "sw s0, 0(sp) skriver s0 til adressen sp + 0 = 248.",
    sp: 248,
    celler: { 256: { status: "ledig" }, 252: { status: "skrevet", verdi: 12, navn: "ra" }, 248: { status: "skrevet", verdi: 0, navn: "s0" } },
    regs: { ra: 12, s0: 0, s0_farge: rolleFarge("rs2") },
    piler: [{ fra: "s0", til: 248, farge: rolleFarge("rs2") }],
  },
  {
    tittel: "Hent tilbake",
    tekst: "lw s0, 0(sp) og lw ra, 4(sp) leser verdiene tilbake. Lastingen bruker rd-fargen, og minnet endres ikke.",
    sp: 248,
    celler: { 256: { status: "ledig" }, 252: { status: "skrevet", verdi: 12, navn: "ra" }, 248: { status: "skrevet", verdi: 0, navn: "s0" } },
    regs: { ra: 12, s0: 0, ra_farge: rolleFarge("rd"), s0_farge: rolleFarge("rd") },
    piler: [{ fra: 248, til: "s0", farge: rolleFarge("rd") }, { fra: 252, til: "ra", farge: rolleFarge("rd") }],
  },
  {
    tittel: "Frigi plassen",
    tekst: "addi sp, sp, 8 flytter sp tilbake til 256. Verdiene ligger igjen i minnet, men ingen bruker dem lenger.",
    sp: 256,
    celler: { 256: { status: "ledig" }, 252: { status: "gammel", verdi: 12, navn: "ra" }, 248: { status: "gammel", verdi: 0, navn: "s0" } },
    regs: { ra: 12, s0: 0 },
  },
];

function cellePosisjon(adr: number) {
  return { x: 170, y: RAD_Y[adr], w: 230, h: 64 };
}

export function StakkSteg() {
  const [steg, setSteg] = useState(0);
  const s = STAKK_STEG[steg];
  const regY = { ra: 40, s0: 124 };
  return (
    <section className="t4160-lab" aria-label="Stakken steg for steg">
      <SimIntro eksempel={"Et funksjonskall lagrer ra og s0 på stakken, og henter dem tilbake før retur."} gitt={"Prosedyren fra forelesningen, med startverdier i registrene. Egne verdier, ikke eksamensoppgave."} finn={"Hvor sp peker, og hva som ligger på stakken i hvert steg."} />
      <div className="t4160-lab-steg">
        <span className="t4160-lab-teller">Steg {steg + 1} av {STAKK_STEG.length}</span>
        <h4 className="t4160-lab-tittel">{s.tittel}</h4>
      </div>
      <p className="t4160-lab-tekst">{s.tekst}</p>

      <figure className="t4160-minnefig">
        <svg viewBox="0 0 720 290" role="img" aria-label={`Stakken: sp er ${s.sp}. ${ADRESSER.map(a => `adresse ${a}: ${s.celler[a].status}`).join(", ")}.`}>
          {ADRESSER.map(a => {
            const c = cellePosisjon(a);
            const cel = s.celler[a];
            const erSp = a === s.sp;
            const fill = cel.status === "skrevet" ? rolleStil("rs2").bg : cel.status === "reservert" ? "var(--bg)" : cel.status === "gammel" ? "var(--bg)" : "var(--surface)";
            const tekstFarge = cel.status === "skrevet" ? rolleStil("rs2").tekst : "var(--fg)";
            const kant = cel.status === "gammel" ? "var(--muted)" : cel.status === "ledig" ? "var(--line)" : rolleStil("minne").side;
            return (
              <g key={a}>
                <text x={158} y={c.y + 38} textAnchor="end" fontFamily="ui-monospace, monospace" className="t4160-svg-tekst" style={{ fontSize: 15 }}>{a}</text>
                <rect x={c.x} y={c.y} width={c.w} height={c.h} rx={10} style={{ fill, stroke: kant }} strokeWidth={cel.status === "gammel" ? 1.5 : 2} strokeDasharray={cel.status === "ledig" || cel.status === "gammel" ? "5 4" : undefined} />
                <text x={c.x + c.w / 2} y={c.y + 38} textAnchor="middle" fontWeight={600} style={{ fill: tekstFarge, fontSize: 15 }}>
                  {cel.status === "ledig" ? (a === 256 ? "sp startet her" : "ledig") : cel.status === "reservert" ? "reservert" : `${cel.navn} = ${cel.verdi}`}
                </text>
                {erSp && (
                  <g>
                    <rect x={14} y={c.y + 16} width={92} height={32} rx={16} style={{ fill: rolleStil("rs1").bg, stroke: rolleStil("rs1").c }} strokeWidth={1.5} />
                    <text x={60} y={c.y + 37} textAnchor="middle" fontWeight={600} style={{ fill: rolleStil("rs1").tekst, fontSize: 14 }}>sp</text>
                  </g>
                )}
              </g>
            );
          })}
          <g>
            <rect x={470} y={regY.ra} width={230} height={64} rx={10} strokeWidth={s.regs.ra_farge ? 3 : 1.5} style={{ fill: "var(--surface)", stroke: s.regs.ra_farge ?? "var(--muted)" }} />
            <text x={486} y={regY.ra + 26} fontWeight={600} style={{ fill: "var(--fg)", fontSize: 14 }}>ra (x1)</text>
            <text x={486} y={regY.ra + 48} fontFamily="ui-monospace, monospace" style={{ fill: "var(--fg)", fontSize: 15 }}>{s.regs.ra}</text>
          </g>
          <g>
            <rect x={470} y={regY.s0} width={230} height={64} rx={10} strokeWidth={s.regs.s0_farge ? 3 : 1.5} style={{ fill: "var(--surface)", stroke: s.regs.s0_farge ?? "var(--muted)" }} />
            <text x={486} y={regY.s0 + 26} fontWeight={600} style={{ fill: "var(--fg)", fontSize: 14 }}>s0 (x8)</text>
            <text x={486} y={regY.s0 + 48} fontFamily="ui-monospace, monospace" style={{ fill: "var(--fg)", fontSize: 15 }}>{s.regs.s0}</text>
          </g>
          {(s.piler ?? []).map((p, n) => {
            const fraY = p.fra === "ra" ? regY.ra + 32 : p.fra === "s0" ? regY.s0 + 32 : RAD_Y[p.fra as number] + 32;
            const tilY = p.til === "ra" ? regY.ra + 32 : p.til === "s0" ? regY.s0 + 32 : RAD_Y[p.til as number] + 32;
            const fraX = typeof p.fra === "number" ? cellePosisjon(p.fra).x + cellePosisjon(p.fra).w : 470;
            const tilX = typeof p.til === "number" ? cellePosisjon(p.til).x + cellePosisjon(p.til).w : 470;
            const mx = (fraX + tilX) / 2;
            return (
              <g key={n}>
                <path d={`M ${fraX} ${fraY} C ${mx} ${fraY}, ${mx} ${tilY}, ${tilX} ${tilY}`} fill="none" strokeWidth={3} style={{ stroke: p.farge }} />
                <circle cx={tilX} cy={tilY} r={5} style={{ fill: p.farge }} />
              </g>
            );
          })}
        </svg>
      </figure>

      <div className="t4160-lab-kontroll">
        <button type="button" onClick={() => setSteg(n => Math.max(0, n - 1))} disabled={steg === 0}>Forrige</button>
        <button type="button" className="is-primær" onClick={() => setSteg(n => Math.min(STAKK_STEG.length - 1, n + 1))} disabled={steg === STAKK_STEG.length - 1}>Neste</button>
        <button type="button" onClick={() => setSteg(0)} disabled={steg === 0}>Nullstill</button>
      </div>
    </section>
  );
}
