import type { EksamensSett } from "./kort";

// Id-en til en oppgavegruppe, for eksempel «k24-oppgave-3». Brukes både som anker og i oversikten.
export function oppgaveAnker(sett: EksamensSett, nummer: number | string) {
  return `${sett.toLowerCase()}-oppgave-${nummer}`;
}
