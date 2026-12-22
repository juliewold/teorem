import { ROLLE_FOR, type Rolle } from "../shared/farger";

// Faste roller for adressedelene i hele forelesningen: tag, indeks og offset har alltid samme farge.
export const DEL_ROLLE = {
  tag: ROLLE_FOR.instruksjon, // fiolett
  indeks: ROLLE_FOR.kilde, // grønn
  offset: ROLLE_FOR.verdi, // blå
} as const satisfies Record<string, Rolle>;

// Faste roller for hendelser i hurtigbufferen.
export const HENDELSE_ROLLE = {
  gyldig: ROLLE_FOR.valg, // gyldig-bit, oransje
  dirty: ROLLE_FOR.minne, // dirty-bit og blokk som kastes ut, skiferblå
  treff: ROLLE_FOR.mål, // treff, blågrønn
  bom: ROLLE_FOR.kilde2, // bom, rosa
  innlasting: ROLLE_FOR.tilstand, // blokk hentes fra minnet, amber
} as const satisfies Record<string, Rolle>;

// Treff og bom skal være grønne og røde, slik at de skiller seg fra alt annet. Grønn er rs1-fargen fra paletten, og rød
// er samme rød som flush i forelesning 8, så feil og tomme steg har samme farge i hele faget.
export const TREFF_FARGE = "#15803d";
export const BOM_FARGE = "#b91c1c";
export const BOM_BG = "#fee2e2";
