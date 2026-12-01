import { useContext, useEffect, useState } from "react";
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

  const toggleSubject = async (subjectId: string) => {
    if (!userId || !current || current.error) return false;

    try {
      const selected = isSelected(subjectId);
      const added = selected ? null : await addSemesterSubject(userId, subjectId);
      if (selected) await removeSemesterSubject(userId, subjectId);
      setSnapshot(previous => {
        if (!previous || previous.userId !== userId) return previous;
        const subjects = added
          ? [...previous.subjects, added]
          : previous.subjects.filter(subject => subject.subjectId !== subjectId);
        return { userId, subjects };
      });
      return true;
    } catch (error) {
      console.error("Kunne ikke oppdatere semesterfag:", error);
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
    toggleSubject,
  };
};
