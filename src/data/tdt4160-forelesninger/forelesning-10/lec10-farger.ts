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
