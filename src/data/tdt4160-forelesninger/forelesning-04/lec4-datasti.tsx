import { useState } from "react";
import { KodeLinje, BitRad } from "../forelesning-03/lec3-figurer";
import { koding, rolleFarge, type Felt } from "../forelesning-03/riscv";
import { brikkeStil, rolleStil, type Rolle } from "../forelesning-03/lec3-farger";
import { EKSEMPLER, KONTROLLORD, STEG, STEG_TITTEL, kjor, nyTilstand, type AluOp, type Kontrollord, type Signal, type Spor, type Steg } from "./datasti";

// Datastien i enkeltsykelprosessoren (figur 4.21 i læreboken). Én instruksjon om gangen, med de sju stegene i STEG.
// Aktive komponenter og ledninger har rollefargen sin. Inaktive deler er nedtonet. Verdiene vises på figuren og i panelet under.

// Verdiene i modellen er 32-bit uten fortegn. I figuren vises de med fortegn, så 10 − 20 gir −10.
const tall = (n: number): string => String(n | 0);

// Figuren følger figur 4.21 i læreboken (side 277): den komplette enkeltsykel-datastien med kontrollenheten, ALU-kontroll og AND-porten.
// Koordinatene er tatt fra læreboken (200 dpi), så komponentene og ledningene står der de står i originalen.
// Læreboken og forelesningens side 24 har samme topologi. Forelesningen har ikke kontrollenheten og AND-porten
// som egen figur, men kontrollsignalene er de samme.
const VIEWBOX = "225 215 1100 860";

// Komponentene. Rollen bestemmer fargen når komponenten er aktiv.
type Komp = { id: string; rolle: Rolle };
const KOMP: Record<string, Komp> = {
  pc: { id: "pc", rolle: "pc" },
  add4: { id: "add4", rolle: "pc" },
  bradd: { id: "bradd", rolle: "pc" },
  pcmux: { id: "pcmux", rolle: "pc" },
  and: { id: "and", rolle: "pc" },
  imem: { id: "imem", rolle: "minne" },
  ctrl: { id: "ctrl", rolle: "opcode" },
  regs: { id: "regs", rolle: "rs1" },
  immgen: { id: "immgen", rolle: "imm" },
  amux: { id: "amux", rolle: "imm" },
  alu: { id: "alu", rolle: "funct3" },
  actrl: { id: "actrl", rolle: "funct3" },
  dmem: { id: "dmem", rolle: "minne" },
  mmux: { id: "mmux", rolle: "rd" },
};

// Ledningene, med koordinater fra læreboken. Kontrollsignalene er fiolette, fordi de kommer fra opcode.
// «tykk» brukes for ALUOp og for ALU-kontrollens utgang, som i læreboken.
const VEI: Record<string, { d: string; rolle: Rolle; tykk?: boolean }> = {
  // Hent og PC
  pcImem: { d: "M292 685 H322", rolle: "pc" },
  pcAdd4: { d: "M300 685 V290 H378", rolle: "pc" },
  pcBr: { d: "M300 460 H590 V340 H953", rolle: "pc" },
  add4Mux0: { d: "M445 340 H548 V295 H1115", rolle: "pc" },
  brMux1: { d: "M1060 383 H1115", rolle: "pc" },
  pcSel: { d: "M1120 462 H1131 V400", rolle: "pc" },
  pcFb: { d: "M1147 335 H1168 V225 H235 V685 H255", rolle: "pc" },
  imemOut: { d: "M438 752 H458", rolle: "minne" },
  // Instruksjonsfeltene
  trunkTop: { d: "M458 532 V752", rolle: "opcode" },
  trunkBot: { d: "M458 752 V940 H637", rolle: "imm" },
  opk: { d: "M458 532 H617", rolle: "opcode" },
  rs1: { d: "M458 672 H665", rolle: "rs1" },
  rs2: { d: "M458 720 H665", rolle: "rs2" },
  rd: { d: "M458 786 H665", rolle: "rd" },
  immIn: { d: "M637 940 H708", rolle: "imm" },
  funct: { d: "M637 940 V1040 H870 V950 H893", rolle: "funct3" },
  // Kontrollsignalene fra kontrollenheten
  branch: { d: "M692 470 H1025 V452 H1073", rolle: "opcode" },
  dMemRead: { d: "M692 495 H1315 V950 H1145 V915", rolle: "opcode" },
  dMemToReg: { d: "M692 518 H1265 V757", rolle: "opcode" },
  ctrlALUOp: { d: "M692 552 H840 V1055 H931 V1005", rolle: "opcode", tykk: true },
  dMemWrite: { d: "M692 564 H1145 V715", rolle: "opcode" },
  dAluSrc: { d: "M692 588 H895 V760", rolle: "opcode" },
  dRegWrite: { d: "M692 612 H740 V645", rolle: "opcode" },
  // Registerfila, ALU og minne
  rd1: { d: "M822 700 H935", rolle: "rs1" },
  rd2: { d: "M822 778 H878", rolle: "rs2" },
  rd2Dmem: { d: "M833 778 V875 H1080", rolle: "rs2" },
  immGenOut: { d: "M782 940 H855 V836", rolle: "imm" },
  immAmux: { d: "M855 836 H878", rolle: "imm" },
  immBr: { d: "M855 836 V432 H953", rolle: "imm" },
  aluB: { d: "M911 806 H935", rolle: "imm" },
  aluKode: { d: "M969 950 H985 V832", rolle: "funct3", tykk: true },
  zero: { d: "M1043 727 H1060 V478 H1073", rolle: "pc" },
  aluRes: { d: "M1043 770 H1080", rolle: "rd" },
  aluResUp: { d: "M1055 770 V930 H1230 V833 H1250", rolle: "rd" },
  dmemLes: { d: "M1213 770 H1250", rolle: "minne" },
  mmuxUt: { d: "M1283 805 H1298 V1065 H620 V840 H665", rolle: "rd" },
};

