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

  const completeSubjectSetup = () => {
    if (!userId) return;
    setCompletedFor(userId);
    try {
      localStorage.setItem(setupKey(userId), "done");
    } catch {
      // The in-memory choice also works when browser storage is disabled.
    }
  };

  let setupCompleted = completedFor === userId;
  if (userId && !setupCompleted) {
    try {
      setupCompleted = localStorage.getItem(setupKey(userId)) === "done";
    } catch {
      // Browser storage can be disabled.
    }
  }

  const addSubject = (subjectId: string): Promise<boolean> => {
    if (!userId || !current || current.error) return Promise.resolve(false);
    if (isSelected(subjectId)) return Promise.resolve(true);

    const key = JSON.stringify([userId, subjectId]);
    const pending = pendingAdds.current.get(key);
    if (pending) return pending;

    const request = addSemesterSubject(userId, subjectId).then(added => {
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

  const toggleSubject = async (subjectId: string) => {
    if (!userId || !current || current.error) return false;
    if (!isSelected(subjectId)) return addSubject(subjectId);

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
    needsSubjectSetup: Boolean(current && !current.error && !semesterSubjects.length && !setupCompleted),
    completeSubjectSetup,
    isSelected,
    addSubject,
    toggleSubject,
  };
};
