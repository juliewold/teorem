// Oppgavene som sendes når en simulering startes. Bankoppgaver rettes bare automatisk når de har ett riktig svar.
// Oppgaver med flere riktige svar tas ut av simuleringen, og startdialogen sier fra om det.
// PDF-eksamener får oppgavene fra databasen på serveren, så de har ingen liste her.
import { bankTaskGrading, getBankSetCards } from "../../../data/tdt4120-forelesninger/eksamen/examSetAccess";
import type { StartTask } from "../../../services/exams/examAttemptsService";

export function simulationTasksFor(examRef: string): { tasks: StartTask[]; excluded: number } {
  if (!examRef.startsWith("bank:")) return { tasks: [], excluded: 0 };
  const tasks: StartTask[] = [];
  let excluded = 0;
  for (const card of getBankSetCards(examRef) ?? []) {
    const grading = bankTaskGrading(card);
    if (grading.kind === "not-auto-gradable") {
      excluded += 1;
      continue;
    }
    tasks.push({ key: card.id, label: `Oppgave ${card.oppg}`, kind: grading.kind });
  }
  return { tasks, excluded };
}