// Hvilke ledninger som er aktive i et steg, og de tilhørende verdiene. Verdiene vises ved ledningen.
type VerdiVei = { vei: string; x: number; y: number; anchor: "start" | "end" | "middle"; rolle: Rolle; tekst: (s: Spor) => string | undefined };
const VERDI_VEI: VerdiVei[] = [
  { vei: "rd1", x: 826, y: 694, anchor: "start", rolle: "rs1", tekst: s => tall(s.rs1Verdi) },
  { vei: "rd2", x: 826, y: 772, anchor: "start", rolle: "rs2", tekst: s => tall(s.rs2Verdi) },
  { vei: "zero", x: 1066, y: 640, anchor: "start", rolle: "pc", tekst: s => `Zero ${s.zero ? 1 : 0}` },
  { vei: "aluRes", x: 1046, y: 762, anchor: "start", rolle: "rd", tekst: s => tall(s.aluResultat) },
  { vei: "immAmux", x: 745, y: 1012, anchor: "middle", rolle: "imm", tekst: s => (s.kontroll.ALUSrc === 1 ? `imm = ${s.imm}` : undefined) },
  { vei: "dmemLes", x: 1160, y: 800, anchor: "middle", rolle: "minne", tekst: s => (s.minneLest !== undefined ? String(s.minneLest) : undefined) },
];

// Hvilke komponenter og ledninger som er aktive i hvert steg, for en gitt instruksjon.
// Kontrollsignalene vises som aktive når de er 1 (ALUOp alltid, fordi den alltid settes).
function leserRs2(gruppe: Spor["gruppe"]): boolean {
  return gruppe === "R" || gruppe === "sw" || gruppe === "beq";
}

