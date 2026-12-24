import { useState, type ReactNode } from "react";
import { rolleFarge } from "../forelesning-03/riscv";
import { PASTELL_TEKST, brikkeStil, rolleStil, type Rolle } from "../forelesning-03/lec3-farger";
import { ROLLE_FOR } from "../shared/farger";
import { FORLOP, SPOR, SYKEL_BEGRUNNELSE, TILSTANDER, type InstruksjonsType, type KontrollOrd } from "./lec6-logikk";

// Datastien i flersykelprosessoren, tegnet etter figuren «Datasti og kontrollenhet» i forelesningen, som igjen bygger på læreboken.
// Komponentene og ledningene har samme topologi som originalen. Tegningen er laget på nytt i SVG med egne former.
// Hvilke deler som er aktive, avgjøres av kontrollordet i tilstanden. Verdiene i registrene er verdiene etter klokkekanten.

const BREDDE = 1650;
const HOYDE = 1261;

// Hvilke signaler som er aktive: enkeltbit er aktive når de er 1, og to-bit-signaler er aktive når de ikke er X.
type Verdi = KontrollOrd["PCWrite"];
const er1 = (v: Verdi | string) => v === 1;
const definert = (v: Verdi | string) => v !== "X" && v !== "XX";

// Immediate-verdien i eksemplene (fra assembler-linjene i SPOR). R-format har ingen.
const IMM: Record<InstruksjonsType, string | undefined> = { R: undefined, lw: "8", sw: "8", beq: "16" };
// Hvilke registre som leses i hvert format. rs2 leses bare der instruksjonen bruker det.
const REG: Record<InstruksjonsType, { rs1: string; rs2?: string; rd?: string; op: string }> = {
  R: { rs1: "x1", rs2: "x2", rd: "x5", op: "R-type" },
  lw: { rs1: "x2", rd: "x5", op: "lw" },
  sw: { rs1: "x2", rs2: "x5", op: "sw" },
  beq: { rs1: "x1", rs2: "x2", op: "beq" },
};

type Vis = {
  typ: InstruksjonsType;
  steg: number;
  tilstand: number;
  ord: KontrollOrd;
  pc: string;
  pcFoer: string;
  ir: string;
  a: string;
  b: string;
  aluOut: string;
  mdr: string;
  aluA: string;
  aluB: string;
  aluRes: string;
  adresse?: string;
  minneData?: string;
  skrevet: string;
  zero: boolean;
};

// Verdiene i hver syklus. PC, A, B, ALUOut og MDR er verdiene etter klokkekanten, som i tabellen i forelesningen.
// «Før syklusen» brukes for PC-verdien som går ut på adressebussen, siden PC oppdateres på slutten av hentesyklen.
function visning(typ: InstruksjonsType, steg: number): Vis {
  const spor = SPOR[typ];
  const s = spor.steg[steg];
  const forrige = steg > 0 ? spor.steg[steg - 1] : undefined;
  const ord = TILSTANDER[s.tilstand].ord;
  const pcFoer = Number(forrige ? forrige.PC : s.PC) - (forrige ? 0 : 4);
  const imm = IMM[typ];
  const minne = ord.MemRead === 1 || ord.MemWrite === 1;

  let aluB = "–";
  if (ord.ALUSrcB === "00") aluB = s.B;
  else if (ord.ALUSrcB === "01") aluB = "4";
  else if (ord.ALUSrcB === "10") aluB = imm ?? "–";
  const aluA = ord.ALUSrcA === 1 ? s.A : String(pcFoer);

  let aluRes = "–";
  if (s.tilstand === 0) aluRes = String(pcFoer + 4);
  else if (s.tilstand === 1) aluRes = String(pcFoer + Number(imm ?? 0));
  else if (s.tilstand === 2) aluRes = String(Number(s.A) + Number(imm ?? 0));
  else if (s.tilstand === 6) aluRes = String(Number(s.A) + Number(s.B));
  else if (s.tilstand === 8) aluRes = String(Number(s.A) - Number(s.B));

  let minneData: string | undefined;
  if (s.tilstand === 0) minneData = s.IR;
  else if (s.tilstand === 3) minneData = s.MDR;
  else if (s.tilstand === 5) minneData = s.B;

  return {
    typ, steg, tilstand: s.tilstand, ord,
    pc: s.PC, pcFoer: String(pcFoer), ir: s.IR, a: s.A, b: s.B, aluOut: s.ALUOut, mdr: s.MDR,
    aluA, aluB, aluRes,
    adresse: minne ? (ord.IorD === 1 ? s.ALUOut : String(pcFoer)) : undefined,
    minneData,
    skrevet: s.skrevet,
    zero: s.tilstand === 8 && s.A === s.B,
  };
}

// Delene i figuren. Hver id brukes både i aktive() og i tegningen.
type KompId = "pc" | "mIorD" | "mem" | "ir" | "mdr" | "reg" | "A" | "B" | "mAluA" | "mAluB" | "const4" | "immgen" | "alu" | "aluctrl" | "aluOut" | "mPcSrc" | "mMemToReg" | "andG" | "orG" | "ctrl";
type VeiId = string;

