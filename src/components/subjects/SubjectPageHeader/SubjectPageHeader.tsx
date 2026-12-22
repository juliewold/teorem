import type { ReactNode } from "react";
import { subjects } from "../../../subjects/registry";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import "./SubjectPageHeader.css";

type Props = {
  subjectId?: string;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
};

// The shared header of a learning resource under a subject: the subject code above the resource name.
// The back link to the subject page sits right above it, in SubjectNavigation.
export function SubjectPageHeader({ subjectId = "", title, description, actions }: Props) {
  const code = useSubjectCode(subjectId);
  return (
    <header className="subject-page-header">
      <div className="subject-page-header-text">
        <p className="page-label">{code}</p>
        <h1>{title}</h1>
        {description && <p className="subject-page-header-description">{description}</p>}
      </div>
      {actions && <div className="subject-page-header-actions">{actions}</div>}
    </header>
  );
}

// A reader's own code for the subject wins, as on the subject page.
function useSubjectCode(subjectId: string) {
  const { semesterSubjects } = useSemesterSubjects();
  const saved = semesterSubjects.find(item => item.subjectId === subjectId);
  return saved?.customCode ?? subjects.find(item => item.id === subjectId)?.code ?? subjectId.toUpperCase();
}
