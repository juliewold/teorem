import { rolleStil } from "./lec3-farger";

// Visuelle forklaringer for forelesning 3. Fargene er rollefargene fra lec3-farger.ts, slik at samme rolle har samme farge
// som i bitfeltene, datastien og simuleringene. Tekst i figurene er korte, og forklaringen står i teksten rundt.

const INK = "var(--fg)";
const MUTED = "var(--muted)";
const LINE = "var(--line)";
const PANEL = "var(--surface)";

type Fjel = { navn: string; rolle: string; hoy: number; lav: number };

// Instruksjonsformatene slik de står i bit-diagrammene på referansekortet. Bit 31 er til venstre.
const FORMATER: Array<{ format: string; felt: Fjel[] }> = [
  {
    format: "R",
    felt: [
      { navn: "funct7", rolle: "funct7", hoy: 31, lav: 25 },
      { navn: "rs2", rolle: "rs2", hoy: 24, lav: 20 },
      { navn: "rs1", rolle: "rs1", hoy: 19, lav: 15 },
      { navn: "funct3", rolle: "funct3", hoy: 14, lav: 12 },
      { navn: "rd", rolle: "rd", hoy: 11, lav: 7 },
      { navn: "opcode", rolle: "opcode", hoy: 6, lav: 0 },
    ],
  },
  {
    format: "I",
    felt: [
      { navn: "imm[11:0]", rolle: "imm", hoy: 31, lav: 20 },
      { navn: "rs1", rolle: "rs1", hoy: 19, lav: 15 },
      { navn: "funct3", rolle: "funct3", hoy: 14, lav: 12 },
      { navn: "rd", rolle: "rd", hoy: 11, lav: 7 },
      { navn: "opcode", rolle: "opcode", hoy: 6, lav: 0 },
    ],
  },
  {
    format: "S",
    felt: [
      { navn: "imm[11:5]", rolle: "imm", hoy: 31, lav: 25 },
      { navn: "rs2", rolle: "rs2", hoy: 24, lav: 20 },
      { navn: "rs1", rolle: "rs1", hoy: 19, lav: 15 },
      { navn: "funct3", rolle: "funct3", hoy: 14, lav: 12 },
      { navn: "imm[4:0]", rolle: "imm", hoy: 11, lav: 7 },
      { navn: "opcode", rolle: "opcode", hoy: 6, lav: 0 },
    ],
  },
  {
    format: "SB",
    felt: [
      { navn: "imm", rolle: "imm", hoy: 31, lav: 25 },
      { navn: "rs2", rolle: "rs2", hoy: 24, lav: 20 },
      { navn: "rs1", rolle: "rs1", hoy: 19, lav: 15 },
      { navn: "funct3", rolle: "funct3", hoy: 14, lav: 12 },
      { navn: "imm", rolle: "imm", hoy: 11, lav: 7 },
      { navn: "opcode", rolle: "opcode", hoy: 6, lav: 0 },
    ],
  },
  {
    format: "U",
    felt: [
      { navn: "imm[31:12]", rolle: "imm", hoy: 31, lav: 12 },
      { navn: "rd", rolle: "rd", hoy: 11, lav: 7 },
      { navn: "opcode", rolle: "opcode", hoy: 6, lav: 0 },
    ],
  },
  {
    format: "J",
    felt: [
      { navn: "imm[20:1]", rolle: "imm", hoy: 31, lav: 12 },
      { navn: "rd", rolle: "rd", hoy: 11, lav: 7 },
      { navn: "opcode", rolle: "opcode", hoy: 6, lav: 0 },
    ],
  },
];

