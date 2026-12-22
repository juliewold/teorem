import type { SolutionPageSet } from "../../../../services/exams/examSources";
import { EKSAMEN_SETT_LISTE, SETT_INFO } from "./eksamenssett";

// TDT4160 har løsningssider for hvert eksamenssett. Eksamensoversikten viser dem sammen med resten av eksamen.
export function solutionPages(): SolutionPageSet[] {
  return EKSAMEN_SETT_LISTE.map((sett) => {
    const info = SETT_INFO[sett];
    const year = Number(/(\d{4})/.exec(info.dato)?.[1] ?? 0);
    return {
      key: info.key,
      title: info.tittel,
      year,
      dateLabel: info.dato,
      taskCount: info.oppgaver.length,
    };
  });
}
