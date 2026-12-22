import type { FigurTrinn, Markering } from "./figurer";
import { FIGURFARGE as F } from "./figurfarger";

// Stegvis gjennomgang av flersykelprosessoren. Den viser hvordan data går gjennom PC, minne, registre og ALU i hver syklus.
// Koordinatene er i pikslene til den originale figuren (H24-varianten).
type Boks = { x: number; y: number; w: number; h: number };
type Punkter = [number, number][];

export type FlersyklusKoordinater = {
  bredde: number;
  hoyde: number;
  pc: Boks; iord: Boks; minne: Boks; ir: Boks; reg: Boks; a: Boks; b: Boks; immgen: Boks;
  alumuxA: Boks; alumuxB: Boks; alu: Boks; aluctrl: Boks; aluout: Boks; mdr: Boks; mtr: Boks;
  pcTilIorD: Punkter; iordUt: Punkter; minneTilIr: Punkter; minneTilMdr: Punkter;
  rs1: Punkter; rs2: Punkter; imm: Punkter; rd1: Punkter; rd2: Punkter;
  aTilMuxA: Punkter; bTilMuxB: Punkter; muxAUt: Punkter; muxBUt: Punkter;
  aluResultatTilAluOut: Punkter; aluResultatTilPc: Punkter; aluOutTilIorD: Punkter;
  mdrTilMtr: Punkter; mtrTilRegistre: Punkter; aluOutTilMtr: Punkter;
};

export function flersyklusTrinn(k: FlersyklusKoordinater): FigurTrinn[] {
  const pil = (punkter: Punkter, farge: string): Markering => ({ form: "pil", punkter, farge });
  const boks = (b: Boks, farge: string): Markering => ({ form: "boks", ...b, farge });
  return [
    {
      tittel: "Hent instruksjonen",
      forklaring: "PC sendes via IorD-muxen til minneadressen. Instruksjonen lagres i instruksjonsregisteret (IR), og PC går videre i ALU.",
      markeringer: [boks(k.pc, F.blaa), boks(k.iord, F.blaa), boks(k.minne, F.blaa), boks(k.ir, F.blaa), pil(k.pcTilIorD, F.blaa), pil(k.iordUt, F.blaa), pil(k.minneTilIr, F.blaa)],
    },
    {
      tittel: "Les registrene",
      forklaring: "IR gir rs1, rs2 og konstanten fra Imm Gen. Registerfila gir Read data 1 og Read data 2, som lagres i registrene A og B.",
      markeringer: [boks(k.ir, F.gronn), boks(k.reg, F.gronn), boks(k.a, F.gronn), boks(k.b, F.gronn), boks(k.immgen, F.gronn), pil(k.rs1, F.gronn), pil(k.rs2, F.gronn), pil(k.imm, F.gronn), pil(k.rd1, F.gronn), pil(k.rd2, F.gronn)],
    },
    {
      tittel: "Regn ut i ALU",
      forklaring: "ALUSrcA og ALUSrcB velger ALU-innganger, for eksempel A og B, eller PC og konstanten. ALU control velger operasjonen.",
      markeringer: [boks(k.alumuxA, F.oransje), boks(k.alumuxB, F.oransje), boks(k.alu, F.oransje), boks(k.aluctrl, F.oransje), pil(k.aTilMuxA, F.oransje), pil(k.bTilMuxB, F.oransje), pil(k.muxAUt, F.oransje), pil(k.muxBUt, F.oransje)],
    },
    {
      tittel: "Lagre resultatet i ALUOut",
      forklaring: "ALU-resultatet lagres i ALUOut i denne syklusen. Det brukes i neste syklus, både som minneadresse og til oppdatering av PC.",
      markeringer: [boks(k.alu, F.oransje), boks(k.aluout, F.oransje), pil(k.aluResultatTilAluOut, F.oransje), pil(k.aluResultatTilPc, F.blaa)],
    },
    {
      tittel: "Minnet (lw og sw)",
      forklaring: "ALUOut går via IorD-muxen til minneadressen. Ved lw lagres verdien fra minnet i Memory data register (MDR).",
      markeringer: [boks(k.aluout, F.lilla), boks(k.iord, F.lilla), boks(k.minne, F.lilla), boks(k.mdr, F.lilla), pil(k.aluOutTilIorD, F.lilla), pil(k.minneTilMdr, F.lilla), pil(k.mdrTilMtr, F.lilla)],
    },
    {
      tittel: "Skriv tilbake",
      forklaring: "MemtoReg velger om registerfila skal skrives med minnedata (lw, fra MDR) eller med ALUOut (R-type). RegWrite skriver til registeret.",
      markeringer: [boks(k.mtr, F.lilla), boks(k.reg, F.lilla), pil(k.mdrTilMtr, F.lilla), pil(k.aluOutTilMtr, F.lilla), pil(k.mtrTilRegistre, F.lilla)],
    },
  ];
}
