import { ROLLE_FOR, type Rolle } from "../shared/farger";
import { stegVed, type Instr, type Steg } from "./lec7-logikk";

// Oppsettet som er felles for figurene, simuleringene og eksamenskortene i forelesning 7.
// Det ligger i en egen fil, slik at komponentfilene bare eksporterer komponenter.

// Fast farge per steg. IF henter instruksjonen (opcode, fiolett). ID leser registrene (rs1, grønn).
// EX utfører ALU-operasjonen (funct3, oransje). MEM leser og skriver minnet (minne, skiferblå).
// WB skriver resultatet til registeret (rd, blågrønn).
export const STEG_ROLLE: Record<Steg, Rolle> = {
  IF: ROLLE_FOR.instruksjon,
  ID: ROLLE_FOR.kilde,
  EX: ROLLE_FOR.valg,
  MEM: ROLLE_FOR.minne,
  WB: ROLLE_FOR.mål,
};


// Mnemonic (operasjonen) fra assemblyteksten, for eksempel "lw" fra "lw x5, 16(x4)".
export function mnemonic(i: Instr): string {
  return i.tekst.split(" ")[0];
}


// Hvilken instruksjon som er i hvert steg ved en sykel, med indeksen i programmet.
export function stegTilInstruksjon(program: Instr[], sykel: number): Partial<Record<Steg, number>> {
  const ut: Partial<Record<Steg, number>> = {};
  program.forEach((_, i) => {
    const s = stegVed(i, sykel);
    if (s) ut[s] = i;
  });
  return ut;
}

