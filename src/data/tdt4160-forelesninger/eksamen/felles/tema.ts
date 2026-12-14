import { BANK_IDS } from "./bankliste";
import { EKSAMEN_SETT_LISTE, SETT_INFO, type LenkeTilForelesning } from "./eksamenssett";
import type { EksamensSett } from "./kort";

// Deloppgavene ordnet etter forelesning, slik «Øv etter tema» viser dem. En oppgave teller under hver forelesning den er knyttet til.
export type TemaRad = { sett: EksamensSett; oppgave: number; tittel: string; ids: string[] };
export type Tema = { lenke: LenkeTilForelesning; nr: number; rader: TemaRad[] };

export function temaOversikt(): Tema[] {
  const temaer = new Map<number, Tema>();
  for (const sett of EKSAMEN_SETT_LISTE) {
    for (const oppgave of SETT_INFO[sett].oppgaver) {
      const prefiks = `${sett.toLowerCase()}-${oppgave.nr}.`;
      const ids = BANK_IDS[sett].filter(id => id.startsWith(prefiks));
      for (const lenke of oppgave.lenker) {
        const nr = Number(lenke.key.slice(1));
        const tema = temaer.get(nr) ?? { lenke, nr, rader: [] };
        tema.rader.push({ sett, oppgave: oppgave.nr, tittel: oppgave.tittel, ids });
        temaer.set(nr, tema);
      }
    }
  }
  return [...temaer.values()].sort((a, b) => a.nr - b.nr);
}