// Hvilke deler og ledninger som er aktive i en syklus. Reglene følger kontrollordet i tilstanden.
function aktive(v: Vis): { komp: Set<KompId>; veier: Set<VeiId> } {
  const o = v.ord;
  const alu = o.ALUOp !== "XX";
  const lese = v.tilstand === 1;
  const minne = er1(o.MemRead) || er1(o.MemWrite);
  const skriv = er1(o.RegWrite);
  const pcSkriv = er1(o.PCWrite) || (er1(o.PCWriteCond) && v.zero);
  const komp = new Set<KompId>();
  const veier = new Set<VeiId>();

  if (er1(o.PCWrite) || v.tilstand === 8 || (o.ALUSrcA === 0 && alu) || (o.IorD === 0 && minne)) komp.add("pc");
  if (minne) { komp.add("mIorD"); komp.add("mem"); }
  if (er1(o.IRWrite) || lese || skriv || o.ALUSrcB === "10" || o.ALUOp === "10") komp.add("ir");
  if (skriv || lese) komp.add("reg");
  if (lese || (er1(o.ALUSrcA) && alu) || er1(o.MemWrite)) komp.add("A");
  if (lese || (o.ALUSrcB === "00" && alu) || er1(o.MemWrite)) komp.add("B");
  if (alu) { komp.add("mAluA"); komp.add("mAluB"); komp.add("alu"); komp.add("aluctrl"); }
  if (o.ALUSrcB === "01") komp.add("const4");
  if (o.ALUSrcB === "10") komp.add("immgen");
  if (alu || er1(o.MemRead) && o.IorD === 1 || (skriv && o.MemToReg === 0) || o.PCSource === "01") komp.add("aluOut");
  if (pcSkriv) komp.add("mPcSrc");
  if (skriv) komp.add("mMemToReg");
  if (er1(o.PCWriteCond)) komp.add("andG");
  if (er1(o.PCWrite) || er1(o.PCWriteCond)) komp.add("orG");
  komp.add("ctrl");

  // Ledninger
  if (o.IorD === 0 && minne) veier.add("pcImem");
  if (minne) veier.add("memAdr");
  if (minne && o.IorD === 1) veier.add("aloImem");
  if (er1(o.IRWrite)) veier.add("memIr");
  if (er1(o.MemRead) && o.IorD === 1) veier.add("memMdr");
  if (o.ALUSrcA === 0 && alu) veier.add("pcAluA");
  if (o.ALUSrcA === 1 && alu) veier.add("aAluA");
  if (o.ALUSrcB === "00" && alu) veier.add("bAluB");
  if (o.ALUSrcB === "01") veier.add("c4AluB");
  if (o.ALUSrcB === "10" && alu) veier.add("immAluB");
  if (alu) { veier.add("aluAIn"); veier.add("aluBIn"); veier.add("aluCtrlAlu"); veier.add("aluRes"); }
  if (lese) { veier.add("rs1Rd"); veier.add("rdA"); if (REG[v.typ].rs2) { veier.add("rs2Rd"); veier.add("rdB"); } }
  if (lese) veier.add("opCtrl");
  if (o.ALUOp === "10") veier.add("funct");
  if (o.ALUSrcB === "10" && alu) veier.add("immGen");
  if (skriv) { veier.add("rdWrite"); veier.add("mmuxWd"); }
  if (skriv && o.MemToReg === 1) veier.add("mdrMux1");
  if (skriv && o.MemToReg === 0) veier.add("aluOutMux0");
  if (er1(o.MemWrite)) veier.add("bMem");
  if (o.PCSource === "01") veier.add("aluOutPcSrc1");
  if (o.PCSource === "00" && (er1(o.PCWrite) || er1(o.PCWriteCond))) veier.add("aluResPcSrc0");
  if (pcSkriv) veier.add("pcSrcPc");
  if (er1(o.PCWriteCond)) veier.add("zeroAnd");
  if (er1(o.PCWriteCond) && v.zero) veier.add("andOr");
  if (pcSkriv) veier.add("orPc");

  // Kontrollsignalene: ledningen fra kontrollenheten er aktiv når signalet er definert og ikke 0.
  if (definert(o.PCWriteCond) && er1(o.PCWriteCond)) veier.add("ctlPCWriteCond");
  if (er1(o.PCWrite)) veier.add("ctlPCWrite");
  if (er1(o.IorD)) veier.add("ctlIorD");
  if (er1(o.MemRead)) veier.add("ctlMemRead");
  if (er1(o.MemWrite)) veier.add("ctlMemWrite");
  if (definert(o.MemToReg) && o.MemToReg !== "X") veier.add("ctlMemtoReg");
  if (er1(o.IRWrite)) veier.add("ctlIRWrite");
  if (o.PCSource !== "XX" && o.PCSource !== "00") veier.add("ctlPCSource");
  if (alu && o.ALUOp !== "00") veier.add("ctlALUOp");
  if (o.ALUSrcB !== "XX" && o.ALUSrcB !== "00") veier.add("ctlALUSrcB");
  if (er1(o.ALUSrcA)) veier.add("ctlALUSrcA");
  if (er1(o.RegWrite)) veier.add("ctlRegWrite");
  return { komp, veier };
}

