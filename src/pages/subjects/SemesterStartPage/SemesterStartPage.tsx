import "./SemesterStartPage.css";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { searchSubjects, subjects } from "../../../data/subjects";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import { useSubjectAvailability } from "../../../hooks/useSubjectAvailability";

const subjectIds = subjects.map(subject => subject.id);

export const SemesterStartPage = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [query, setQuery] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const { semesterSubjects, semesterSubjectsError, isSelected, toggleSubject, completeSubjectSetup } = useSemesterSubjects();
  const { isChecked, isAvailable } = useSubjectAvailability(subjectIds);
  const matches = searchSubjects(query);

  const changeSelection = async (subjectId: string) => {
    setSaving(true);
    setSaveError("");
    const saved = await toggleSubject(subjectId);
    if (!saved) setSaveError("Kunne ikke lagre fagvalget. Prøv igjen.");
    setSaving(false);
  };

  const finish = () => {
    completeSubjectSetup();
    navigate(state?.from ?? "/din-side", { replace: true });
  };

  return (
    <main className="site-container subject-picker">
      <h1>Velg fagene dine</h1>
      <section className="semester-card">
        <h2>Valgte fag</h2>
        {semesterSubjects.length ? (
          <ul className="selected-subjects">
            {semesterSubjects.map(saved => {
              const subject = subjects.find(item => item.id === saved.subjectId);
              const code = saved.customCode ?? subject?.code ?? saved.subjectId.toUpperCase();
              return <li key={saved.subjectId}>
                <span>{code} · {saved.customName ?? subject?.name ?? saved.subjectId}</span>
                <button type="button" aria-label={`Fjern ${code}`} disabled={saving} onClick={() => void changeSelection(saved.subjectId)}>Fjern</button>
              </li>;
            })}
          </ul>
        ) : <p>Ingen fag valgt ennå.</p>}
      </section>

      <div className="semester-finish">
        <button className="semester-finish-button" type="button" onClick={finish} disabled={saving || !semesterSubjects.length}>Fortsett</button>
        <button className="semester-later-button" type="button" onClick={finish} disabled={saving}>Velg senere</button>
      </div>
      {(semesterSubjectsError || saveError) && <p role="alert">{semesterSubjectsError || saveError}</p>}

      <section className="semester-card">
        <h2><label htmlFor="picker-subject-search">Søk etter fag</label></h2>
        <input id="picker-subject-search" className="subject-search-input" type="search"
          placeholder="Søk på fagkode eller fagnavn" value={query} onChange={event => setQuery(event.target.value)} />
        {!matches.length && <p role="status">Ingen fag matcher søket.</p>}
        <ul className="subject-picker-results">
          {matches.map(subject => {
            const selected = isSelected(subject.id);
            const unavailable = isChecked && !isAvailable(subject.id) && !selected;
            return <li key={subject.id}>
              <label>
                <input type="checkbox" checked={selected}
                  disabled={saving || Boolean(semesterSubjectsError) || (!isChecked && !selected) || unavailable}
                  onChange={() => void changeSelection(subject.id)} />
                <span><strong>{subject.code}</strong> {subject.name}{unavailable && <small>Ikke innhold ennå</small>}</span>
              </label>
            </li>;
          })}
        </ul>
      </section>
    </main>
  );
};
