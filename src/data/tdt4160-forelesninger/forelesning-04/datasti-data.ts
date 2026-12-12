// Data for den komplette enkeltsykel-datastien (figur 4.21 i læreboken). Brukes av datasti-tegning.tsx.
import type { Rolle } from "../forelesning-03/lec3-farger";

export const VIEWBOX = "225 215 1100 860";

// Komponentene. Rollen bestemmer fargen når komponenten er aktiv.
export type Komp = { id: string; rolle: Rolle };
export const KOMP: Record<string, Komp> = {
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
export const VEI: Record<string, { d: string; rolle: Rolle; tykk?: boolean }> = {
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

// Kontrolldelene: kontrollenheten, ALU-kontrollen og AND-porten for PCSrc. Skjules i den forenklede visningen.
export const KONTROLL_KOMP = new Set(["ctrl", "actrl", "and"]);

// Ledningene som bare hører til kontrolldelene: opcode og funct3/funct7 inn i kontrollene, kontrollsignalene,
// ALU-kontrollens utgang, og ledningene til og fra AND-porten (zero og PCSrc). Instruksjonsfeltene til registrene,
// immediaten og ALU-inngangene står igjen, fordi datastien bruker dem.
export const KONTROLL_VEI = new Set([
  "trunkTop", "opk", "funct",
  "branch", "dMemRead", "dMemToReg", "ctrlALUOp", "dMemWrite", "dAluSrc", "dRegWrite",
  "aluKode", "zero", "pcSel",
]);