// Linjene i figuren, med koordinatene i figurens eget rutenett. Hver linje har en rolle, som gir farge når den er aktiv.
const VEI: Record<VeiId, { d: string; rolle: Rolle }> = {
  // Kontrollsignaler fra kontrollenheten (fiolette, fordi de kommer fra opcode)
  ctlPCWriteCond: { d: "M645 130 H372", rolle: "opcode" },
  ctlPCWrite: { d: "M636 172 H262", rolle: "opcode" },
  ctlIorD: { d: "M632 215 H152 V548", rolle: "opcode" },
  ctlMemRead: { d: "M631 262 H247 V590", rolle: "opcode" },
  ctlMemWrite: { d: "M636 308 H323 V590", rolle: "opcode" },
  ctlMemtoReg: { d: "M645 355 H371 V1118 H720 V985", rolle: "opcode" },
  ctlIRWrite: { d: "M663 398 H490 V490", rolle: "opcode" },
  ctlPCSource: { d: "M757 130 H1592 V350", rolle: "opcode" },
  ctlALUOp: { d: "M768 183 H1398 V1160 H1280 V1114", rolle: "opcode" },
  ctlALUSrcB: { d: "M771 245 H1123 V520 H1218 V945 H1175 V892", rolle: "opcode" },
  ctlALUSrcA: { d: "M768 297 H1148 V562", rolle: "opcode" },
  ctlRegWrite: { d: "M758 350 H975 V561", rolle: "opcode" },
  // Kontrollenheten leser opcode fra IR, og AND- og OR-porten styrer PC-skrivingen
  opCtrl: { d: "M567 530 H701 V428", rolle: "opcode" },
  zeroAnd: { d: "M1385 680 H1410 V38 H422 V100 H372", rolle: "funct3" },
  andOr: { d: "M310 115 H290 V140 H262", rolle: "opcode" },
  orPc: { d: "M195 155 H60 V497", rolle: "pc" },
  // PC og hentesyklen
  pcImem: { d: "M90 573 H128", rolle: "pc" },
  pcAluA: { d: "M103 573 V448 H1093 V585 H1120", rolle: "pc" },
  pcSrcPc: { d: "M1624 437 H1640 V18 H5 V573 H33", rolle: "pc" },
  aluResPcSrc0: { d: "M1423 742 V377 H1562", rolle: "funct3" },
  aluOutPcSrc1: { d: "M1572 740 H1585 V552 H1532 V430 H1562", rolle: "rd" },
  // Minne
  memAdr: { d: "M176 617 H207", rolle: "minne" },
  aloImem: { d: "M1585 740 V1238 H90 V662 H128", rolle: "rd" },
  memIr: { d: "M360 722 H412", rolle: "minne" },
  memMdr: { d: "M385 722 V1005 H420", rolle: "minne" },
  mdrMux1: { d: "M543 1005 H625 V967 H698", rolle: "minne" },
  aluOutMux0: { d: "M1585 740 V1238 H658 V870 H698", rolle: "rd" },
  mmuxWd: { d: "M746 872 H770 V855 H792", rolle: "rd" },
  bMem: { d: "M1093 795 V1218 H177 V805 H207", rolle: "rs2" },
  // Instruksjonsregisteret og registerfila
  rs1Rd: { d: "M567 602 H792", rolle: "rs1" },
  rs2Rd: { d: "M567 685 H792", rolle: "rs2" },
  rdWrite: { d: "M567 747 H792", rolle: "rd" },
  immGen: { d: "M584 747 V1040 H790", rolle: "imm" },
  funct: { d: "M584 1040 V1198 H1160 V1030 H1222", rolle: "funct3" },
  rdA: { d: "M1012 645 H1032", rolle: "rs1" },
  rdB: { d: "M1012 795 H1032", rolle: "rs2" },
  // ALU og ALU-innganger
  aAluA: { d: "M1088 645 H1100 V672 H1120", rolle: "rs1" },
  bAluB: { d: "M1088 795 H1143", rolle: "rs2" },
  c4AluB: { d: "M1108 849 H1126 V826 H1143", rolle: "imm" },
  immAluB: { d: "M902 1040 H955 V935 H1048 V862 H1143", rolle: "imm" },
  aluAIn: { d: "M1172 645 H1245", rolle: "funct3" },
  aluBIn: { d: "M1205 800 H1245", rolle: "funct3" },
  aluCtrlAlu: { d: "M1338 1030 H1362 V780", rolle: "funct3" },
  aluRes: { d: "M1385 742 H1462", rolle: "rd" },
};

// Komponentene. Rollen bestemmer fargen når komponenten er aktiv.
const ROLLE: Record<KompId, Rolle> = {
  pc: "pc", mIorD: "minne", mem: "minne", ir: "opcode", mdr: "minne", reg: "rs1", A: "rs1", B: "rs2",
  mAluA: "funct3", mAluB: "funct3", const4: "imm", immgen: "imm", alu: "funct3", aluctrl: "funct3",
  aluOut: "rd", mPcSrc: "pc", mMemToReg: "rd", andG: "opcode", orG: "opcode", ctrl: "opcode",
};

const OP_TEKST: Record<InstruksjonsType, string> = { R: "R-type", lw: "lw", sw: "sw", beq: "beq" };

// Tekstelement med standard størrelse og farge. Fargene er inline, så fl-root-regelen for SVG-tekst ikke overstyrer dem.
function T({ x, y, children, size = 26, bold = false, anchor = "middle", farge = "var(--fg)", mono = false, kant }: {
  x: number; y: number; children: ReactNode; size?: number; bold?: boolean; anchor?: "start" | "middle" | "end"; farge?: string; mono?: boolean; kant?: string;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} style={{ fill: farge, fontSize: size, fontWeight: bold ? 600 : 400, fontFamily: mono ? "ui-monospace, monospace" : undefined,
      ...(kant ? { stroke: kant, strokeWidth: 6, strokeLinejoin: "round", paintOrder: "stroke" } : {}) }}>
      {children}
    </text>
  );
}

