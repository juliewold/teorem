import { useState } from "react";
import { KodeLinje, BitRad } from "../forelesning-03/lec3-figurer";
import { koding, rolleFarge, type Felt } from "../forelesning-03/riscv";
import { brikkeStil, rolleStil, type Rolle } from "../forelesning-03/lec3-farger";
import { EKSEMPLER, KONTROLLORD, STEG, STEG_TITTEL, kjor, nyTilstand, type AluOp, type Kontrollord, type Signal, type Spor, type Steg } from "./datasti";

// Datastien i enkeltsykelprosessoren (figur 4.21 i læreboken). Én instruksjon om gangen, med de sju stegene i STEG.
// Aktive komponenter og ledninger har rollefargen sin. Inaktive deler er nedtonet. Verdiene vises på figuren og i panelet under.

// Verdiene i modellen er 32-bit uten fortegn. I figuren vises de med fortegn, så 10 − 20 gir −10.
const tall = (n: number): string => String(n | 0);

const BREDDE = 1000;
const HOYDE = 600;

// Komponentene: boks eller trapes, rollefarge og plassering. Plasseringen er valgt slik at ledningene ikke krysser tekst.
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

// Ledningene. Hver har en rolle, som gir farge når den er aktiv. Kontrollsignaler er fiolette, fordi de kommer fra opcode.
const VEI: Record<string, { d: string; rolle: Rolle; stiplet?: boolean }> = {
  pcImem: { d: "M100 285 H120", rolle: "pc" },
  pcAdd4: { d: "M110 285 V62 H150", rolle: "pc" },
  pcBr: { d: "M110 110 H580 V84", rolle: "pc" },
  add4Mux0: { d: "M200 40 V24 H800 V55 H820", rolle: "pc" },
  brMux1: { d: "M660 62 H700 V95 H820", rolle: "pc" },
  pcFb: { d: "M846 75 H866 V8 H70 V250", rolle: "pc" },
  pcSel: { d: "M596 172 H833 V110", rolle: "pc" },
  zero: { d: "M550 262 V165 H560", rolle: "pc" },
  branch: { d: "M578 214 V194", rolle: "opcode", stiplet: true },
  opk: { d: "M175 250 V172 H300", rolle: "opcode" },
  instrImm: { d: "M175 360 V440", rolle: "imm" },
  rs1: { d: "M230 268 H280", rolle: "rs1" },
  rs2: { d: "M230 290 H280", rolle: "rs2" },
  rd: { d: "M230 312 H280", rolle: "rd" },
  funct: { d: "M210 360 V420 H500", rolle: "funct3" },
  rd1: { d: "M400 258 H525 V278 H530", rolle: "rs1" },
  rd2: { d: "M400 300 H470", rolle: "rs2" },
  rd2Dmem: { d: "M420 300 V390 H705 V372", rolle: "rs2" },
  immOut: { d: "M230 460 H615 V84", rolle: "imm" },
  immAmux: { d: "M440 460 V338 H470", rolle: "imm" },
  aluB: { d: "M492 320 H530", rolle: "imm" },
  aluRes: { d: "M600 300 H650", rolle: "rd" },
  aluResUp: { d: "M630 300 V236 H810 V290 H830", rolle: "rd" },
  dmemLes: { d: "M760 320 H830", rolle: "minne" },
  mmuxUt: { d: "M852 305 H880 V560 H340 V410", rolle: "rd" },
  aluKode: { d: "M550 400 V352", rolle: "funct3" },
  aluOpDrop: { d: "M515 214 V400", rolle: "opcode", stiplet: true },
  kbuss: { d: "M385 194 V214 H870", rolle: "opcode", stiplet: true },
  dRegWrite: { d: "M340 214 V240", rolle: "opcode", stiplet: true },
  dAluSrc: { d: "M481 214 V285", rolle: "opcode", stiplet: true },
  dMemToReg: { d: "M841 214 V272", rolle: "opcode", stiplet: true },
  dMemRead: { d: "M690 214 V262", rolle: "opcode", stiplet: true },
  dMemWrite: { d: "M730 214 V262", rolle: "opcode", stiplet: true },
};

