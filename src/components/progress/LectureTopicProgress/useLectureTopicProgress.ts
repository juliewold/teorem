import { useEffect, useRef, useState } from "react";
import { DEFAULT_LECTURE_SUBJECT_ID } from "../../../services/subjects/subjectConfig";
import {
  getLectureTopicProgress,
  saveLectureTopicProgress,
  type Progress,
} from "../../../services/progress/progressService";

const unread: Progress = { completed: false, rating: 0 };

export function useLectureTopicProgress(userId: string | undefined, lectureId: string, subjectId = DEFAULT_LECTURE_SUBJECT_ID) {
  const [items, setItems] = useState(new Map<string, Progress>());
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const pending = useRef(new Set<string>());
  const [saving, setSaving] = useState(new Set<string>());
  const itemId = (topicId: string) => `${subjectId}/${lectureId}/${topicId}`;
  const get = (topicId: string) => items.get(itemId(topicId)) ?? unread;

  useEffect(() => {
    if (!userId) return;
    let active = true;
    getLectureTopicProgress(userId, lectureId, subjectId).then(progress => {
      if (!active) return;
      setItems(progress);
      setReady(true);
    }).catch(() => {
      if (active) setError("Kunne ikke hente progresjon. Last inn siden på nytt for å prøve igjen.");
    });
    return () => { active = false; };
  }, [userId, lectureId, subjectId]);

  async function change(topicId: string, patch: Pick<Progress, "completed"> | Pick<Progress, "rating">) {
    const id = itemId(topicId);
    const field = "completed" in patch ? "completed" : "rating";
    const pendingKey = `${id}/${field}`;
    if (!userId || !ready || pending.current.has(pendingKey)) return;
    const previous = get(topicId);
    pending.current.add(pendingKey);
    setSaving(new Set(pending.current));
    setError("");
    setItems(current => new Map(current).set(id, { ...(current.get(id) ?? unread), ...patch }));
    try {
      await saveLectureTopicProgress(userId, id, patch);
    } catch {
      setItems(current => new Map(current).set(id, { ...(current.get(id) ?? unread), [field]: previous[field] }));
      setError("Kunne ikke lagre progresjon. Prøv igjen.");
    } finally {
      pending.current.delete(pendingKey);
      setSaving(new Set(pending.current));
    }
  }

  return { get, change, ready, error, isSaving: (topicId: string, field: keyof Progress) => saving.has(`${itemId(topicId)}/${field}`) };
}