// Datastien. Uten syklus vises alle delene nedtonet, slik at figuren kan brukes som oversikt.
export function FlersyklusDatasti({ vis }: { vis?: Vis }) {
  const { komp, veier } = vis ? aktive(vis) : { komp: new Set<KompId>(), veier: new Set<VeiId>() };
  const o = vis?.ord;
  const kst = (id: KompId) => {
    const r = ROLLE[id];
    if (!komp.has(id)) return { fill: "var(--surface)", stroke: "var(--muted)", op: 0.6, sw: 2.2 };
    return { fill: rolleStil(r).bg, stroke: rolleStil(r).c, op: 1, sw: 4.5 };
  };
  // Tekst inni en komponent. En aktiv komponent er pastell i begge moduser, og trenger mørk tekst. Ellers følger teksten temaet.
  const navn = (id: KompId) => (komp.has(id) ? PASTELL_TEKST : "var(--fg)");
  const verdi = (id: KompId, r: Rolle) => (komp.has(id) ? rolleStil(r).c : rolleFarge(r));
  // Tekst som stikker utenfor en aktiv komponent, får en kant i komponentens bakgrunn, så den er lesbar også utenfor.
  const kant = (id: KompId) => (komp.has(id) ? rolleStil(ROLLE[id]).bg : undefined);
  const vst = (id: VeiId) => {
    const l = VEI[id];
    if (!veier.has(id)) return { stroke: "var(--muted)", op: 0.45, sw: 2.6 };
    return { stroke: rolleFarge(l.rolle), op: 1, sw: 6.5 };
  };
  const marker = (id: VeiId) => (veier.has(id) ? `url(#f6pil-${VEI[id].rolle})` : "url(#f6pil-inaktiv)");
  const sig = (navn: string, v: string | number | undefined, veiId: string, x: number, y: number, anchor: "start" | "end") => {
    const aktivt = veier.has(veiId);
    return (
      <text x={x} y={y} textAnchor={anchor} style={{ fill: aktivt ? rolleFarge("opcode") : "var(--muted)", fontSize: 24, fontWeight: aktivt ? 600 : 400 }}>
        {navn}{v !== undefined ? ` = ${v}` : ""}
      </text>
    );
  };
  const veiEl = (id: VeiId) => {
    const f = vst(id);
    return <path key={id} d={VEI[id].d} fill="none" stroke={f.stroke} strokeWidth={f.sw} strokeLinejoin="round" strokeLinecap="round" opacity={f.op} markerEnd={marker(id)} />;
  };
  const vt = (x: number, y: number, t: string, farge = "var(--fg)", bold = false, size = 26, anchor: "start" | "middle" | "end" = "middle", kant?: string) => (
    <T key={`${x}-${y}-${t}`} x={x} y={y} size={size} bold={bold} farge={farge} anchor={anchor} kant={kant}>{t}</T>
  );

  return (
    <svg viewBox={`0 0 ${BREDDE} ${HOYDE}`} role="img" aria-label={vis ? `Datastien i flersykelprosessoren, syklus med tilstand ${vis.tilstand}` : "Datastien i flersykelprosessoren"} className="t4160-f6-svg">
      <defs>
        {(["pc", "opcode", "rs1", "rs2", "rd", "imm", "funct3", "minne"] as Rolle[]).map(r => (
          <marker key={r} id={`f6pil-${r}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" style={{ fill: rolleFarge(r) }} />
          </marker>
        ))}
        <marker id="f6pil-inaktiv" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--muted)" />
        </marker>
      </defs>

      {/* Ledningene først, slik at komponentene ligger over dem */}
      {Object.keys(VEI).map(veiEl)}

      {/* Kontrollsignalene langs ledningene fra kontrollenheten */}
      {sig("PCWriteCond", o?.PCWriteCond, "ctlPCWriteCond", 620, 122, "end")}
      {sig("PCWrite", o?.PCWrite, "ctlPCWrite", 620, 164, "end")}
      {sig("IorD", o?.IorD, "ctlIorD", 620, 207, "end")}
      {sig("MemRead", o?.MemRead, "ctlMemRead", 620, 254, "end")}
      {sig("MemWrite", o?.MemWrite, "ctlMemWrite", 620, 300, "end")}
      {sig("MemtoReg", o?.MemToReg, "ctlMemtoReg", 620, 347, "end")}
      {sig("IRWrite", o?.IRWrite, "ctlIRWrite", 640, 390, "end")}
      {sig("PCSource", o?.PCSource, "ctlPCSource", 1400, 122, "end")}
      {sig("ALUOp", o?.ALUOp, "ctlALUOp", 1380, 175, "end")}
      {sig("ALUSrcB", o?.ALUSrcB, "ctlALUSrcB", 950, 237, "end")}
      {sig("ALUSrcA", o?.ALUSrcA, "ctlALUSrcA", 1130, 289, "end")}
      {sig("RegWrite", o?.RegWrite, "ctlRegWrite", 900, 342, "end")}

      {/* PC */}
      <g>
        <rect x={33} y={497} width={57} height={151} rx={6} fill={kst("pc").fill} stroke={kst("pc").stroke} strokeWidth={kst("pc").sw} opacity={kst("pc").op} />
        {vt(61, 565, "PC", navn("pc"), true, 30)}
        {vis && vt(61, 612, vis.pc, verdi("pc", "pc"), true, 34)}
      </g>

      {/* Mux før minnet (IorD): 0 er PC, 1 er ALUOut */}
      <g>
        <rect x={128} y={548} width={48} height={140} rx={24} fill={kst("mIorD").fill} stroke={kst("mIorD").stroke} strokeWidth={kst("mIorD").sw} opacity={kst("mIorD").op} />
        {vt(152, 580, "0", navn("mIorD"), true, 26)}
        {vt(152, 662, "1", navn("mIorD"), true, 26)}
      </g>

      {/* Minnet: adresse inn, MemData ut, skrivedata inn */}
      <g>
        <rect x={207} y={590} width={153} height={262} rx={6} fill={kst("mem").fill} stroke={kst("mem").stroke} strokeWidth={kst("mem").sw} opacity={kst("mem").op} />
        {vt(216, 618, "Address", navn("mem"), false, 24, "start")}
        {vis && vis.adresse !== undefined && vt(216, 652, `adr ${vis.adresse}`, verdi("mem", "minne"), true, 26, "start")}
        {vt(283, 700, "Memory", navn("mem"), true, 28)}
        {vt(243, 728, "MemData", navn("mem"), false, 24, "start")}
        {vt(216, 800, "Write", navn("mem"), false, 24, "start")}
        {vt(216, 826, "data", navn("mem"), false, 24, "start")}
        {vis && vis.typ === "sw" && vis.tilstand === 5 && vt(283, 848, `data ${vis.b}`, verdi("mem", "minne"), true, 26)}
      </g>

      {/* Minnedata, vist under minnet når den er i bruk */}
      {vis && vis.minneData !== undefined && (vis.tilstand === 0 || vis.tilstand === 3) && (
        vt(283, 760, vis.tilstand === 0 ? `instr. ${vis.ir}` : `les ${vis.minneData}`, verdi("mem", "minne"), true, vis.tilstand === 0 ? 20 : 26, "middle", kant("mem"))
      )}

      {/* Instruksjonsregisteret med feltene */}
      <g>
        <rect x={412} y={490} width={155} height={387} rx={4} fill={kst("ir").fill} stroke={kst("ir").stroke} strokeWidth={kst("ir").sw} opacity={kst("ir").op} />
        {vt(432, 517, "Instruction", navn("ir"), false, 24, "start")}
        {vt(432, 545, "[6–0]", navn("ir"), false, 24, "start")}
        {vt(432, 589, "Instruction", navn("ir"), false, 24, "start")}
        {vt(432, 617, "[19–15]", navn("ir"), false, 24, "start")}
        {vt(432, 672, "[24–20]", navn("ir"), false, 24, "start")}
        {vt(432, 734, "Instruction", navn("ir"), false, 24, "start")}
        {vt(432, 762, "[11–7]", navn("ir"), false, 24, "start")}
        {vt(490, 826, "Instruction", navn("ir"), true, 26)}
        {vt(490, 856, "register", navn("ir"), true, 26)}
      </g>
      {vt(490, 925, "Instruction [31–0]", "var(--fg)", false, 24)}
      {vis && vt(490, 955, vis.ir, rolleFarge("opcode"), true, 22)}

      {/* MDR */}
      <g>
        <rect x={420} y={977} width={123} height={106} rx={4} fill={kst("mdr").fill} stroke={kst("mdr").stroke} strokeWidth={kst("mdr").sw} opacity={kst("mdr").op} />
        {vt(481, 998, "Memory", navn("mdr"), true, 22)}
        {vt(481, 1023, "data", navn("mdr"), true, 22)}
        {vt(481, 1046, "register", navn("mdr"), true, 22)}
        {vis && vt(481, 1074, vis.mdr, verdi("mdr", "minne"), true, 26)}
      </g>

      {/* Registerfila */}
      <g>
        <rect x={792} y={561} width={220} height={334} rx={4} fill={kst("reg").fill} stroke={kst("reg").stroke} strokeWidth={kst("reg").sw} opacity={kst("reg").op} />
        {vt(805, 592, "Read", navn("reg"), false, 24, "start")}
        {vt(805, 620, "register 1", navn("reg"), false, 24, "start")}
        {vt(805, 680, "Read", navn("reg"), false, 24, "start")}
        {vt(805, 706, "register 2", navn("reg"), false, 24, "start")}
        {vt(805, 740, "Write", navn("reg"), false, 24, "start")}
        {vt(805, 766, "register", navn("reg"), false, 24, "start")}
        {vt(805, 842, "Write", navn("reg"), false, 24, "start")}
        {vt(805, 868, "data", navn("reg"), false, 24, "start")}
        {vt(1003, 612, "Read", navn("reg"), false, 24, "end")}
        {vt(1003, 638, "data 1", navn("reg"), false, 24, "end")}
        {vt(1003, 762, "Read", navn("reg"), false, 24, "end")}
        {vt(1003, 788, "data 2", navn("reg"), false, 24, "end")}
        {vt(880, 548, "Registerfil", "var(--fg)", true, 26)}
      </g>
      {vis && veier.has("rs1Rd") && vt(906, 930, `Les: ${[REG[vis.typ].rs1, REG[vis.typ].rs2].filter(Boolean).join(", ")}`, rolleFarge("rs1"), true, 24)}
      {vis && veier.has("rdWrite") && vis.skrevet !== "–" && vt(906, 962, `Skriv: ${vis.skrevet}`, rolleFarge("rd"), true, 24)}

      {/* A og B */}
      <g>
        <rect x={1032} y={614} width={56} height={62} rx={4} fill={kst("A").fill} stroke={kst("A").stroke} strokeWidth={kst("A").sw} opacity={kst("A").op} />
        {vt(1060, 603, "A", "var(--fg)", true, 24)}
        {vis && vt(1060, 655, vis.a, verdi("A", "rs1"), true, 28)}
        <rect x={1032} y={764} width={56} height={60} rx={4} fill={kst("B").fill} stroke={kst("B").stroke} strokeWidth={kst("B").sw} opacity={kst("B").op} />
        {vt(1060, 753, "B", "var(--fg)", true, 24)}
        {vis && vt(1060, 803, vis.b, verdi("B", "rs2"), true, 28)}
      </g>

      {/* Multiplekser for ALU-innganger */}
      <g>
        <rect x={1120} y={561} width={52} height={140} rx={24} fill={kst("mAluA").fill} stroke={kst("mAluA").stroke} strokeWidth={kst("mAluA").sw} opacity={kst("mAluA").op} />
        {vt(1146, 592, "0", navn("mAluA"), true, 26)}
        {vt(1146, 672, "1", navn("mAluA"), true, 26)}
        {vt(1146, 540, "ALUSrcA", "var(--muted)", false, 20)}
      </g>
      <g>
        <rect x={1143} y={765} width={62} height={125} rx={26} fill={kst("mAluB").fill} stroke={kst("mAluB").stroke} strokeWidth={kst("mAluB").sw} opacity={kst("mAluB").op} />
        {vt(1174, 800, "0", navn("mAluB"), true, 26)}
        {vt(1174, 832, "1", navn("mAluB"), true, 26)}
        {vt(1174, 868, "2", navn("mAluB"), true, 26)}
        {vt(1174, 912, "ALUSrcB", "var(--muted)", false, 20)}
      </g>
      <g>
        <rect x={1074} y={836} width={34} height={26} rx={4} fill={kst("const4").fill} stroke={kst("const4").stroke} strokeWidth={kst("const4").sw} opacity={kst("const4").op} />
        {vt(1091, 856, "4", navn("const4"), true, 22)}
      </g>

      {/* Immediate-generatoren */}
      <g>
        <ellipse cx={846} cy={1040} rx={56} ry={100} fill={kst("immgen").fill} stroke={kst("immgen").stroke} strokeWidth={kst("immgen").sw} opacity={kst("immgen").op} />
        {vt(846, 1030, "Imm", navn("immgen"), true, 26)}
        {vt(846, 1060, "Gen", navn("immgen"), true, 26)}
        {vis && komp.has("immgen") && vt(846, 1096, `imm ${IMM[vis.typ] ?? "–"}`, verdi("immgen", "imm"), true, 22)}
      </g>

      {/* ALU og ALUOut */}
      <g>
        <polygon points="1245,605 1385,680 1385,760 1245,835 1245,765 1272,720 1245,675" fill={kst("alu").fill} stroke={kst("alu").stroke} strokeWidth={kst("alu").sw} opacity={kst("alu").op} />
        {vt(1305, 712, "ALU", navn("alu"), true, 28)}
        {vis && komp.has("alu") && vt(1305, 770, vis.aluRes, verdi("alu", "funct3"), true, 30)}
        {vis && komp.has("alu") && vt(1305, 600, `${vis.aluA} ${vis.aluB}`, "var(--muted)", false, 20)}
        {vt(1348, 672, "Zero", navn("alu"), false, 20, "middle", kant("alu"))}
        {vt(1340, 738, "ALU result", navn("alu"), false, 20, "middle", kant("alu"))}
      </g>
      <g>
        <rect x={1462} y={700} width={110} height={78} rx={4} fill={kst("aluOut").fill} stroke={kst("aluOut").stroke} strokeWidth={kst("aluOut").sw} opacity={kst("aluOut").op} />
        {vt(1517, 732, "ALUOut", navn("aluOut"), true, 24)}
        {vis && vt(1517, 772, vis.aluOut, verdi("aluOut", "rd"), true, 28)}
      </g>

      {/* Kontrollenheten: utganger øverst, Op inn nederst */}
      <g>
        <ellipse cx={701} cy={242} rx={70} ry={186} fill={kst("ctrl").fill} stroke={kst("ctrl").stroke} strokeWidth={kst("ctrl").sw} opacity={kst("ctrl").op} />
        {vt(701, 178, "Outputs", navn("ctrl"), false, 24)}
        {vt(701, 250, "Control", navn("ctrl"), true, 28)}
        {vt(701, 318, "Op", navn("ctrl"), false, 24)}
        {vt(701, 346, "[6–0]", navn("ctrl"), false, 24)}
        {vis && vt(701, 392, OP_TEKST[vis.typ], verdi("ctrl", "opcode"), true, 22)}
      </g>

      {/* Porter for PC-skrivingen: AND (PCWriteCond og Zero), OR (PCWrite og AND) */}
      <g>
        <path d="M372 85 H340 A30 30 0 0 0 340 145 H372 Z" fill={kst("andG").fill} stroke={kst("andG").stroke} strokeWidth={kst("andG").sw} opacity={kst("andG").op} />
        <path d="M262 125 Q232 152 262 182 Q205 176 195 155 Q205 134 262 125 Z" fill={kst("orG").fill} stroke={kst("orG").stroke} strokeWidth={kst("orG").sw} opacity={kst("orG").op} />
      </g>

      {/* Multiplekserne for PC og skrivedata */}
      <g>
        <rect x={1562} y={350} width={62} height={145} rx={24} fill={kst("mPcSrc").fill} stroke={kst("mPcSrc").stroke} strokeWidth={kst("mPcSrc").sw} opacity={kst("mPcSrc").op} />
        {vt(1592, 384, "0", navn("mPcSrc"), true, 26)}
        {vt(1592, 440, "1", navn("mPcSrc"), true, 26)}
      </g>
      <g>
        <rect x={698} y={845} width={48} height={140} rx={24} fill={kst("mMemToReg").fill} stroke={kst("mMemToReg").stroke} strokeWidth={kst("mMemToReg").sw} opacity={kst("mMemToReg").op} />
        {vt(722, 877, "0", navn("mMemToReg"), true, 26)}
        {vt(722, 974, "1", navn("mMemToReg"), true, 26)}
      </g>

      {/* Forklaring av ledningene inne i figuren */}
      {vt(1260, 1215, "Ledningen fra ALUOut går også til minnet og PC", "var(--muted)", false, 22)}
      {vt(1260, 1240, "Aktiv komponent og ledning har rollefarge", "var(--muted)", false, 22)}
    </svg>
  );
}

// Tilstandsdiagrammet: tilstandene 0 til 8, med overgangene fra figuren i læreboken. Aktiv tilstand og overgangen til den er markert.
// Navnet plasseres under, til venstre eller oppe til høyre, slik at ingen pil går gjennom teksten.
type NavnPlass = "under" | "venstre" | "hoyre-over";
const NODER: Record<number, { x: number; y: number; navn: string; plass?: NavnPlass }> = {
  0: { x: 62, y: 60, navn: "Hent" },
  1: { x: 200, y: 60, navn: "Dekod", plass: "hoyre-over" },
  2: { x: 80, y: 170, navn: "Adresse", plass: "venstre" },
  6: { x: 200, y: 170, navn: "Utfør R", plass: "venstre" },
  8: { x: 330, y: 170, navn: "beq" },
  3: { x: 40, y: 280, navn: "Les minne", plass: "venstre" },
  5: { x: 140, y: 280, navn: "Skriv minne" },
  7: { x: 260, y: 280, navn: "Skriv reg." },
  4: { x: 40, y: 360, navn: "Skriv reg.", plass: "venstre" },
};
const KANTER: Array<{ fra: number; til: number; tekst: string; lx?: number; ly?: number; anker?: "end" | "middle" }> = [
  { fra: 0, til: 1, tekst: "" },
  { fra: 1, til: 2, tekst: "lw, sw", lx: 124, ly: 122, anker: "end" },
  { fra: 1, til: 6, tekst: "R" },
  { fra: 1, til: 8, tekst: "beq" },
  { fra: 2, til: 3, tekst: "lw" },
  { fra: 2, til: 5, tekst: "sw", lx: 132, ly: 226 },
  { fra: 3, til: 4, tekst: "" },
  { fra: 6, til: 7, tekst: "" },
];
const RADIUS = 26;

export function FlersyklusTilstander({ tilstand, forrige }: { tilstand?: number; forrige?: number }) {
  return (
    <svg viewBox="-60 0 480 400" role="img" aria-label="Tilstandsdiagrammet for kontrollenheten, med tilstandene 0 til 8" className="t4160-f6-tilstand-svg">
      <defs>
        <marker id="f6tilst-pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--muted)" />
        </marker>
        <marker id="f6tilst-pil-aktiv" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" style={{ fill: rolleFarge("pc") }} />
        </marker>
      </defs>
      {KANTER.map(k => {
        const a = NODER[k.fra];
        const b = NODER[k.til];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const lengde = Math.hypot(dx, dy);
        const ux = dx / lengde;
        const uy = dy / lengde;
        const x1 = a.x + ux * RADIUS;
        const y1 = a.y + uy * RADIUS;
        const x2 = b.x - ux * (RADIUS + 4);
        const y2 = b.y - uy * (RADIUS + 4);
        const aktiv = tilstand !== undefined && forrige !== undefined && k.fra === forrige && k.til === tilstand;
        const mx = k.lx ?? (a.x + b.x) / 2 + (k.tekst ? -8 : 0);
        const my = k.ly ?? (a.y + b.y) / 2 - 6;
        return (
          <g key={`${k.fra}-${k.til}`}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: aktiv ? rolleFarge("pc") : "var(--muted)" }} strokeWidth={aktiv ? 4 : 1.8} opacity={aktiv ? 1 : 0.6} markerEnd={aktiv ? "url(#f6tilst-pil-aktiv)" : "url(#f6tilst-pil)"} />
            {k.tekst && <text x={mx} y={my} textAnchor={k.anker ?? "middle"} style={{ fill: "var(--muted)", fontSize: 13 }}>{k.tekst}</text>}
          </g>
        );
      })}
      {Object.entries(NODER).map(([id, n]) => {
        const t = Number(id);
        const aktiv = t === tilstand;
        return (
          <g key={id}>
            <circle cx={n.x} cy={n.y} r={RADIUS} style={{ fill: aktiv ? rolleStil(ROLLE_FOR.tilstand).bg : "var(--surface)", stroke: aktiv ? rolleStil(ROLLE_FOR.tilstand).c : "var(--muted)" }} strokeWidth={aktiv ? 4 : 1.8} opacity={aktiv || tilstand === undefined ? 1 : 0.6} />
            <text x={n.x} y={n.y + 7} textAnchor="middle" style={{ fill: aktiv ? rolleStil(ROLLE_FOR.tilstand).tekst : "var(--fg)", fontSize: 18, fontWeight: 600 }}>{id}</text>
            <text x={n.plass === "venstre" ? n.x - RADIUS - 6 : n.plass === "hoyre-over" ? n.x + RADIUS + 6 : n.x} y={n.plass === "venstre" ? n.y + 4 : n.plass === "hoyre-over" ? n.y - 10 : n.y + RADIUS + 16} textAnchor={n.plass === "venstre" ? "end" : n.plass === "hoyre-over" ? "start" : "middle"} style={{ fill: aktiv ? "var(--fg)" : "var(--muted)", fontSize: 12, fontWeight: aktiv ? 600 : 400 }}>{n.navn}</text>
          </g>
        );
      })}
    </svg>
  );
}

// Forklaringen i hver tilstand. Den peker på signalene i kontrollordet, slik at figuren og teksten stemmer.
function forklaring(v: Vis): string {
  switch (v.tilstand) {
    case 0: return "Hent instruksjonen. PC går til minnet (IorD = 0), og instruksjonen lagres i IR (IRWrite = 1). ALU-en regner PC + 4, og resultatet skrives tilbake til PC.";
    case 1: return "Dekod og les registre. Opcode går til kontrollenheten, og rs1 og rs2 leses til A og B. ALU-en regner PC + imm, som bare brukes hvis beq hopper.";
    case 2: return "Beregn minneadressen. ALU-en legger A sammen med imm (ALUSrcA = 1, ALUSrcB = 10). Adressen lagres i ALUOut.";
    case 3: return "Les minne. Adressen fra ALUOut går til minnet (IorD = 1), og verdien lagres i MDR.";
    case 4: return "Skriv fra minne til register. MDR går via MemtoReg = 1 til Write data, og registeret får verdien (RegWrite = 1).";
    case 5: return "Skriv til minne. Adressen fra ALUOut (IorD = 1) og verdien fra B går til minnet (MemWrite = 1).";
    case 6: return "Utfør R-type. ALU-en regner A op B (ALUSrcA = 1, ALUSrcB = 00, ALUOp = 10). Resultatet lagres i ALUOut.";
    case 7: return "Skriv resultatet til register. ALUOut går via MemtoReg = 0 til Write data, og registeret får verdien (RegWrite = 1).";
    case 8: return "Fullfør beq. ALU-en trekker B fra A. Når Zero er 1, og PCWriteCond er 1, skrives ALUOut (målet) til PC (PCSource = 1).";
    default: return "";
  }
}

// Regningen i syklusen, med tallene fra eksempelet. Viser hvor verdiene kommer fra og hva ALU-en regner.
function tallsetning(v: Vis): string {
  switch (v.tilstand) {
    case 0: return `Regning: PC ${v.pcFoer} + 4 = ${v.aluRes}.`;
    case 1: return v.typ === "beq" ? `Regning: PC ${v.pcFoer} + ${IMM.beq} = ${v.aluRes}. Dette er hoppadressen, og den lagres i ALUOut.` : "";
    case 2: return `Regning: ${v.aluA} + ${v.aluB} = ${v.aluRes}. Adressen er verdien i registeret pluss offset.`;
    case 3: return `Minneadressen er ${v.aluOut}, og minne[${v.aluOut}] = ${v.mdr}.`;
    case 6: return `Regning: ${v.aluA} + ${v.aluB} = ${v.aluRes}.`;
    case 7: return `ALUOut = ${v.aluOut}, og det er denne verdien som skrives til x5.`;
    case 8: return `Regning: ${v.aluA} − ${v.aluB} = ${Number(v.aluA) - Number(v.aluB)}. Zero blir ${v.zero ? 1 : 0}.`;
    default: return "";
  }
}

const TYPER: { id: InstruksjonsType; navn: string }[] = [
  { id: "R", navn: "R-type (add)" },
  { id: "lw", navn: "lw" },
  { id: "sw", navn: "sw" },
  { id: "beq", navn: "beq" },
];

// Den koordinerte simuleringen: figuren, tilstandsdiagrammet, forklaringen og kontrollsignalene vises sammen.
export function FlersyklusLab() {
  const [typ, setTyp] = useState<InstruksjonsType>("R");
  const [steg, setSteg] = useState(0);
  const forlop = FORLOP[typ];
  const v = visning(typ, steg);
  const forrige = steg > 0 ? forlop[steg - 1] : undefined;

  function velgType(t: InstruksjonsType) {
    setTyp(t);
    setSteg(0);
  }

  const signaler: Array<[string, string]> = [
    ["PCWriteCond", String(v.ord.PCWriteCond)],
    ["PCWrite", String(v.ord.PCWrite)],
    ["IorD", String(v.ord.IorD)],
    ["MemRead", String(v.ord.MemRead)],
    ["MemWrite", String(v.ord.MemWrite)],
    ["MemtoReg", String(v.ord.MemToReg)],
    ["IRWrite", String(v.ord.IRWrite)],
    ["PCSource", v.ord.PCSource],
    ["ALUOp", v.ord.ALUOp],
    ["ALUSrcB", v.ord.ALUSrcB],
    ["ALUSrcA", String(v.ord.ALUSrcA)],
    ["RegWrite", String(v.ord.RegWrite)],
  ];

  return (
    <div className="t4160-sim t4160-f6lab">
      <div className="t4160-f6lab-hoved">
        <div className="t4160-f6lab-venstre">
          <div className="t4160-sim-knapper" role="group" aria-label="Instruksjonstype">
            {TYPER.map(t => (
              <button key={t.id} type="button" className={`t4160-knapp${typ === t.id ? " is-aktiv" : ""}`} aria-pressed={typ === t.id} onClick={() => velgType(t.id)}>{t.navn}</button>
            ))}
          </div>

          {/* Knappene står på samme plass i hver syklus, så de ikke flytter seg når du går videre. */}
          <div className="t4160-f6lab-kontroll" role="group" aria-label="Styr syklusene">
            <button type="button" className="t4160-knapp" disabled={steg === 0} onClick={() => setSteg(steg - 1)}>Forrige</button>
            <button type="button" className="t4160-knapp is-primær" disabled={steg === forlop.length - 1} onClick={() => setSteg(steg + 1)}>Neste</button>
            <button type="button" className="t4160-knapp" onClick={() => setSteg(0)}>Nullstill</button>
            <span className="t4160-datasti-steg-nr" aria-live="polite">Syklus {steg + 1} av {forlop.length}</span>
          </div>

          <ol className="t4160-f6lab-sykler" aria-label="Syklusene for instruksjonen">
            {forlop.map((t, n) => (
              <li key={n}>
                <button
                  type="button"
                  className={`t4160-datasti-trinn-knapp${n === steg ? " is-aktiv" : n < steg ? " is-ferdig" : ""}`}
                  aria-current={n === steg ? "step" : undefined}
                  onClick={() => setSteg(n)}
                >
                  <span className="t4160-datasti-trinn-nr">{n + 1}</span>tilstand {t}
                </button>
              </li>
            ))}
          </ol>

          <div className="t4160-f6lab-figur">
            <div className="t4160-datasti-forklaring" aria-label="Forklaring av figuren">
              <span><span className="t4160-f6lab-farge" style={{ background: rolleFarge("opcode") }} /> kontrollsignal</span>
              <span><span className="t4160-f6lab-farge" style={{ background: rolleFarge("rs1") }} /> registerlesing</span>
              <span><span className="t4160-f6lab-farge" style={{ background: rolleFarge("funct3") }} /> ALU</span>
              <span><span className="t4160-f6lab-farge" style={{ background: rolleFarge("minne") }} /> minne</span>
              <span><span className="t4160-f6lab-farge" style={{ background: rolleFarge("pc") }} /> PC</span>
              <span><span className="t4160-f6lab-farge" style={{ background: "var(--muted)" }} /> ikke i bruk i syklusen</span>
            </div>
            <FlersyklusDatasti vis={v} />
          </div>
        </div>

        <div className="t4160-f6lab-hoyre">
          <section className="t4160-datasti-kort t4160-f6lab-forklaring" aria-label={`Syklus ${steg + 1}: tilstand ${v.tilstand}`}>
            <strong>Syklus {steg + 1}: tilstand {v.tilstand}</strong>
            <p>{forklaring(v)}</p>
            {tallsetning(v) ? <p className="t4160-merk">{tallsetning(v)}</p> : null}
            <div className="t4160-datasti-signaler" aria-label="Kontrollsignalene i syklusen">
              {signaler.map(([navn, verdi]) => {
                const aktivt = !["0", "00", "X", "XX"].includes(verdi);
                return (
                  <span key={navn} className="t4160-chip" style={aktivt ? brikkeStil(ROLLE_FOR.tilstand) : { background: "var(--surface)", color: "var(--muted)", border: "1px solid var(--line)" }}>
                    {navn} = {verdi}
                  </span>
                );
              })}
            </div>
          </section>

          <div className="t4160-datasti-kort">
            <strong>Tilstandsdiagrammet</strong>
            <FlersyklusTilstander tilstand={v.tilstand} forrige={forrige} />
            <p className="t4160-merk">Etter tilstand 4, 5, 7 og 8 går maskinen tilbake til 0. Den aktive overgangen er markert.</p>
          </div>

          <details className="t4160-utvid lec-fold">
            <summary>Verdiene i registrene i alle syklusene</summary>
            <div className="t4160-utvid-innhold" style={{ overflowX: "auto" }}>
              <table className="t4160-tabell">
                <thead><tr><th>Syklus</th><th>Tilstand</th><th>PC</th><th>IR</th><th>A</th><th>B</th><th>ALUOut</th><th>MDR</th><th>Skrevet</th></tr></thead>
                <tbody>
                  {SPOR[typ].steg.map((s, i) => (
                    <tr key={i} aria-current={i === steg ? "step" : undefined} style={i === steg ? { background: "var(--f3-pc-bg)", color: PASTELL_TEKST } : undefined}>
                      <td>{i + 1}</td><td>{s.tilstand}</td><td><code>{s.PC}</code></td><td><code>{s.IR}</code></td><td><code>{s.A}</code></td><td><code>{s.B}</code></td><td><code>{s.ALUOut}</code></td><td><code>{s.MDR}</code></td><td>{s.skrevet}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="t4160-sim-merk">«–» betyr at verdien ikke brukes i syklusen. Registerverdiene er verdiene etter klokkekanten.</p>
            </div>
          </details>

          <details className="t4160-utvid lec-fold">
            <summary>Hvorfor trenger {typ === "R" ? "R-type" : typ} så mange sykler?</summary>
            <div className="t4160-utvid-innhold">
              <p className="t4160-merk">{SYKEL_BEGRUNNELSE[typ]}</p>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}
