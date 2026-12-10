import { rolleStil } from "../forelesning-03/lec3-farger";
import { KONTROLLORD, aluKontroll, type AluOp, type Gruppe, type Kontrollord, type Signal } from "./datasti";

// Visuelle forklaringer for forelesning 4. Fargene er rollefargene fra forelesning 3, slik at samme rolle har samme farge
// i kontrollordet, i multiplekserne og i datastien. Figurene erstatter tabellene og listene i temaene.

const INK = "var(--fg)";
const MUTED = "var(--muted)";
const LINE = "var(--line)";
const PANEL = "var(--surface)";

// Kontrollordet for hver gruppe som en rad med lamper. Lys = 1, mørk = 0, og stiplet = X (don't care).
const SIGNALER: Array<keyof Kontrollord> = ["Branch", "MemRead", "MemtoReg", "ALUOp", "MemWrite", "ALUSrc", "RegWrite"];
const GRUPPER: Array<{ gruppe: Gruppe; navn: string; opcode: string }> = [
  { gruppe: "R", navn: "add, sub, and, or", opcode: "0110011" },
  { gruppe: "lw", navn: "lw", opcode: "0000011" },
  { gruppe: "sw", navn: "sw", opcode: "0100011" },
  { gruppe: "beq", navn: "beq", opcode: "1100011" },
];

export function FigurKontrollord() {
  const cella = 70;
  const x0 = 170;
  const rad = 56;
  const hoyde = 40 + GRUPPER.length * rad + 40;
  const bredde = x0 + SIGNALER.length * cella + 12;
  return (
    <svg viewBox={`0 0 ${bredde} ${hoyde}`} role="img" aria-label="Kontrollordet for R-type, lw, sw og beq. Lys betyr 1, mørk betyr 0, og stiplet betyr X, som er don’t care." className="t4160-figur" style={{ width: "100%", maxWidth: bredde, height: "auto", display: "block" }}>
      <title>Kontrollord per instruksjonstype</title>
      {SIGNALER.map((s, i) => (
        <text key={s} x={x0 + i * cella + cella / 2} y={24} textAnchor="middle" fontSize={11} fontWeight={650} style={{ fill: INK }}>{s}</text>
      ))}
      {GRUPPER.map((g, r) => {
        const y = 40 + r * rad;
        return (
          <g key={g.gruppe}>
            <text x={12} y={y + 20} fontSize={13} fontWeight={700} style={{ fill: INK }}>{g.navn}</text>
            <text x={12} y={y + 37} fontSize={11} style={{ fill: MUTED }}>{g.opcode}</text>
            {SIGNALER.map((s, i) => {
              const v = KONTROLLORD[g.gruppe][s] as Signal | string;
              const cx = x0 + i * cella + cella / 2;
              if (v === "X") {
                return (
                  <g key={s}>
                    <rect x={cx - 17} y={y + 6} width={34} height={28} rx={6} fill="none" stroke={MUTED} strokeWidth={1.2} strokeDasharray="4 3" />
                    <text x={cx} y={y + 25} textAnchor="middle" fontSize={13} style={{ fill: MUTED }}>X</text>
                  </g>
                );
              }
              const aktiv = v === 1 || v === "1";
              const stil = aktiv ? rolleStil("opcode") : { bg: PANEL, tekst: MUTED, c: LINE, side: MUTED };
              return (
                <g key={s}>
                  <rect x={cx - 17} y={y + 6} width={34} height={28} rx={6} fill={stil.bg} stroke={stil.c} strokeWidth={aktiv ? 1.6 : 1} />
                  <text x={cx} y={y + 25} textAnchor="middle" fontSize={13} fontWeight={700} style={{ fill: stil.tekst }}>{String(v)}</text>
                </g>
              );
            })}
          </g>
        );
      })}
      <text x={12} y={hoyde - 14} fontSize={12} style={{ fill: MUTED }}>Lys = 1, mørk = 0, stiplet = X (verdien brukes ikke)</text>
    </svg>
  );
}

// ALU control: ALUOp og funct-feltene gir operasjonen. Hver rad er én instruksjon, fra ALUOp til operasjonen i ALUen.
const ALU_RADER: Array<{ instr: string; aluOp: AluOp; funct7?: number; funct3?: number }> = [
  { instr: "lw, sw", aluOp: "00" },
  { instr: "beq", aluOp: "01" },
  { instr: "add", aluOp: "10", funct7: 0b0000000, funct3: 0b000 },
  { instr: "sub", aluOp: "10", funct7: 0b0100000, funct3: 0b000 },
  { instr: "and", aluOp: "10", funct7: 0b0000000, funct3: 0b111 },
  { instr: "or", aluOp: "10", funct7: 0b0000000, funct3: 0b110 },
];

const OPERASJON: Record<string, string> = { add: "add", subtract: "subtract", AND: "AND", OR: "OR" };

