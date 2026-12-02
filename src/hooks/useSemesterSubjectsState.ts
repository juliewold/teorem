import { supabase } from "../lib/supabase";
import { getSubjectPublications } from "../services/subjects/subjectPublications";
import { useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../context/AuthContext/AuthContext";
import {
  addSemesterSubject,
  getSemesterSubjects,
  removeSemesterSubject,
  type SemesterSubject,
} from "../services/subjects/semesterSubjectsService";

const setupKey = (userId: string) => `teorem:subject-setup:${userId}`;

export const useSemesterSubjectsState = () => {
  const { user } = useContext(AuthContext);
  const userId = user?.id;
  const [snapshot, setSnapshot] = useState<{
    userId: string;
    subjects: SemesterSubject[];
    error?: string;
  }>();
  const [completedFor, setCompletedFor] = useState<string>();
  const pendingAdds = useRef(new Map<string, Promise<boolean>>());

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    getSemesterSubjects(userId).then(subjects => {
      if (!cancelled) setSnapshot({ userId, subjects });
    }).catch(error => {
      console.error("Kunne ikke hente semesterfag:", error);
      if (!cancelled) setSnapshot({ userId, subjects: [], error: "Kunne ikke hente fagene dine." });
    });
    return () => { cancelled = true; };
  }, [userId]);

  const current = snapshot?.userId === userId ? snapshot : undefined;
  const semesterSubjects = current?.subjects ?? [];
  const isSelected = (subjectId: string) => semesterSubjects.some(subject => subject.subjectId === subjectId);

  const accountSetupCompleted = user?.user_metadata?.teorem_subject_setup_completed === true;
  const completeSubjectSetup = async () => {
    if (!userId) return false;
    if (!accountSetupCompleted) {
      const { error } = await supabase.auth.updateUser({
        data: { teorem_subject_setup_completed: true, teorem_registration_pending: false, teorem_registration_destination: null },
      });
      if (error) return false;
    }
    setCompletedFor(userId);
    try { localStorage.setItem(setupKey(userId), "done"); } catch { /* The account flag is durable. */ }
    return true;
  };

  let setupCompleted = accountSetupCompleted || completedFor === userId;
  if (userId && !setupCompleted) {
    try { setupCompleted = localStorage.getItem(setupKey(userId)) === "done"; } catch { /* Storage may be disabled. */ }
  }

  const addSubject = (subjectId: string): Promise<boolean> => {
    if (!userId || !current || current.error) return Promise.resolve(false);
    if (isSelected(subjectId)) return Promise.resolve(true);

    const key = JSON.stringify([userId, subjectId]);
    const pending = pendingAdds.current.get(key);
    if (pending) return pending;

    const request = (async () => {
      const publications = await getSubjectPublications([subjectId], new AbortController().signal);
      if (publications?.get(subjectId) !== true) return null;
      return addSemesterSubject(userId, subjectId);
    })().then(added => {
      if (!added) return false;
      setSnapshot(previous => {
        if (previous?.userId !== userId || previous.subjects.some(subject => subject.subjectId === subjectId)) {
          return previous;
        }
        return { userId, subjects: [...previous.subjects, added] };
      });
      return true;
    }).catch(error => {
      console.error("Kunne ikke legge til fag:", error);
      return false;
    }).finally(() => {
      pendingAdds.current.delete(key);
    });

    pendingAdds.current.set(key, request);
    return request;
  };

  const removeSubject = async (subjectId: string) => {
    if (!userId || !current || current.error) return false;
    if (!isSelected(subjectId)) return true;
    if (semesterSubjects.length === 1 && !accountSetupCompleted && !(await completeSubjectSetup())) return false;

    try {
      await removeSemesterSubject(userId, subjectId);
      setSnapshot(previous => previous?.userId === userId ? {
        userId,
        subjects: previous.subjects.filter(subject => subject.subjectId !== subjectId),
      } : previous);
      return true;
    } catch (error) {
      console.error("Kunne ikke fjerne fag:", error);
      return false;
    }
  };

  return {
    semesterSubjects,
    isLoadingSemesterSubjects: Boolean(userId && !current),
    semesterSubjectsError: current?.error,
    needsSubjectSetup: Boolean(current && !current.error && (!semesterSubjects.length || user?.user_metadata?.teorem_registration_pending === true) && !setupCompleted),
    completeSubjectSetup,
    isSelected,
    addSubject,
    removeSubject,
    toggleSubject: (subjectId: string) => isSelected(subjectId) ? removeSubject(subjectId) : addSubject(subjectId),
  };
};
