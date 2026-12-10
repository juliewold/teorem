// Algdat-paletten i TDT4160-forelesningene. Definisjonene ligger i forelesning-03/lec3-farger.ts og brukes uendret her.
// Importen setter også CSS-variablene (--f3-<rolle>-bg, -tekst, -c og -side), så figurer og brikker følger lys og mørk modus.
import { brikkeStil, rolleStil, type Rolle } from "../forelesning-03/lec3-farger";

export { brikkeStil, rolleStil, type Rolle };

// Hva fargene betyr i F1, F2 og E1. Det er de samme rollene som i F3 og F4, slik at leseren kjenner dem igjen.
export const ROLLE_FOR = {
  verdi: "imm", // tall og verdier, og et bit som er 1
  instruksjon: "opcode", // instruksjonen og operasjonen den utfører
  valg: "funct3", // valg av operasjon, og advarsler som overflyt
  kilde: "rs1", // første kilde (A)
  kilde2: "rs2", // andre kilde (B)
  mål: "rd", // resultatet (C)
  tilstand: "pc", // bærtall, klokke og programteller
  minne: "minne", // minneadresser og minnecelle
} as const satisfies Record<string, Rolle>;

// Inaktivt er nedtonet: grå tekst og kant på overflaten. Samme stil brukes for bit som er 0.
export const INAKTIV_STIL = {
  background: "var(--surface)",
  color: "var(--muted)",
  border: "1px solid var(--line)",
} as const;

// Stil for et bit. Et bit som er 1 får verdi-fargen, og et bit som er 0 blir nedtonet.
export function bitStil(verdi: 0 | 1) {
  return verdi === 1 ? brikkeStil(ROLLE_FOR.verdi) : INAKTIV_STIL;
}

// Ledning i en krets. Aktiv ledning får rollefargen på siden, og inaktiv blir grå og nedtonet.
export function ledningFarge(aktiv: boolean, rolle: Rolle = ROLLE_FOR.verdi): string {
  return aktiv ? `var(--f3-${rolle}-side)` : "var(--muted)";
}