// Leser instruksjonen rs2? R-format, sw og beq bruker rs2. lw bruker bare rs1.
function leserRs2(gruppe: Spor["gruppe"]): boolean {
  return gruppe === "R" || gruppe === "sw" || gruppe === "beq";
}

// Verdiene som skrives ved siden av en ledning når den er aktiv. Plasseringen er valgt slik at teksten ikke ligger oppå en ledning.
const VERDI_VEI: Array<{ vei: string; x: number; y: number; anchor: "start" | "end"; rolle: Rolle; tekst: (s: Spor) => string | undefined }> = [
  { vei: "rd1", x: 404, y: 250, anchor: "start", rolle: "rs1", tekst: s => tall(s.rs1Verdi) },
  { vei: "rd2", x: 404, y: 292, anchor: "start", rolle: "rs2", tekst: s => tall(s.rs2Verdi) },
  { vei: "zero", x: 556, y: 236, anchor: "start", rolle: "pc", tekst: s => `Zero ${s.zero ? 1 : 0}` },
  { vei: "aluRes", x: 606, y: 292, anchor: "start", rolle: "rd", tekst: s => tall(s.aluResultat) },
  { vei: "immAmux", x: 446, y: 398, anchor: "start", rolle: "imm", tekst: s => (s.kontroll.ALUSrc === 1 ? String(s.imm) : undefined) },
  { vei: "dmemLes", x: 766, y: 314, anchor: "start", rolle: "minne", tekst: s => (s.minneLest !== undefined ? String(s.minneLest) : undefined) },
];