// Alle seks formatene med samme bit-skala. Samme kolonne har samme betydning i flere formater, og det er poenget.
export function FigurFormater() {
  const x0 = 120;
  const bredde = 500;
  const bit = bredde / 32;
  const x = (b: number) => x0 + (31 - b) * bit;
  const rad = 42;
  const hoyde = 34 + FORMATER.length * rad + 46;
  return (
    <svg viewBox={`0 0 640 ${hoyde}`} role="img" aria-label="De seks instruksjonsformatene R, I, S, SB, U og UJ med bitfelt for opcode, rs1, rs2, rd, funct3, funct7 og imm. Opcode står alltid på bit 6 til 0." className="t4160-figur" style={{ width: "100%", maxWidth: 900, height: "auto", display: "block" }}>
      <title>Instruksjonsformatene</title>
      {[31, 25, 20, 15, 12, 7, 0].map(b => (
        <text key={b} x={x(b) + bit / 2} y={18} textAnchor="middle" fontSize={11} style={{ fill: MUTED }}>{b}</text>
      ))}
      {FORMATER.map((f, r) => {
        const y = 28 + r * rad;
        return (
          <g key={f.format}>
            <text x={96} y={y + 21} textAnchor="end" fontSize={15} fontWeight={700} style={{ fill: INK }}>{f.format}</text>
            {f.felt.map((d, i) => {
              const stil = rolleStil(d.rolle);
              const w = (d.hoy - d.lav + 1) * bit;
              return (
                <g key={i}>
                  <rect x={x(d.hoy)} y={y} width={w - 2} height={32} rx={5} fill={stil.bg} stroke={stil.c} strokeWidth={1.2} />
                  <text x={x(d.hoy) + (w - 2) / 2} y={y + 20} textAnchor="middle" fontSize={w > 60 ? 12 : 10} fontWeight={650} style={{ fill: stil.tekst }}>{d.navn}</text>
                </g>
              );
            })}
          </g>
        );
      })}
      <text x={x0} y={28 + FORMATER.length * rad + 16} fontSize={12} style={{ fill: INK }}>Opcode står alltid på bit 6–0. rs1 står på bit 19–15 i R, I, S og SB.</text>
      <text x={x0} y={28 + FORMATER.length * rad + 34} fontSize={12} style={{ fill: MUTED }}>Samme farge betyr samme rolle, som i resten av faget.</text>
    </svg>
  );
}

// Beslutninger: beq ved PC 8 med offset +8. Ikke like gir neste instruksjon, og like hopper over én instruksjon.
export function FigurBeqHopp() {
  const boks = (x: number, adr: number, tekst: string, rolle: string) => {
    const stil = rolleStil(rolle);
    return (
      <g>
        <rect x={x} y={70} width={170} height={46} rx={7} fill={PANEL} stroke={stil.c} strokeWidth={rolle === "opcode" ? 2 : 1.2} />
        <text x={x + 10} y={87} fontSize={11} style={{ fill: MUTED }}>{`PC = ${adr}`}</text>
        <text x={x + 10} y={106} fontSize={13} fontWeight={650} style={{ fill: INK }}>{tekst}</text>
      </g>
    );
  };
  const pc = rolleStil("pc");
  return (
    <svg viewBox="0 0 640 230" role="img" aria-label="Programmet med beq på PC 8, og neste PC blir 12 hvis verdiene er ulike og 16 hvis de er like." className="t4160-figur" style={{ width: "100%", maxWidth: 900, height: "auto", display: "block" }}>
      <title>Hopp med beq</title>
      <defs>
        <marker id="pil-beq-pc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth={7} markerHeight={7} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: pc.side }} />
        </marker>
        <marker id="pil-beq-vanlig" viewBox="0 0 10 10" refX="8" refY="5" markerWidth={7} markerHeight={7} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: MUTED }} />
        </marker>
      </defs>
      {boks(30, 8, "beq x1, x2, +8", "opcode")}
      {boks(235, 12, "addi x5, x0, 1", "minne")}
      {boks(440, 16, "addi x6, x0, 2", "minne")}
      <path d="M 200 93 H 235" fill="none" stroke={MUTED} strokeWidth={1.6} markerEnd="url(#pil-beq-vanlig)" />
      <text x={217} y={84} textAnchor="middle" fontSize={11} style={{ fill: MUTED }}>ulike</text>
      <path d="M 115 116 V 178 H 525 V 120" fill="none" stroke={pc.side} strokeWidth={2.2} markerEnd="url(#pil-beq-pc)" />
      <text x={320} y={200} textAnchor="middle" fontSize={12} fontWeight={650} style={{ fill: pc.side }}>like: PC = 8 + 8 = 16</text>
      <text x={217} y={56} textAnchor="middle" fontSize={12} style={{ fill: MUTED }}>ulike: PC = 8 + 4 = 12</text>
      <text x={30} y={34} fontSize={12} style={{ fill: INK }}>Hvilken instruksjon kjøres neste?</text>
    </svg>
  );
}

const KALL = [
  { nr: 1, tekst: "Argumenter i a0–a7", rolle: "rs1" },
  { nr: 2, tekst: "jal: hopp, ra får retur", rolle: "pc" },
  { nr: 3, tekst: "Lagre på stakken", rolle: "minne" },
  { nr: 4, tekst: "Utfør oppgaven", rolle: "opcode" },
  { nr: 5, tekst: "Returverdi i a0", rolle: "rd" },
  { nr: 6, tekst: "jalr: hopp tilbake", rolle: "pc" },
];