function aktive(steg: Steg, s: Spor): { komp: Set<string>; veier: Set<string> } {
  const k = s.kontroll;
  const komp = new Set<string>();
  const veier = new Set<string>();
  const add = (kom: string[], vei: string[]) => { kom.forEach(x => komp.add(x)); vei.forEach(x => veier.add(x)); };
  switch (steg) {
    case "hent":
      add(["pc", "imem", "add4"], ["pcImem", "pcAdd4", "imemOut"]);
      break;
    case "kontroll":
      add(["ctrl"], ["trunkTop", "opk", "ctrlALUOp"]);
      if (k.RegWrite === 1) veier.add("dRegWrite");
      if (k.ALUSrc === 1) veier.add("dAluSrc");
      if (k.MemtoReg === 1) veier.add("dMemToReg");
      if (k.MemRead === 1) veier.add("dMemRead");
      if (k.MemWrite === 1) veier.add("dMemWrite");
      if (k.Branch === 1) veier.add("branch");
      break;
    case "les":
      add(["regs"], ["rs1", "rd1"]);
      if (leserRs2(s.gruppe)) add([], ["rs2", "rd2"]);
      if (s.gruppe !== "R") add(["immgen"], ["trunkBot", "immIn"]);
      break;
    case "alu":
      add(["alu", "actrl", "amux"], ["aluKode", "funct", "ctrlALUOp", "aluB"]);
      if (k.ALUSrc === 1) add(["immgen"], ["immGenOut", "immAmux"]);
      else add([], ["rd2"]);
      if (s.gruppe === "beq") {
        add(["bradd", "and"], ["pcBr", "immBr", "zero", "branch"]);
      }
      break;
    case "minne":
      if (k.MemRead === 1 || k.MemWrite === 1) {
        add(["dmem"], ["aluRes"]);
      }
      if (k.MemRead === 1) veier.add("dmemLes");
      if (k.MemWrite === 1) veier.add("rd2Dmem");
      break;
    case "skriv":
      if (k.RegWrite === 1) {
        add(["regs", "mmux"], ["rd", "mmuxUt"]);
        if (k.MemtoReg === 1) { add(["dmem"], ["dmemLes"]); }
        else veier.add("aluResUp");
      }
      break;
    case "pc":
      add(["pcmux", "pc"], ["pcFb"]);
      if (s.pcKilde === 1) {
        add(["bradd", "and"], ["brMux1", "pcSel", "zero", "branch", "pcBr", "immBr"]);
      } else {
        add([], ["add4Mux0"]);
      }
      break;
  }
  return { komp, veier };
}

// Verdien som vises i panelet for hvert steg. Verdiene følger samme stegrekkefølge som i datastien.
function stegVerdier(steg: Steg, s: Spor): Array<{ tekst: string; rolle?: Rolle }> {
  const hex = (n: number) => "0x" + (n >>> 0).toString(16).toUpperCase().padStart(8, "0");
  switch (steg) {
    case "hent":
      return [{ tekst: `Instruksjon ${hex(s.ord)}`, rolle: "minne" }, { tekst: `PC + 4 = ${s.pcPluss4}`, rolle: "pc" }];
    case "kontroll":
      return [
        { tekst: `opcode ${s.felt.opcode.toString(2).padStart(7, "0")} → ${s.gruppe === "R" ? "R-format" : s.gruppe}`, rolle: "opcode" },
        { tekst: `ALUOp ${s.kontroll.ALUOp}`, rolle: "opcode" },
        { tekst: `ALU control ${s.aluKontroll.kode} (${s.aluKontroll.operasjon})`, rolle: "funct3" },
      ];
    case "les":
      return [
        { tekst: `Read data 1 (x${s.felt.rs1}) = ${tall(s.rs1Verdi)}`, rolle: "rs1" },
        ...(leserRs2(s.gruppe) ? [{ tekst: `Read data 2 (x${s.felt.rs2}) = ${tall(s.rs2Verdi)}`, rolle: "rs2" as Rolle }] : []),
      ];
    case "alu":
      return [
        { tekst: `ALUSrc = ${s.kontroll.ALUSrc}: ${s.kontroll.ALUSrc === 1 ? `imm = ${s.imm}` : `x${s.felt.rs2} = ${tall(s.rs2Verdi)}`}`, rolle: s.kontroll.ALUSrc === 1 ? "imm" : "rs2" },
        { tekst: `ALU-resultat = ${tall(s.aluResultat)}`, rolle: "rd" },
        { tekst: `Zero = ${s.zero ? 1 : 0}`, rolle: "pc" },
      ];
    case "minne":
      if (s.minneLest !== undefined) return [{ tekst: `Lest fra ${s.minneAdresse}: ${s.minneLest}`, rolle: "minne" }];
      if (s.minneSkrevet) return [{ tekst: `Skrevet til ${s.minneSkrevet.adresse}: ${s.minneSkrevet.verdi}`, rolle: "minne" }];
      return [{ tekst: "Ikke brukt for denne instruksjonen", rolle: undefined }];
    case "skriv":
      if (s.registerSkrevet) return [{ tekst: `x${s.registerSkrevet.nr} = ${tall(s.registerSkrevet.til)} (var ${tall(s.registerSkrevet.fra)})`, rolle: "rd" }];
      return [{ tekst: `RegWrite = ${s.kontroll.RegWrite}. Ingen register skrives.`, rolle: undefined }];
    case "pc":
      return [
        { tekst: `PCSrc = ${s.pcKilde}`, rolle: "pc" },
        { tekst: `Neste PC = ${s.nestePc}`, rolle: "pc" },
      ];
  }
}

