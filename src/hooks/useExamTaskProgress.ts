import { useCallback, useEffect, useRef, useState } from "react";
import {
  getExamTaskProgress,
  setExamTaskCompleted,
} from "../services/exams/examTaskProgressService";
import {
  progressForExam,
  toggleCompletedTask,
  type LoadedExamProgress,
} from "../services/exams/examTaskProgressState";
import { createLatestWriter } from "../services/progress/latestWriter";

const EMPTY_TASKS: Set<string> = new Set();

// Eier fullført-status for én eksamen. Tilstanden er knyttet til eksamen-ID, så status fra en
// tidligere eksamen aldri vises eller lagres for en annen. Hele siden bruker samme tilstand,
// så en deloppgave har samme status uansett hvilken fane som er åpen.
export function useExamTaskProgress(examId: string) {
  const [loaded, setLoaded] = useState<LoadedExamProgress | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [write] = useState(createLatestWriter);

  // Nyeste lastede tilstand for toggling, så raske klikk ikke bruker en utdatert verdi.
  const loadedRef = useRef<LoadedExamProgress | null>(null);

  const applyCompleted = useCallback((nextExamId: string, next: Set<string>) => {
    loadedRef.current = { examId: nextExamId, completed: next };
    setLoaded({ examId: nextExamId, completed: next });
  }, []);

  useEffect(() => {
    // Eksamenen er ikke lastet ennå. Da finnes det ingen ID å hente fremdrift for.
    if (!examId) return;

    let cancelled = false;

    const loadProgress = async () => {
      setErrorMessage("");

      try {
        const progress = await getExamTaskProgress(examId);

        if (cancelled) return;

        applyCompleted(
          examId,
          new Set(
            progress
              .filter((task) => task.completed)
              .map((task) => task.taskLabel),
          ),
        );
      } catch (error) {
        if (cancelled) return;
        console.error("Kunne ikke hente eksamensfremdrift:", error);
        setErrorMessage("Kunne ikke hente fremdriften.");
      }
    };

    loadProgress();

    return () => {
      cancelled = true;
    };
  }, [examId, applyCompleted]);

  const toggleTask = useCallback(
    async (task: string) => {
      const previous = progressForExam(loadedRef.current, examId);

      // Ikke lastet for denne eksamenen ennå: avkrysning ignoreres, så feil status aldri lagres.
      if (!previous) return;

      const wasCompleted = previous.has(task);

      applyCompleted(examId, toggleCompletedTask(previous, task));
      setErrorMessage("");

      const result = await write(`${examId}|${task}`, !wasCompleted, wasCompleted,
        completed => setExamTaskCompleted(examId, task, completed));
      if (!result?.error) return;

      console.error("Kunne ikke lagre eksamensfremdrift:", result.error);
      // Bare denne oppgaven går tilbake til det som er lagret, og bare hvis eksamenen fortsatt vises.
      const current = progressForExam(loadedRef.current, examId);
      if (!current) return;
      if (current.has(task) !== result.saved) applyCompleted(examId, toggleCompletedTask(current, task));
      setErrorMessage("Kunne ikke lagre fremdriften. Prøv igjen.");
    },
    [examId, applyCompleted, write],
  );

  const currentProgress = progressForExam(loaded, examId);

  return {
    completedTasks: currentProgress ?? EMPTY_TASKS,
    isLoading: Boolean(examId) && currentProgress === null,
    errorMessage,
    toggleTask,
  };
}
