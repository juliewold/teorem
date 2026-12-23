import { buttonClass } from "../../../components/ui/Button/buttonClass";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MoreHorizontal, Plus } from "lucide-react";
import { SubjectCard } from "../../../components/subjects/SubjectCard/SubjectCard";
import { renderSubjectIcon } from "../../../components/subjects/SubjectCard/subjectIcon";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import { useSubjectProgress } from "../../../hooks/useSubjectProgress";
import { readRecentLearning } from "../../../hooks/useRecentLearning";
import { subjects } from "../../../subjects/registry";
import { getSubjectPublications } from "../../../services/subjects/subjectPublications";
import type { SemesterSubject } from "../../../services/subjects/semesterSubjectsService";
import "./MySubjectsPage.css";
import "../../../styles/pageHeading.css";

const subjectIds = subjects.map(subject => subject.id);

export const MySubjectsPage = () => {
  const { user, isAdmin } = useContext(AuthContext);
  const { semesterSubjects, semesterSubjectsError } = useSemesterSubjects();
  const [publications, setPublications] = useState<Map<string, boolean>>();
  const [statusError, setStatusError] = useState(false);
  useEffect(() => {
    const request = new AbortController();
    void getSubjectPublications(subjectIds, request.signal).then(rows => {
      if (!request.signal.aborted) {
        if (rows) setPublications(rows);
        else setStatusError(true);
      }
    }).catch(() => { if (!request.signal.aborted) setStatusError(true); });
    return () => request.abort();
  }, []);

  const recent = readRecentLearning(user?.id);
  const recentSubject = subjects.find(subject => subject.id === recent?.subjectId);
  const canResume = recent && recentSubject && (isAdmin || publications?.get(recent.subjectId) === true);
  const addLink = <Link className={buttonClass("quiet", "small")} to="/min-side/fag"><Plus size={16} aria-hidden="true" /> Legg til fag</Link>;
  const empty = !semesterSubjects.length && !semesterSubjectsError;

  return <main className="page-container personal-home">
    <header className="site-page-heading">
      <h1>Min side</h1>
    </header>
    {canResume && <section className="recent-learning" aria-labelledby="fortsett">
      <span className="recent-learning-icon" aria-hidden="true">{renderSubjectIcon(recentSubject.icon)}</span>
      <div>
        <h2 id="fortsett">Fortsett der du slapp</h2>
        <strong>{recent.title}</strong>
        <p><span>{recentSubject.code}</span> {recentSubject.name}</p>
      </div>
      <Link className={buttonClass()} to={recent.to}>Fortsett læringen <ArrowRight size={18} aria-hidden="true" /></Link>
    </section>}
    <section aria-labelledby="mine-fag">
      <header className="my-subjects-header">
        <h2 id="mine-fag">Mine fag</h2>
        {!empty && addLink}
      </header>
      {semesterSubjectsError && <p role="alert">{semesterSubjectsError}</p>}
      {statusError && semesterSubjects.length > 0 && <p role="alert">Kunne ikke hente publiseringsstatus for fagene dine.</p>}
      {empty && <div className="ui-card personal-home-empty">
        <h3>Du har ingen fag ennå</h3>
        <p>Legg til fagene du ønsker å jobbe med, så får du dem samlet her.</p>
        {addLink}
      </div>}
      {semesterSubjects.length > 0 && <div className="personal-subject-grid">
        {semesterSubjects.map(saved => {
          const known = subjectIds.includes(saved.subjectId);
          const published = publications?.get(saved.subjectId);
          return <PersonalSubjectCard key={saved.subjectId} saved={saved}
            canOpen={isAdmin || !known || published === true}
            unavailable={published === false} />;
        })}
      </div>}
    </section>
  </main>;
};

function PersonalSubjectCard({ saved, canOpen, unavailable }: { saved: SemesterSubject; canOpen: boolean; unavailable: boolean }) {
  const { removeSubject } = useSemesterSubjects();
  const [removing, setRemoving] = useState(false);
  const [failed, setFailed] = useState(false);
  const subject = subjects.find(item => item.id === saved.subjectId);
  const code = saved.customCode ?? subject?.code ?? saved.subjectId.toUpperCase();
  const name = saved.customName ?? subject?.name ?? saved.subjectId;
  const base = `/fag/${encodeURIComponent(saved.subjectId)}`;
  const to = `${base}?fra=din-side`;
  const { subjectProgress, isLoading, errorMessage } = useSubjectProgress(canOpen ? saved.subjectId : undefined);

  async function remove() {
    if (removing) return;
    setRemoving(true);
    setFailed(false);
    if (!(await removeSubject(saved.subjectId))) { setFailed(true); setRemoving(false); }
  }

  return <article className="personal-subject-card">
    <SubjectCard id={saved.subjectId} code={code} name={name} color={subject?.color} icon={subject?.icon}
      to={to} isEmpty={!canOpen} emptyText={!canOpen && unavailable ? "Under utvikling" : undefined}
      footer={canOpen ? <div className="personal-subject-progress">
        {errorMessage && <span>Kunne ikke hente fremdriften</span>}
        {!isLoading && !errorMessage && <>
          <progress max={100} value={subjectProgress.progress} aria-label={`Fremdrift i ${code}`} />
          <span aria-hidden="true">{subjectProgress.progress} %</span>
        </>}
      </div> : undefined} />
    <details className="personal-subject-menu">
      <summary aria-label={`Handlinger for ${code}`}><MoreHorizontal size={20} aria-hidden="true" /></summary>
      <div>
        <button type="button" disabled={removing} onClick={() => void remove()}>Fjern fag</button>
        {failed && <p role="alert">Kunne ikke fjerne faget. Prøv igjen.</p>}
      </div>
    </details>
  </article>;
}