// Forklaringen i ett steg. Den forklarer hvorfor verdiene blir som de blir.
function stegForklaring(steg: Steg, s: Spor): string {
  const k = s.kontroll;
  switch (steg) {
    case "hent":
      return "PC gir adressen. Instruksjonsminnet gir ordet, og PC + 4 regnes ut samtidig.";
    case "kontroll":
      return "Opcode går til kontrollenheten, som setter signalene i figur 4.22. ALU control får funct3, funct7 og ALUOp.";
    case "les":
      return "rs1 og rs2 peker ut to registre. Verdiene kommer ut på Read data 1 og Read data 2, og rd brukes senere til skrivingen.";
    case "alu":
      if (s.gruppe === "beq") return "ALUen trekker rs2 fra rs1. Zero blir 1 når de er like. Den nedre adderen regner ut PC + imm, selv om hoppet kanskje ikke tas.";
      if (k.ALUSrc === 1) return `ALUSrc = 1 velger imm, slik at ALUen regner ${s.gruppe === "lw" ? "adressen" : "adressen"} ut fra rs1 og konstanten.`;
      return "ALUSrc = 0 velger rs2. ALU control gir operasjonen fra funct3 og funct7.";
    case "minne":
      if (s.gruppe === "lw") return "MemRead = 1. Dataminnet gir ordet på adressen som ALUen regnet ut.";
      if (s.gruppe === "sw") return "MemWrite = 1. Verdien i rs2 skrives til adressen som ALUen regnet ut.";
      return "MemRead og MemWrite er 0, så dataminnet er ikke i bruk.";
    case "skriv":
      if (k.RegWrite === 0) return "RegWrite = 0, så registerfila skrives ikke. MemtoReg er X, og verdien brukes ikke.";
      return k.MemtoReg === 1 ? "MemtoReg = 1 velger verdien fra dataminnet." : "MemtoReg = 0 velger ALU-resultatet. Skrivingen skjer til rd.";
    case "pc":
      if (s.gruppe === "beq") return s.pcKilde === 1 ? "PCSrc = Branch og Zero = 1. Neste PC er PC + imm." : "PCSrc = 0, fordi Zero er 0. Neste PC er PC + 4.";
      return "Instruksjonen endrer ikke PC, så neste PC er PC + 4.";
  }
}

const STIL_AKTIV = (rolle: Rolle) => rolleStil(rolle);

