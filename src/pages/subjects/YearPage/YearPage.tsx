import "./YearPage.css";

import { useContext } from "react";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { Link, useParams } from "react-router-dom";

import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { SubjectCard } from "../../../components/subjects/SubjectCard/SubjectCard";
import { subjects } from "../../../subjects/registry";
import { useSubjectAvailability } from "../../../hooks/useSubjectAvailability";

export const YearPage = () => {
  const { isAdmin } = useContext(AuthContext);
  const { year } = useParams();

  const yearNumber = Number(year);

  const yearSubjects = subjects.filter(
    (subject) => subject.year === yearNumber,
  );

  const { isChecked, isAvailable } = useSubjectAvailability(
    yearSubjects.map((subject) => subject.id),
  );

  return (
    <main className="page-container">
      <Link to="/" className="back-link">
        ← Tilbake til forsiden
      </Link>

      <p className="page-label">Klassetrinn</p>

      <h1>{yearNumber}. år</h1>

      {(isAdmin || isChecked) ? (
        <div className="year-subjects-grid">
          {yearSubjects.map((subject) => (
            <SubjectCard
              key={subject.id}
              id={subject.id}
              code={subject.code}
              name={subject.name}
              color={subject.color}
              icon={subject.icon}
              isEmpty={!isAdmin && !isAvailable(subject.id)}
            />
          ))}
        </div>
      ) : (
        <LoadingPlaceholder label="Laster fag..." />
      )}
    </main>
  );
};
