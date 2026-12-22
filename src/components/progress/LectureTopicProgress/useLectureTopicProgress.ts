import { useCallback, useState } from "react";
import {
  getLectureTopicProgress,
  saveLectureTopicProgress,
  type Progress,
  type ProgressChange,
} from "../../../services/progress/progressService";
import { useSavedData } from "../../../hooks/useSavedData";

const unread: Progress = { completed: false, rating: 0 };
const none: ReadonlySet<string> = new Set();

export function useLectureTopicProgress(userId: string | undefined, lectureId: string, subjectId: string) {
  const load = useCallback(() => getLectureTopicProgress(userId ?? "", lectureId, subjectId), [userId, lectureId, subjectId]);
  const { status, value: items, save, saveFailed } = useSavedData(userId ? `${userId}|${subjectId}|${lectureId}` : null, load);
  const [saving, setSaving] = useState(none);
  const itemId = (topicId: string) => `${subjectId}/${lectureId}/${topicId}`;
  const get = (topicId: string) => items?.get(itemId(topicId)) ?? unread;
  const ready = status === "ready";

  async function change(topicId: string, patch: ProgressChange) {
    const id = itemId(topicId);
    const field = "completed" in patch ? "completed" : "rating";
    const savingKey = `${id}/${field}`;
    if (!userId || !ready || saving.has(savingKey)) return;
    setSaving(current => new Set(current).add(savingKey));
    await save<ProgressChange>({
      field: savingKey,
      value: patch,
      previous: field === "completed" ? { completed: get(topicId).completed } : { rating: get(topicId).rating },
      apply: (current, next) => new Map(current).set(id, { ...(current.get(id) ?? unread), ...next }),
      save: next => saveLectureTopicProgress(userId, id, next),
    });
    setSaving(current => { const next = new Set(current); next.delete(savingKey); return next; });
  }

  const error = status === "error" ? "Kunne ikke hente progresjon. Last inn siden på nytt for å prøve igjen."
    : saveFailed ? "Kunne ikke lagre progresjon. Prøv igjen." : "";
  return { get, change, ready, error, isSaving: (topicId: string, field: keyof Progress) => saving.has(`${itemId(topicId)}/${field}`) };
}