export function DatastiSVG({ spor, steg }: { spor: Spor; steg: Steg }) {
  const { komp, veier } = aktive(steg, spor);
  const k = spor.kontroll;
  const aluSignal = (s: number | string) => (s === 1 ? "1" : s === 0 ? "0" : String(s));
  // En komponent viser verdien sin først i steget der den blir brukt, så figuren ikke røper svaret tidlig.
  const na = (s: Steg) => STEG.indexOf(steg) >= STEG.indexOf(s);
  // Aktive komponenter har pastellfarge og kant i rollefargen. Inaktive har grå kant og nedtonet flate.
  const kompStil = (id: string) => {
    const c = KOMP[id];
    if (!komp.has(id)) return { fill: "var(--surface)", stroke: "var(--muted)", tekst: "var(--muted)", op: 0.5 };
    const s = STIL_AKTIV(c.rolle);
    return { fill: s.bg, stroke: s.c, tekst: s.tekst, op: 1 };
  };
  const veiFarge = (id: string) => {
    const v = VEI[id];
    if (!veier.has(id)) return { stroke: "var(--muted)", op: 0.4 };
    return { stroke: rolleFarge(v.rolle), op: 1 };
  };
  const veiMarker = (id: string) => (veier.has(id) ? `url(#pil-${VEI[id].rolle})` : "url(#pil-inaktiv)");

  // Tekstlinjer i en komponent. Den første linjen er navnet, og de andre er verdier eller ekstra tekst.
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

  // Kontrollsignalene som ledninger og etiketter. Etiketten viser verdien, og aktive signaler er uthevet.
  const signaler: Array<{ navn: string; x: number; y: number; v: string | number; vei?: string }> = [
    { navn: "Branch", x: 698, y: 464, v: k.Branch, vei: "branch" },
    { navn: "MemRead", x: 698, y: 489, v: k.MemRead, vei: "dMemRead" },
    { navn: "MemtoReg", x: 698, y: 512, v: k.MemtoReg, vei: "dMemToReg" },
    { navn: "ALUOp", x: 698, y: 546, v: String(k.ALUOp), vei: "ctrlALUOp" },
    { navn: "MemWrite", x: 698, y: 576, v: k.MemWrite, vei: "dMemWrite" },
    { navn: "ALUSrc", x: 698, y: 597, v: k.ALUSrc, vei: "dAluSrc" },
    { navn: "RegWrite", x: 698, y: 622, v: k.RegWrite, vei: "dRegWrite" },
  ];

  return (
    <svg viewBox={VIEWBOX} role="img" aria-label={`Datastien for ${spor.navn}, steg: ${STEG_TITTEL[steg]}`} className="t4160-datasti-svg">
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

      {/* PC og instruksjonsminnet */}
      {rekt("pc", 255, 625, 37, 120)}
      {tekst("pc", 273, 692, "PC", { bold: true, size: 21 })}
      {tekst("pc", 273, 720, String(spor.pc), { size: 16 })}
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
      {na("hent") && <text x={432} y={250} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14 }}>{spor.pcPluss4}</text>}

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
      {na("les") && <text x={745} y={648} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14 }}>{`x${spor.felt.rs1} = ${tall(spor.rs1Verdi)}`}</text>}

      {/* Kontrollenheten, Imm Gen og ALU-kontroll */}
      {ellipse("ctrl", 655, 532, 37, 102)}
      {tekst("ctrl", 655, 538, "Control", { bold: true, size: 19 })}
      {ellipse("immgen", 745, 940, 37, 57)}
      {tekst("immgen", 745, 936, "Imm", { bold: true, size: 19 })}
      {tekst("immgen", 745, 956, "Gen", { bold: true, size: 19 })}
      {ellipse("actrl", 931, 950, 38, 55)}
      {tekst("actrl", 931, 944, "ALU", { bold: true, size: 19 })}
      {tekst("actrl", 931, 966, "control", { bold: true, size: 19 })}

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
      {na("minne") && (k.MemRead === 1 || k.MemWrite === 1) && <text x={1146} y={738} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14 }}>{spor.minneAdresse !== undefined ? `adr ${spor.minneAdresse}` : ""}</text>}

      {/* MemtoReg-multiplekseren, PCSrc-multiplekseren og ANDs-porten */}
      {mux("mmux", 1250, 757, 95, "1", "0")}
      {mux("pcmux", 1115, 275, 125, "0", "1")}
      {tekst("pcmux", 1131, 262, "PCSrc", { size: 16, bold: true })}
      <path key="and" d="M1073 435 H1093 A27 27.5 0 0 1 1093 490 H1073 Z" fill={kompStil("and").fill} stroke={kompStil("and").stroke} strokeWidth={komp.has("and") ? 2.6 : 1.8} opacity={kompStil("and").op} />
      {tekst("and", 1100, 466, "&", { size: 18, bold: true })}

      {/* Branch-adderen (PC + imm) */}
      {trapes("bradd", "953,310 1060,345 1060,420 953,458 970,384")}
      {tekst("bradd", 987, 392, "Add", { bold: true, size: 20 })}
      {tekst("bradd", 1037, 388, "Sum", { size: 16 })}

      {/* Verdier og etiketter for kontrollsignalene */}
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
      {na("les") && (
        <>
          <text x={255} y={300} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14 }}>{`x${spor.felt.rs1}`}</text>
          {leserRs2(spor.gruppe) && <text x={255} y={320} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14 }}>{`x${spor.felt.rs2}`}</text>}
        </>
      )}

      {/* Verdier på de aktive ledningene */}
      {VERDI_VEI.map(v => {
        const t = veier.has(v.vei) ? v.tekst(spor) : undefined;
        if (t === undefined) return null;
        return (
          <text key={v.vei} x={v.x} y={v.y} textAnchor={v.anchor} style={{ fill: rolleFarge(v.rolle), fontSize: 16, fontWeight: 700, paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 4 }}>
            {t}
          </text>
        );
      })}
    </svg>
  );
}