// Hvilke komponenter og ledninger som er aktive i hvert steg, for en gitt instruksjon.
function aktive(steg: Steg, s: Spor): { komp: Set<string>; veier: Set<string> } {
  const k = s.kontroll;
  const komp = new Set<string>();
  const veier = new Set<string>();
  switch (steg) {
    case "hent":
      ["pc", "imem", "add4"].forEach(x => komp.add(x));
      ["pcImem", "pcAdd4"].forEach(x => veier.add(x));
      break;
    case "kontroll":
      ["ctrl", "actrl"].forEach(x => komp.add(x));
      ["opk", "kbuss", "funct", "aluOpDrop"].forEach(x => veier.add(x));
      if (k.RegWrite === 1) veier.add("dRegWrite");
      if (k.ALUSrc === 1) veier.add("dAluSrc");
      if (k.MemtoReg === 1) veier.add("dMemToReg");
      if (k.MemRead === 1) veier.add("dMemRead");
      if (k.MemWrite === 1) veier.add("dMemWrite");
      if (k.Branch === 1) veier.add("branch");
      break;
    case "les":
      komp.add("regs");
      veier.add("rs1");
      veier.add("rd1");
      if (leserRs2(s.gruppe)) {
        veier.add("rs2");
        veier.add("rd2");
      }
      break;
    case "alu":
      ["alu", "actrl"].forEach(x => komp.add(x));
      ["rd1", "aluKode", "aluB"].forEach(x => veier.add(x));
      if (k.ALUSrc === 1) { komp.add("amux"); veier.add("immAmux"); }
      if (k.ALUSrc === 0) { komp.add("amux"); veier.add("rd2"); }
      if (s.gruppe === "beq") {
        komp.add("bradd");
        komp.add("and");
        ["pcBr", "immOut", "zero", "branch"].forEach(x => veier.add(x));
      }
      break;
    case "minne":
      if (k.MemRead === 1 || k.MemWrite === 1) {
        komp.add("dmem");
        veier.add("aluRes");
      }
      if (k.MemRead === 1) veier.add("dmemLes");
      if (k.MemWrite === 1) veier.add("rd2Dmem");
      break;
    case "skriv":
      if (k.RegWrite === 1) {
        komp.add("regs");
        komp.add("mmux");
        veier.add("mmuxUt");
        veier.add("rd");
        if (k.MemtoReg === 1) veier.add("dmemLes");
        else veier.add("aluResUp");
        if (k.MemtoReg === 1) komp.add("dmem");
      }
      break;
    case "pc":
      ["pcmux", "pc"].forEach(x => komp.add(x));
      veier.add("pcFb");
      if (s.pcKilde === 1) {
        komp.add("bradd");
        komp.add("and");
        veier.add("brMux1");
        veier.add("pcSel");
        veier.add("zero");
      } else {
        veier.add("add4Mux0");
        veier.add("pcSel");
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
  const aluSignal = (s: number | string) => (s === 1 ? "1" : s === 0 ? "0" : "X");
  // En komponent viser verdien sin først i steget der den blir brukt, så figuren ikke røper svaret tidlig.
  const na = (s: Steg) => STEG.indexOf(steg) >= STEG.indexOf(s);
  // Aktive komponenter har pastellfarge og kant i rollefargen. Inaktive har grå kant og nedtonet flate, men teksten er lesbar.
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

  const rom = (id: string, x: number, y: number, w: number, h: number, tittel: string[]) => {
    const st = kompStil(id);
    return (
      <g key={id}>
        <rect x={x} y={y} width={w} height={h} rx={8} fill={st.fill} stroke={st.stroke} strokeWidth={komp.has(id) ? 2.2 : 1.4} opacity={st.op} />
        {tittel.map((t, i) => (
          <text key={i} x={x + w / 2} y={y + 22 + i * 19} textAnchor="middle" style={{ fill: i === 0 ? (komp.has(id) ? st.tekst : "var(--fg)") : st.tekst, fontSize: i === 0 ? 17 : 15, fontWeight: i === 0 ? 700 : 500 }}>
            {t}
          </text>
        ))}
      </g>
    );
  };

  const veiEl = (id: string) => {
    const v = VEI[id];
    const f = veiFarge(id);
    return (
      <path
        key={id}
        d={v.d}
        fill="none"
        stroke={f.stroke}
        strokeWidth={veier.has(id) ? 3.2 : 1.8}
        strokeDasharray={v.stiplet ? "6 4" : undefined}
        opacity={f.op}
        markerEnd={veiMarker(id)}
      />
    );
  };

  return (
    <svg viewBox={`0 0 ${BREDDE} ${HOYDE}`} role="img" aria-label={`Datastien for ${spor.navn}, steg: ${STEG_TITTEL[steg]}`} className="t4160-datasti-svg">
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

      {/* Komponentene */}
      {rom("pc", 40, 250, 60, 70, ["PC", String(spor.pc)])}
      {rom("add4", 150, 40, 100, 44, ["PC + 4", na("hent") ? String(spor.pcPluss4) : ""])}
      {rom("bradd", 560, 40, 100, 44, ["PC + imm", spor.gruppe !== "beq" ? "–" : na("alu") ? String(spor.branchMaal) : ""])}
      {rom("ctrl", 300, 150, 170, 44, ["Kontrollenhet", na("kontroll") ? (spor.gruppe === "R" ? "R-format" : spor.gruppe) : ""])}
      {rom("imem", 120, 250, 110, 110, ["Instr.-minne", `${spor.ord.toString(16).toUpperCase().padStart(8, "0")}`])}
      {rom("regs", 280, 240, 120, 170, [
        "Registerfil",
        na("les") ? `x${spor.felt.rs1} = ${tall(spor.rs1Verdi)}` : "",
        ...(leserRs2(spor.gruppe) && na("les") ? [`x${spor.felt.rs2} = ${tall(spor.rs2Verdi)}`] : []),
        ...(spor.kontroll.RegWrite === 1 && (steg === "skriv" || steg === "pc") ? [`x${spor.felt.rd} ← ${tall(spor.skriveData)}`] : []),
      ])}
      {rom("immgen", 120, 440, 110, 40, ["Imm Gen", spor.gruppe === "R" ? "–" : na("kontroll") ? `imm = ${spor.imm}` : ""])}
      {rom("actrl", 500, 400, 100, 40, ["ALU control", na("kontroll") ? spor.aluKontroll.kode : ""])}
      {rom("alu", 530, 262, 70, 90, ["ALU", na("alu") ? tall(spor.aluResultat) : ""])}
      {rom("dmem", 650, 262, 110, 110, ["Data-minne", !na("minne") ? "" : spor.minneAdresse !== undefined ? `adr ${spor.minneAdresse}` : "ikke i bruk"])}
      {rom("and", 556, 146, 48, 48, ["&", spor.gruppe !== "beq" ? "–" : na("alu") ? (spor.zero ? "1" : "0") : ""])}

      {/* Multipleksere og trapeser */}
      <g>
        <polygon points="820,40 846,52 846,98 820,110" fill={komp.has("pcmux") ? rolleStil("pc").bg : "var(--surface)"} stroke={komp.has("pcmux") ? rolleStil("pc").c : "var(--muted)"} opacity={komp.has("pcmux") ? 1 : 0.5} strokeWidth={komp.has("pcmux") ? 2.2 : 1.4} />
        <text x="833" y="32" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 700 }}>PCSrc</text>
      </g>
      <g>
        <polygon points="470,285 492,297 492,343 470,355" fill={komp.has("amux") ? rolleStil("imm").bg : "var(--surface)"} stroke={komp.has("amux") ? rolleStil("imm").c : "var(--muted)"} opacity={komp.has("amux") ? 1 : 0.5} strokeWidth={komp.has("amux") ? 2.2 : 1.4} />
        <text x="481" y="322" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 700 }}>M</text>
      </g>
      <g>
        <polygon points="830,272 852,284 852,326 830,338" fill={komp.has("mmux") ? rolleStil("rd").bg : "var(--surface)"} stroke={komp.has("mmux") ? rolleStil("rd").c : "var(--muted)"} opacity={komp.has("mmux") ? 1 : 0.5} strokeWidth={komp.has("mmux") ? 2.2 : 1.4} />
        <text x="841" y="310" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 700 }}>M</text>
      </g>

      {/* Verdier på ledningene og feltnavn fra instruksjonen */}
      <text x="255" y="264" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14 }}>rs1</text>
      {leserRs2(spor.gruppe) && <text x="255" y="286" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14 }}>rs2</text>}
      <text x="255" y="330" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14 }}>rd</text>
      <text x="290" y="466" textAnchor="start" style={{ fill: "var(--fg)", fontSize: 14 }}>{k.ALUSrc === 1 && na("kontroll") ? `imm = ${spor.imm}` : ""}</text>

      {/* Kontrollsignalene. Hver etikett står ved sin ledning, under bussen, eller over den der det er plass. */}
      <g style={{ fontSize: 14 }}>
        {[
          { x: 334, y: 232, anchor: "end" as const, navn: "RegWrite", v: k.RegWrite },
          { x: 476, y: 232, anchor: "end" as const, navn: "ALUSrc", v: k.ALUSrc },
          { x: 696, y: 206, anchor: "start" as const, navn: "MemRead", v: k.MemRead },
          { x: 792, y: 206, anchor: "start" as const, navn: "MemWrite", v: k.MemWrite },
          { x: 846, y: 232, anchor: "start" as const, navn: "MemtoReg", v: k.MemtoReg },
          { x: 584, y: 206, anchor: "start" as const, navn: "Branch", v: k.Branch },
        ].map(l => (
          <text key={l.navn} x={l.x} y={l.y} textAnchor={l.anchor} style={{ fill: l.v === 1 ? "var(--fg)" : "var(--muted)", fontSize: 14, fontWeight: l.v === 1 ? 700 : 400, fontStyle: l.v === "X" ? "italic" : "normal" }}>
            {l.navn} {aluSignal(l.v)}
          </text>
        ))}
      </g>

      {/* Verdiene på de viktigste ledningene, bare når ledningen er aktiv i steget */}
      {VERDI_VEI.map(v => {
        const t = veier.has(v.vei) ? v.tekst(spor) : undefined;
        if (t === undefined) return null;
        return (
          <text key={v.vei} x={v.x} y={v.y} textAnchor={v.anchor} style={{ fill: rolleFarge(v.rolle), fontSize: 15, fontWeight: 700 }}>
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
