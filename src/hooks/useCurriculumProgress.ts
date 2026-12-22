import { useCallback, useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext/AuthContext";
import { getCompletedSyllabusTopics, saveSyllabusTopic } from "../services/progress/progressService";
import { useSavedData } from "./useSavedData";

const NONE: ReadonlySet<string> = new Set();

/** "Gjennomgått" per pensum unit, stored with the existing syllabus progress type. */
export const useCurriculumProgress = (subjectId: string) => {
  const { user } = useContext(AuthContext);
  const userId = user?.id;
  const load = useCallback(
    async (): Promise<ReadonlySet<string>> => new Set(await getCompletedSyllabusTopics(userId ?? "", subjectId)),
    [userId, subjectId],
  );
  const { status, value, save, saveFailed } = useSavedData(userId ? `${userId}|${subjectId}` : null, load);
  const completed = value ?? NONE;
  const [pending, setPending] = useState<ReadonlySet<string>>(NONE);

  const toggle = async (unitId: string) => {
    if (!userId || status !== "ready") return;
    const done = completed.has(unitId);
    setPending(current => new Set(current).add(unitId));
    await save({
      field: unitId,
      value: !done,
      previous: done,
      apply: (units, reviewed) => {
        const next = new Set(units);
        if (reviewed) next.add(unitId); else next.delete(unitId);
        return next;
      },
      save: reviewed => saveSyllabusTopic(userId, subjectId, unitId, reviewed),
    });
    setPending(current => { const next = new Set(current); next.delete(unitId); return next; });
  };

  const errorMessage = status === "error" ? "Kunne ikke hente hva du har gjennomgått. Last inn siden på nytt for å prøve igjen."
    : saveFailed ? "Kunne ikke lagre endringen. Prøv igjen." : "";
  return { completed, pending, toggle, errorMessage, canSave: Boolean(userId), isReady: status === "ready", isKnown: status === "ready" || status === "idle" };
};