// Et funksjonskall i seks steg. Fargen viser hvilken type ting som brukes i steget.
export function FigurKallSekvens() {
  const pos = [
    { x: 20, y: 22 }, { x: 230, y: 22 }, { x: 440, y: 22 },
    { x: 440, y: 130 }, { x: 230, y: 130 }, { x: 20, y: 130 },
  ];
  return (
    <svg viewBox="0 0 640 220" role="img" aria-label="Seks steg i et funksjonskall: argumentene legges i a-registrene, jal hopper og setter ra, stakken lagrer, funksjonen utføres, returverdien legges i a0, og jalr hopper tilbake." className="t4160-figur" style={{ width: "100%", maxWidth: 900, height: "auto", display: "block" }}>
      <title>Funksjonskall</title>
      <defs>
        <marker id="pil-kall" viewBox="0 0 10 10" refX="8" refY="5" markerWidth={7} markerHeight={7} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: MUTED }} />
        </marker>
      </defs>
      {KALL.map((s, i) => {
        const p = pos[i];
        const stil = rolleStil(s.rolle);
        return (
          <g key={s.nr}>
            <rect x={p.x} y={p.y} width={180} height={62} rx={8} fill={stil.bg} stroke={stil.c} strokeWidth={1.4} />
            <text x={p.x + 12} y={p.y + 22} fontSize={14} fontWeight={700} style={{ fill: stil.tekst }}>{s.nr}</text>
            <text x={p.x + 12} y={p.y + 42} fontSize={12} style={{ fill: stil.tekst }}>{s.tekst}</text>
          </g>
        );
      })}
      <path d="M 200 53 H 230" fill="none" stroke={MUTED} strokeWidth={1.6} markerEnd="url(#pil-kall)" />
      <path d="M 410 53 H 440" fill="none" stroke={MUTED} strokeWidth={1.6} markerEnd="url(#pil-kall)" />
      <path d="M 530 84 V 112 H 110 V 130" fill="none" stroke={MUTED} strokeWidth={1.6} markerEnd="url(#pil-kall)" />
      <path d="M 440 161 H 410" fill="none" stroke={MUTED} strokeWidth={1.6} markerEnd="url(#pil-kall)" />
      <path d="M 230 161 H 200" fill="none" stroke={MUTED} strokeWidth={1.6} markerEnd="url(#pil-kall)" />
      <text x={20} y={212} fontSize={12} style={{ fill: MUTED }}>Stakken vokser mot lavere adresser. sp minkes når en funksjon reserverer plass.</text>
    </svg>
  );
}

// Registrene etter bruk. Samme gruppe har samme farge. t-registrene er grå, fordi de kan endres fritt.
export function FigurRegisterRoller() {
  const grupper: Array<{ tittel: string; navn: string[]; rolle: string | null; bredde: number; y: number }> = [
    { tittel: "Argumenter og returverdi", navn: ["a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7"], rolle: "rs1", bredde: 72, y: 36 },
    { tittel: "Returadresse og stakk", navn: ["ra", "sp"], rolle: "minne", bredde: 72, y: 110 },
    { tittel: "Lagrede registre: må gjenopprettes", navn: ["s0/fp", "s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10", "s11"], rolle: "rs2", bredde: 46, y: 170 },
    { tittel: "Midlertidige: kan endres fritt", navn: ["t0", "t1", "t2", "t3", "t4", "t5", "t6"], rolle: null, bredde: 46, y: 232 },
  ];
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="Registrene grupperes etter bruk: a-registrene for argumenter og returverdi, ra og stakkregistrene, s-registrene som må gjenopprettes, og t-registrene som kan endres fritt." className="t4160-figur" style={{ width: "100%", maxWidth: 900, height: "auto", display: "block" }}>
      <title>Registerroller</title>
      {grupper.map(g => {
        const stil = g.rolle ? rolleStil(g.rolle) : { bg: PANEL, tekst: MUTED, c: LINE, side: MUTED };
        return (
          <g key={g.tittel}>
            <text x={4} y={g.y - 10} fontSize={12} fontWeight={650} style={{ fill: INK }}>{g.tittel}</text>
            {g.navn.map((n, i) => (
              <g key={n}>
                <rect x={4 + i * (g.bredde + 6)} y={g.y} width={g.bredde} height={34} rx={6} fill={stil.bg} stroke={stil.c} strokeWidth={1.2} />
                <text x={4 + i * (g.bredde + 6) + g.bredde / 2} y={g.y + 22} textAnchor="middle" fontSize={13} fontWeight={650} style={{ fill: stil.tekst }}>{n}</text>
              </g>
            ))}
          </g>
        );
      })}
      <text x={4} y={290} fontSize={12} style={{ fill: MUTED }}>ABI-navnet er det funksjonen bruker. fp er et annet navn på s0 (x8).</text>
    </svg>
  );
}