export function FigurAluKontroll() {
  const rad = 44;
  const hoyde = 36 + ALU_RADER.length * rad + 14;
  const felt = [
    { x: 6, b: 92 },
    { x: 124, b: 74 },
    { x: 224, b: 90 },
    { x: 340, b: 90 },
    { x: 456, b: 152 },
  ];
  return (
    <svg viewBox={`0 0 620 ${hoyde}`} role="img" aria-label="ALU control: for lw og sw er ALUOp 00, og operasjonen er add. For beq er ALUOp 01, og operasjonen er subtraksjon. For R-type gir funct7 og funct3 operasjonen." className="t4160-figur" style={{ width: "100%", maxWidth: 620, height: "auto", display: "block" }}>
      <title>ALU control</title>
      {["Instruksjon", "ALUOp", "funct7", "funct3", "Operasjon i ALUen"].map((t, i) => (
        <text key={t} x={felt[i].x + felt[i].b / 2} y={22} textAnchor="middle" fontSize={11} fontWeight={650} style={{ fill: MUTED }}>{t}</text>
      ))}
      {ALU_RADER.map((r, n) => {
        const y = 36 + n * rad;
        const k = aluKontroll(r.aluOp, r.funct7 ?? 0, r.funct3 ?? 0);
        const cellor = [
          { t: r.instr, rolle: "minne" },
          { t: r.aluOp, rolle: "opcode" },
          { t: r.funct7 === undefined ? "X" : r.funct7.toString(2).padStart(7, "0"), rolle: "funct7" },
          { t: r.funct3 === undefined ? "X" : r.funct3.toString(2).padStart(3, "0"), rolle: "funct3" },
          { t: OPERASJON[k.operasjon], rolle: "rd" },
        ];
        return (
          <g key={r.instr}>
            {cellor.map((c, i) => {
              const stil = c.t === "X" ? { bg: PANEL, tekst: MUTED, c: LINE, side: MUTED } : rolleStil(c.rolle);
              return (
                <g key={i}>
                  <rect x={felt[i].x} y={y} width={felt[i].b} height={32} rx={6} fill={stil.bg} stroke={stil.c} strokeWidth={1.2} />
                  <text x={felt[i].x + felt[i].b / 2} y={y + 21} textAnchor="middle" fontSize={13} fontWeight={650} style={{ fill: stil.tekst }}>{c.t}</text>
                </g>
              );
            })}
          </g>
        );
      })}
      <text x={6} y={hoyde - 2} fontSize={12} style={{ fill: MUTED }}>Ingen av funct-feltene brukes når ALUOp er 00 eller 01 (X).</text>
    </svg>
  );
}

// Multiplekserne i datastien. Velgesignalet avgjør hvilken inngang som sendes videre.
function Mux({ x, y, navn, velg, inn0, inn1, ut }: { x: number; y: number; navn: string; velg: string; inn0: string; inn1: string; ut: string }) {
  const w = 96;
  const h = 84;
  const stil = rolleStil("pc");
  return (
    <g>
      <path d={`M${x} ${y} L${x + w} ${y + 18} L${x + w} ${y + h - 18} L${x} ${y + h} Z`} fill={PANEL} stroke={INK} strokeWidth={1.6} />
      <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={700} style={{ fill: INK }}>{navn}</text>
      <text x={x - 6} y={y + 18} textAnchor="end" fontSize={11} style={{ fill: INK }}>{`0: ${inn0}`}</text>
      <text x={x - 6} y={y + h - 14} textAnchor="end" fontSize={11} style={{ fill: INK }}>{`1: ${inn1}`}</text>
      <path d={`M${x + w / 2} ${y + h} V ${y + h + 26}`} fill="none" stroke={stil.side} strokeWidth={1.6} />
      <rect x={x + w / 2 - 46} y={y + h + 26} width={92} height={22} rx={5} fill={stil.bg} stroke={stil.c} strokeWidth={1.2} />
      <text x={x + w / 2} y={y + h + 41} textAnchor="middle" fontSize={11} fontWeight={650} style={{ fill: stil.tekst }}>{velg}</text>
      <path d={`M${x + w} ${y + h / 2} H ${x + w + 26}`} fill="none" stroke={INK} strokeWidth={1.6} />
      <text x={x + w + 30} y={y + h / 2 + 4} fontSize={11} style={{ fill: INK }}>{ut}</text>
    </g>
  );
}

export function FigurMultipleksere() {
  return (
    <svg viewBox="0 0 640 170" role="img" aria-label="Tre multiplekser i datastien. ALUSrc velger mellom rs2 og imm. MemtoReg velger mellom ALU-resultatet og minnet. PCSrc velger mellom PC + 4 og PC + imm." className="t4160-figur" style={{ width: "100%", maxWidth: 640, height: "auto", display: "block" }}>
      <title>Multipleksere</title>
      <Mux x={60} y={20} navn="ALUSrc" velg="ALUSrc" inn0="rs2" inn1="imm" ut="til ALU" />
      <Mux x={270} y={20} navn="MemtoReg" velg="MemtoReg" inn0="ALU" inn1="minne" ut="til registerfil" />
      <Mux x={480} y={20} navn="PCSrc" velg="PCSrc" inn0="PC + 4" inn1="PC + imm" ut="til PC" />
    </svg>
  );
}

