// Oppgavene som sendes når en simulering startes. Bankoppgaver rettes bare automatisk når de har ett riktig svar.
// Oppgaver med flere riktige svar tas ut av simuleringen, og startdialogen sier fra om det.
// PDF-eksamener får oppgavene fra databasen på serveren, så de har ingen kort her.
import type { ExamCardEntry } from "../../../services/exams/examBank/examBankModel";
import type { StartTask } from "../../../services/exams/examAttemptsService";

// Fasiten ligger på serveren. Serveren avviser en valgoppgave som ikke har nøyaktig ett riktig svar.
function gradingKind(card: ExamCardEntry): "choice" | "text" | null {
  const { options, multi } = card as unknown as { options?: unknown[]; multi?: boolean };
  if (!options || options.length === 0) return "text";
  return multi === true ? null : "choice";
}

export function simulationTasksFor(cards: readonly ExamCardEntry[] | null | undefined): { tasks: StartTask[]; excluded: number } {
  const tasks: StartTask[] = [];
  let excluded = 0;
  for (const card of cards ?? []) {
    const kind = gradingKind(card);
    if (kind) tasks.push({ key: card.id, label: `Oppgave ${card.oppg}`, kind });
    else excluded += 1;
  }
  return { tasks, excluded };
}
