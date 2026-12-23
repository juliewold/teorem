import { Button } from "../../../components/ui/Button/Button";
import { buttonClass } from "../../../components/ui/Button/buttonClass";
import "./SemesterStartPage.css";
import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { searchSubjects, subjects } from "../../../subjects/registry";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import { getSubjectPublications } from "../../../services/subjects/subjectPublications";
import { SubjectCard } from "../../../components/subjects/SubjectCard/SubjectCard";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";

const subjectIds = subjects.map(subject => subject.id);

export const SemesterStartPage = ({ edit = false }: { edit?: boolean }) => {
  const { semesterSubjects, isLoadingSemesterSubjects, needsSubjectSetup } = useSemesterSubjects();
  if (isLoadingSemesterSubjects) return <LoadingPlaceholder label="Laster fagene dine…" />;
  return <SubjectPicker edit={edit} initial={edit ? semesterSubjects.map(item => item.subjectId) : []}
    allowed={edit || needsSubjectSetup} />;
};

function SubjectPicker({ edit, initial, allowed }: { edit: boolean; initial: string[]; allowed: boolean }) {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [canEnter] = useState(allowed);
  const [originalSelection] = useState(initial);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(() => new Set(initial));
  const [publications, setPublications] = useState<Map<string, boolean>>();
  const [loadFailed, setLoadFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const { semesterSubjects, addSubject, removeSubject, completeSubjectSetup } = useSemesterSubjects();

  useEffect(() => {
    const request = new AbortController();
    void getSubjectPublications(subjectIds, request.signal).then(rows => {
      if (!request.signal.aborted) {
        if (rows) setPublications(rows);
        else setLoadFailed(true);
      }
    }).catch(() => { if (!request.signal.aborted) setLoadFailed(true); });
    return () => request.abort();
  }, []);

  const matches = searchSubjects(query).filter(subject => publications?.get(subject.id) === true || originalSelection.includes(subject.id));
  const legacy = semesterSubjects.filter(item => !subjectIds.includes(item.subjectId));
  const toggle = (id: string) => setSelected(previous => {
    const next = new Set(previous);
    if (next.has(id)) next.delete(id);
    else if (publications?.get(id) === true || originalSelection.includes(id)) next.add(id);
    return next;
  });

  async function finish(skip = false) {
    setSaving(true);
    setSaveError("");
    try {
      if (edit && !(await completeSubjectSetup())) throw new Error();
      if (!skip) {
        const current = new Set(semesterSubjects.map(item => item.subjectId));
        for (const id of selected) {
          if (!current.has(id) && !(await addSubject(id))) throw new Error();
        }
        for (const id of current) {
          if (!selected.has(id) && !(await removeSubject(id))) throw new Error();
        }
      }
      if (!edit && !(await completeSubjectSetup())) throw new Error();
      navigate(edit ? "/min-side" : state?.from ?? "/min-side", { replace: !edit });
    } catch {
      setSaveError("Kunne ikke lagre fagvalget. Prøv igjen.");
      setSaving(false);
    }
  }

  if (!canEnter) return <Navigate to={state?.from ?? "/min-side"} replace />;

  return <main className="page-container subject-picker">
    <header>
      {!edit && <p className="page-label">Velkommen til Teorem!</p>}
      <h1>{edit ? "Endre fag" : "Hvilke fag tar du?"}</h1>
      <p className="page-description">{edit
        ? "Velg fagene du vil ha på Min side. Fremdrift og notater beholdes når du fjerner et fag."
        : "Velg fagene du ønsker å jobbe med. Du kan alltid legge til eller fjerne fag senere."}</p>
    </header>
    <label htmlFor="picker-subject-search">Søk etter fag</label>
    <input id="picker-subject-search" className="subject-search-input" type="search"
      placeholder="Søk på fagkode eller fagnavn" value={query} onChange={event => setQuery(event.target.value)} />
    {!publications && !loadFailed && <LoadingPlaceholder label="Laster fag…" />}
    {loadFailed && <p role="alert">Kunne ikke hente publiserte fag.</p>}
    {publications && <>
      {!matches.length && <p role="status">Ingen fag matcher søket.</p>}
      <div className="subject-choice-grid">
        {matches.map(subject => <SubjectCard key={subject.id} {...subject} year={undefined}
          selection={{ selected: selected.has(subject.id), disabled: saving, onToggle: () => toggle(subject.id) }} />)}
        {legacy.filter(item => `${item.customCode ?? ""} ${item.customName ?? item.subjectId}`.toLocaleLowerCase("nb").includes(query.toLocaleLowerCase("nb")))
          .map(item => <SubjectCard key={item.subjectId} id={item.subjectId} code={item.customCode ?? item.subjectId} name={item.customName ?? item.subjectId}
            selection={{ selected: selected.has(item.subjectId), disabled: saving, onToggle: () => toggle(item.subjectId) }} />)}
      </div>
    </>}
    {saveError && <p role="alert">{saveError}</p>}
    <div className="subject-choice-actions">
      <span role="status">{selected.size} {selected.size === 1 ? "valgt fag" : "valgte fag"}</span>
      <div>
        {edit ? <Link className={buttonClass("quiet")} to="/min-side" onClick={event => { if (saving) event.preventDefault(); }}>Avbryt</Link>
          : <Button variant="quiet" disabled={saving} onClick={() => void finish(true)}>Velg senere</Button>}
        <Button disabled={saving || !publications || (!edit && !selected.size)}
          onClick={() => void finish()}>{saving ? "Lagrer …" : edit ? "Lagre fagvalg" : "Kom i gang"}</Button>
      </div>
    </div>
  </main>;
}
