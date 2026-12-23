import { subjects } from "../../subjects/registry";
import type { SemesterSubject } from "./semesterSubjectsService";

/** What a subject is called. A reader's own code and name win. Without a name, the subject is unknown. */
export function getSubjectLabel(subjectId: string, semesterSubjects: SemesterSubject[]) {
  const subject = subjects.find(item => item.id === subjectId);
  const custom = semesterSubjects.find(item => item.subjectId === subjectId);
  return {
    code: custom?.customCode ?? subject?.code ?? subjectId.toUpperCase(),
    name: custom?.customName ?? subject?.name,
    color: subject?.color,
  };
}
