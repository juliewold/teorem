import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import "./SemesterStartPage.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Lock } from "lucide-react";

import { subjects } from "../../../data/subjects";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import { useSubjectAvailability } from "../../../hooks/useSubjectAvailability";
import { renderSubjectIcon } from "../../../components/subjects/SubjectCard/subjectIcon";

export const SemesterStartPage = () => {
  const navigate = useNavigate();

  const [selectedYear, setSelectedYear] = useState(1);
  const [customCode, setCustomCode] = useState("");
  const [customName, setCustomName] = useState("");

  const {
    semesterSubjects,
    isLoadingSemesterSubjects,
    isSelected,
    toggleSubject,
    addCustomSubject,
    removeCustomSubject,
  } = useSemesterSubjects();

  const filteredSubjects = subjects.filter(
    (subject) => subject.year === selectedYear,
  );

  // Checked once for all static subjects, so switching year does not query again.
  const { isChecked, isAvailable } = useSubjectAvailability(
    subjects.map((subject) => subject.id),
  );

  // Empty subjects can be unchecked if already chosen, but not chosen again.
  const canSelect = (subjectId: string) =>
    isSelected(subjectId) || isAvailable(subjectId);

  const allSubjects = [
    ...subjects.map((subject) => ({
      id: subject.id,
      code: subject.code,
      name: subject.name,
    })),
    ...semesterSubjects
      .filter(
        (subject) => subject.customCode !== null && subject.customName !== null,
      )
      .map((subject) => ({
        id: subject.subjectId,
        code: subject.customCode ?? "",
        name: subject.customName ?? "",
      })),
  ];

  const selectedSubjectIds = semesterSubjects.map(
    (subject) => subject.subjectId,
  );

  const handleAddCustomSubject = async () => {
    const trimmedCode = customCode.trim();
    const trimmedName = customName.trim();

    if (!trimmedCode || !trimmedName) {
      return;
    }

    const subjectId = trimmedCode.toLowerCase().replace(/\s+/g, "-");

    if (isSelected(subjectId)) {
      return;
    }

    await addCustomSubject(subjectId, trimmedCode.toUpperCase(), trimmedName);

    setCustomCode("");
    setCustomName("");
  };

  const handleToggleSubject = (subjectId: string) => {
    if (!canSelect(subjectId)) {
      return;
    }

    toggleSubject(subjectId);
  };

  const handleFinishSemesterSetup = () => {
    navigate("/");
  };

  if (isLoadingSemesterSubjects || !isChecked) {
    return (
      <main className="page-container">
        <LoadingPlaceholder label="Laster semesterfag..." />
      </main>
    );
  }

  return (
    <main className="page-container">
      <p className="page-label">Semesterstart</p>

      <h1>Sett opp semesteret ditt</h1>

      <p>
        Velg klassetrinn og fagene du tar dette semesteret. Du kan også legge
        til egne fag som ikke ligger i listen.
      </p>

      <section className="semester-card">
        <h2>Velg klassetrinn</h2>

        <div className="year-buttons">
          {[1, 2, 3, 4, 5].map((year) => (
            <button
              key={year}
              type="button"
              className={selectedYear === year ? "active-year" : ""}
              onClick={() => setSelectedYear(year)}
            >
              {year}. år
            </button>
          ))}
        </div>
      </section>

      <section className="semester-card">
        <h2>Velg fag</h2>

        <div className="semester-pick-grid">
          {filteredSubjects.map((subject) => {
            const selected = isSelected(subject.id);
            const isEmpty = !isAvailable(subject.id);
            const isLocked = isEmpty && !selected;

            return (
              <label
                key={subject.id}
                className={`subject-card subject-card-${subject.color} semester-pick-card${isEmpty ? " subject-card-unavailable" : ""}${isLocked ? " is-locked" : ""}`}
              >
                {isLocked && (
                  <Lock className="subject-card-lock" size={16} aria-hidden="true" />
                )}

                <div className="subject-card-icon">
                  {renderSubjectIcon(subject.icon)}
                </div>

                <p className="subject-code">{subject.code}</p>

                <h3>{subject.name}</h3>

                <div className="semester-pick-footer">
                  <span className="semester-pick-status">
                    {isEmpty ? "Ikke innhold ennå" : ""}
                  </span>

                  <input
                    type="checkbox"
                    checked={selected}
                    disabled={!canSelect(subject.id)}
                    onChange={() => handleToggleSubject(subject.id)}
                    aria-label={`Velg ${subject.code}`}
                  />
                </div>
              </label>
            );
          })}
        </div>
      </section>

      <section className="semester-card">
        <h2>Legg til eget fag</h2>

        <div className="custom-subject-form">
          <input
            type="text"
            placeholder="Fagkode, f.eks. TDT4120"
            value={customCode}
            onChange={(event) => setCustomCode(event.target.value)}
          />

          <input
            type="text"
            placeholder="Fagnavn"
            value={customName}
            onChange={(event) => setCustomName(event.target.value)}
          />

          <button type="button" onClick={handleAddCustomSubject}>
            Legg til fag
          </button>
        </div>
      </section>

      <section className="semester-card">
        <h2>Mine fag dette semesteret</h2>

        {selectedSubjectIds.length === 0 ? (
          <p>Ingen fag valgt enda.</p>
        ) : (
          <ul>
            {selectedSubjectIds.map((subjectId) => {
              const subject = allSubjects.find((item) => item.id === subjectId);

              const semesterSubject = semesterSubjects.find(
                (item) => item.subjectId === subjectId,
              );

              const isCustom =
                semesterSubject?.customCode !== null &&
                semesterSubject?.customName !== null;

              return (
                <li key={subjectId} className="selected-subject-item">
                  <span>
                    {subject?.code} – {subject?.name}
                  </span>

                  {isCustom && (
                    <button
                      type="button"
                      onClick={() => removeCustomSubject(subjectId)}
                      className="remove-subject-button"
                    >
                      Fjern
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <div className="semester-finish">
        <p className="semester-finish-info">Valgene dine lagres automatisk.</p>

        <button
          type="button"
          className="semester-finish-button"
          onClick={handleFinishSemesterSetup}
          disabled={selectedSubjectIds.length === 0}
        >
          Fullfør semesteroppsett →
        </button>
      </div>
    </main>
  );
};
