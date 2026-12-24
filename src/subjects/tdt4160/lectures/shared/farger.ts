// Algdat-paletten i TDT4160-forelesningene. Definisjonene ligger i forelesning-03/lec3-farger.ts og brukes uendret her.
// Importen setter også CSS-variablene (--f3-<rolle>-bg, -tekst, -c og -side), så figurer og brikker følger lys og mørk modus.
import { PASTELL_DEMPET, PASTELL_TEKST, brikkeStil, rolleStil, type Rolle } from "../forelesning-03/lec3-farger";

export { PASTELL_DEMPET, PASTELL_TEKST, brikkeStil, rolleStil, type Rolle };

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

// Fargekart for en samlebåndsgjennomgang. `reg` gir fargen for et register som skaper en avhengighet, `instr` gir fargen
// til I1, I2 og så videre, og `navn` finner registre som er skrevet med ABI-navn (for eksempel t1).
export type FargeKart = {
  reg: Map<number, string>;
  instr: string[];
  navn?: Record<number, string>;
};

export type Segment = { t: string; farge?: string };

// Deler en tekst i segmenter. Registre (x3, t1) og instruksjonsnumre (I2) får farge hvis de finnes i fargekartet.
export function segmenter(tekst: string, farger?: FargeKart): Segment[] {
  if (!farger) return [{ t: tekst }];
  const ut: Segment[] = [];
  for (const del of tekst.split(/(\bI\d+\b|\bx\d+\b|\b[tsa]\d+\b)/)) {
    if (del === "") continue;
    let farge: string | undefined;
    const instr = /^I(\d+)$/.exec(del);
    if (instr) farge = farger.instr[Number(instr[1]) - 1];
    const x = /^x(\d+)$/.exec(del);
    if (x) farge = farger.reg.get(Number(x[1]));
    if (!farge && farger.navn) {
      const reg = Object.keys(farger.navn).find(r => farger.navn![Number(r)] === del);
      if (reg !== undefined) farge = farger.reg.get(Number(reg));
    }
    ut.push({ t: del, farge });
  }
  return ut;
}