// Hvilke deler av datastien som er aktive for hver instruksjonstype. Fylt sirkel = aktiv, tom = inaktiv.
const AKTIV: Array<{ del: string; R: boolean; lw: boolean; sw: boolean; beq: boolean }> = [
  { del: "Registerfil: les rs1", R: true, lw: true, sw: true, beq: true },
  { del: "Registerfil: les rs2", R: true, lw: false, sw: true, beq: true },
  { del: "Registerfil: skriv rd", R: true, lw: true, sw: false, beq: false },
  { del: "Immediate-generator", R: false, lw: true, sw: true, beq: true },
  { del: "ALU", R: true, lw: true, sw: true, beq: true },
  { del: "Minne: les", R: false, lw: true, sw: false, beq: false },
  { del: "Minne: skriv", R: false, lw: false, sw: true, beq: false },
  { del: "Zero og PCSrc", R: false, lw: false, sw: false, beq: true },
];

export function FigurAktiveDeler() {
  const kol = [{ k: "R", x: 300 }, { k: "lw", x: 390 }, { k: "sw", x: 480 }, { k: "beq", x: 570 }] as const;
  const rad = 36;
  const hoyde = 44 + AKTIV.length * rad + 14;
  return (
    <svg viewBox={`0 0 640 ${hoyde}`} role="img" aria-label="Aktive deler av datastien for R-type, lw, sw og beq. Fylt sirkel betyr at delen brukes." className="t4160-figur" style={{ width: "100%", maxWidth: 640, height: "auto", display: "block" }}>
      <title>Aktive deler</title>
      {kol.map(k => (
        <text key={k.k} x={k.x} y={26} textAnchor="middle" fontSize={13} fontWeight={700} style={{ fill: INK }}>{k.k}</text>
      ))}
      {AKTIV.map((r, n) => {
        const y = 44 + n * rad;
        return (
          <g key={r.del}>
            <text x={10} y={y + 20} fontSize={12} style={{ fill: INK }}>{r.del}</text>
            {kol.map(k => {
              const aktiv = r[k.k as "R" | "lw" | "sw" | "beq"];
              const stil = rolleStil("rs1");
              return (
                <circle key={k.k} cx={k.x} cy={y + 14} r={8} fill={aktiv ? stil.side : "none"} stroke={aktiv ? stil.side : MUTED} strokeWidth={1.4} />
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

// Utvidelse av prosessoren: fire steg som bygger på hverandre.
const UTVIDELSE = [
  { nr: 1, linje1: "Finn typen", linje2: "til instruksjonen", rolle: "opcode" },
  { nr: 2, linje1: "Sett kontrollordet", linje2: "for samme type", rolle: "funct3" },
  { nr: 3, linje1: "Legg operasjonen", linje2: "til i ALUen", rolle: "rd" },
  { nr: 4, linje1: "Legg til mux", linje2: "der data får en ny vei", rolle: "pc" },
];

export function FigurUtvidelse() {
  const bredde = 150;
  const mellom = 20;
  return (
    <svg viewBox={`0 0 ${4 * bredde + 3 * mellom} 110`} role="img" aria-label="Fire steg for å utvide prosessoren med en ny instruksjon: finn typen, sett kontrollordet, legg til operasjonen i ALUen, og legg til en mux ved behov." className="t4160-figur" style={{ width: "100%", maxWidth: 4 * bredde + 3 * mellom, height: "auto", display: "block" }}>
      <title>Utvidelse av prosessoren</title>
      {UTVIDELSE.map((s, i) => {
        const x = i * (bredde + mellom);
        const stil = rolleStil(s.rolle);
        return (
          <g key={s.nr}>
            <rect x={x} y={10} width={bredde} height={84} rx={9} fill={stil.bg} stroke={stil.c} strokeWidth={1.4} />
            <text x={x + 12} y={32} fontSize={14} fontWeight={700} style={{ fill: stil.tekst }}>{s.nr}</text>
            <text x={x + 12} y={52} fontSize={12} style={{ fill: stil.tekst }}>{s.linje1}</text>
            <text x={x + 12} y={68} fontSize={12} style={{ fill: stil.tekst }}>{s.linje2}</text>
            {i < UTVIDELSE.length - 1 ? <path d={`M${x + bredde + 3} 52 H ${x + bredde + mellom - 3}`} stroke={MUTED} strokeWidth={1.6} fill="none" /> : null}
          </g>
        );
      })}
    </svg>
  );
}
