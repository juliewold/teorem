import { Link } from "react-router-dom";
import { SubjectCard } from "../../../components/subjects/SubjectCard/SubjectCard";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import { subjects } from "../../../data/subjects";

export const MySubjectsPage = () => {
  const { semesterSubjects, semesterSubjectsError } = useSemesterSubjects();

  return (
    <main className="site-container my-subjects">
      <header className="my-subjects-header">
        <h1>Mine fag</h1>
        <Link className="logged-out-primary-button" to="/fag">Legg til fag</Link>
      </header>
      {semesterSubjectsError && <p role="alert">{semesterSubjectsError}</p>}
      {!semesterSubjects.length && !semesterSubjectsError && <p>Velg fagene du vil samle her.</p>}
      {semesterSubjects.length > 0 && <div className="my-subjects-grid">
        {semesterSubjects.map(saved => {
          const subject = subjects.find(item => item.id === saved.subjectId);
          return <SubjectCard key={saved.subjectId} id={saved.subjectId} to={`/fag/${encodeURIComponent(saved.subjectId)}?fra=din-side`}
            code={saved.customCode ?? subject?.code ?? saved.subjectId.toUpperCase()}
            name={saved.customName ?? subject?.name ?? saved.subjectId}
            color={subject?.color} icon={subject?.icon} />;
        })}
      </div>}
    </main>
  );
};