// Hvilke kontrollsignaler som styrer hvert steg. Bare disse vises i steg-kortet, så kortet blir kort.
// ALUOp og ALUSrc står i verdi-listen for steget, så de vises ikke her også.
const SIGNALER_I_STEG: Record<Steg, Array<keyof Kontrollord>> = {
  hent: [],
  kontroll: ["RegWrite", "MemtoReg", "MemRead", "MemWrite", "Branch"],
  les: [],
  alu: [],
  minne: ["MemRead", "MemWrite"],
  skriv: ["RegWrite", "MemtoReg"],
  pc: ["Branch"],
};

// Korte navn for stegindikatoren. Den lange tittelen står i steg-kortet.
const KORT_TITTEL: Record<Steg, string> = { hent: "Hent", kontroll: "Kontroll", les: "Les", alu: "ALU", minne: "Minne", skriv: "Skriv", pc: "PC" };

// Ett kontrollsignal. Aktivt signal får rollefargen, og X får stiplet kant.
function Signalchip({ navn, v }: { navn: keyof Kontrollord; v: Signal | AluOp }) {
  const stil = v === 1
    ? brikkeStil("opcode")
    : v === "X"
      ? { background: "transparent", color: "var(--muted)", border: "1px dashed var(--muted)", fontStyle: "italic" as const }
      : { background: "var(--surface)", color: "var(--muted)", border: "1px solid var(--line)" };
  return <span className="t4160-chip" style={stil}>{navn} = {String(v)}</span>;
}

