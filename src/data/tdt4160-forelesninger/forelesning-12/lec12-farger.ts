// Fargene i forelesning 12. Hver rolle bruker en fast Algdat-farge, slik at samme ting har samme farge i alle figurer, simuleringer og eksamenskort.
import { rolleStil, type Rolle } from "../shared/farger";

export const F12_ROLLE = {
  prosessor: "rs1", // grønn: prosessor, kjerne og beregningsenhet
  instruksjon: "opcode", // fiolett: instruksjonsstrøm
  data: "imm", // blå: datastrøm og dataelementer
  resultat: "rd", // blågrønn: resultat som skrives
  synk: "rs2", // rosa: lås, synkronisering og kommunikasjon
  minne: "minne", // skiferblå: delt minne og minneceller
  tilstand: "pc", // amber: koherenstilstand og klokke
  advarsel: "funct3", // oransje: bom, forgrening, ekstern tilgang og maskering
} as const satisfies Record<string, Rolle>;

export type F12Rolle = keyof typeof F12_ROLLE;

export function f12Stil(r: F12Rolle) {
  return rolleStil(F12_ROLLE[r]);
}