// Den interaktive datastien. Venstre side har figuren og knappene, som står fast. Høyre side har forklaringen av det aktive steget.
export function DatastiLab() {
  const [valg, setValg] = useState(0);
  const [steg, setSteg] = useState(0);
  const e = EKSEMPLER[valg];
  const kode = koding(e.asm);

  // Tilstanden etter hvert steg er alltid den samme, så vi kjører hele instruksjonen og viser stegene.
  const t0 = nyTilstand(e.pc, e.registre, e.minne);
  const spor = kjor(e.ord, t0);
  const aktivSteg = STEG[steg];

  const velg = (n: number) => { setValg(n); setSteg(0); };

  return (
    <div className="t4160-sim t4160-datasti">
      <div className="t4160-datasti-hoved">
        <div className="t4160-datasti-venstre">
          {/* Knappene står på samme plass i hvert steg. */}
          <div className="t4160-datasti-kontroll" role="group" aria-label="Styr simuleringen">
            <button type="button" className="t4160-knapp" onClick={() => setSteg(s => Math.max(0, s - 1))} disabled={steg === 0}>← Forrige steg</button>
            <button type="button" className="t4160-knapp is-primær" onClick={() => setSteg(s => Math.min(STEG.length - 1, s + 1))} disabled={steg === STEG.length - 1}>Neste steg →</button>
            <button type="button" className="t4160-knapp" onClick={() => setSteg(0)}>Start på nytt</button>
            <span className="t4160-datasti-steg-nr" aria-live="polite">Steg {steg + 1} av {STEG.length}</span>
          </div>

          <ol className="t4160-datasti-trinn" aria-label="Hvor i instruksjonen vi er">
            {STEG.map((s, n) => (
              <li key={s}>
                <button
                  type="button"
                  className={`t4160-datasti-trinn-knapp${n === steg ? " is-aktiv" : n < steg ? " is-ferdig" : ""}`}
                  aria-current={n === steg ? "step" : undefined}
                  onClick={() => setSteg(n)}
                >
                  <span className="t4160-datasti-trinn-nr">{n + 1}</span>{KORT_TITTEL[s]}
                </button>
              </li>
            ))}
          </ol>

          <div className="t4160-datasti-figur">
            <div className="t4160-datasti-forklaring" aria-label="Forklaring av figuren">
              <span><strong className="t4160-kontroll-1">1</strong> signalet er aktivt</span>
              <span><span className="t4160-kontroll-0">0</span> signalet er inaktivt</span>
              <span><em className="t4160-kontroll-x">X</em> don’t care: verdien brukes ikke</span>
              <span><span className="t4160-veiforklaring-inaktiv">grå linje</span> ledningen er ikke i bruk i steget</span>
            </div>
            <DatastiSVG spor={spor} steg={aktivSteg} />
          </div>
        </div>

        <div className="t4160-datasti-hoyre">
          <div className="t4160-datasti-velg" role="group" aria-label="Velg instruksjon">
            {EKSEMPLER.map((x, n) => (
              <button key={n} type="button" className={`t4160-knapp${n === valg ? " is-aktiv" : ""}`} onClick={() => velg(n)} aria-pressed={n === valg}>
                <code>{x.asm}</code>{x.etikett ? <span className="t4160-knapp-etikett"> ({x.etikett})</span> : null}
              </button>
            ))}
          </div>

          <section className="t4160-datasti-kort t4160-datasti-steg" aria-label={`Steg ${steg + 1}: ${STEG_TITTEL[aktivSteg]}`}>
            <strong>Steg {steg + 1}: {STEG_TITTEL[aktivSteg]}</strong>
            <p>{stegForklaring(aktivSteg, spor)}</p>
            <div className="t4160-datasti-verdier">
              {stegVerdier(aktivSteg, spor).map((v, n) => (
                <span key={n} className="t4160-chip" style={v.rolle ? brikkeStil(v.rolle) : undefined}>{v.tekst}</span>
              ))}
            </div>
            {SIGNALER_I_STEG[aktivSteg].length > 0 && (
              <div className="t4160-datasti-signaler" aria-label="Kontrollsignaler i dette steget">
                {SIGNALER_I_STEG[aktivSteg].map(sig => <Signalchip key={sig} navn={sig} v={spor.kontroll[sig]} />)}
              </div>
            )}
            {e.kommentar && <p className="t4160-merk">{e.kommentar} Neste PC: <span className="t4160-chip" style={brikkeStil("pc")}>{spor.nestePc}</span></p>}
          </section>

          <details className="t4160-utvid t4160-datasti-seksjon">
            <summary>Instruksjonen og instruksjonsformatet</summary>
            <div className="t4160-utvid-innhold">
              <KodeLinje linje={e.asm} />
              <div className="t4160-datasti-kode">
                <code>{"0x" + (e.ord >>> 0).toString(16).toUpperCase().padStart(8, "0")}</code>
              </div>
              <BitRad felt={kode.felt as Felt[]} />
            </div>
          </details>

          <details className="t4160-utvid t4160-datasti-seksjon">
            <summary>Hele kontrollordet for instruksjonen (figur 4.22)</summary>
            <div className="t4160-utvid-innhold">
              <div className="t4160-datasti-signaler">
                {(Object.keys(KONTROLLORD[spor.gruppe]) as Array<keyof Kontrollord>).map(sig => (
                  <Signalchip key={sig} navn={sig} v={KONTROLLORD[spor.gruppe][sig]} />
                ))}
              </div>
            </div>
          </details>

          <details className="t4160-utvid t4160-datasti-seksjon">
            <summary>Mellomregninger så langt ({steg + 1} av {STEG.length} steg)</summary>
            <div className="t4160-utvid-innhold">
              <ol className="t4160-datasti-liste">
                {STEG.slice(0, steg + 1).map(s => (
                  <li key={s}>
                    <span className="t4160-steg-nr">{STEG.indexOf(s) + 1}</span>
                    <span>{STEG_TITTEL[s]}: </span>
                    {stegVerdier(s, spor).map((v, n) => (
                      <span key={n} className="t4160-chip" style={v.rolle ? brikkeStil(v.rolle) : undefined}>{v.tekst}</span>
                    ))}
                  </li>
                ))}
              </ol>
            </div>
          </details>

          <details className="t4160-utvid">
            <summary>Hvorfor er det ikke sju klokkesykluser?</summary>
            <div className="t4160-utvid-innhold">
              <p className="t4160-merk">Alle stegene skjer i samme klokkesyklus. Stegene viser bare rekkefølgen signalene påvirker hverandre i, og klokkesyklusen må være lang nok til den tyngste veien.</p>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}
