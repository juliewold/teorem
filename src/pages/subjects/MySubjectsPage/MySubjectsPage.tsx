import { buttonClass } from "../../../components/ui/Button/buttonClass";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Pencil, Plus } from "lucide-react";
import { SubjectCard } from "../../../components/subjects/SubjectCard/SubjectCard";
import { renderSubjectIcon } from "../../../components/subjects/SubjectCard/subjectIcon";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import { useSubjectProgress } from "../../../hooks/useSubjectProgress";
import { readRecentLearning } from "../../../hooks/useRecentLearning";
import { subjects } from "../../../subjects/registry";
import { getSubjectPublications } from "../../../services/subjects/subjectPublications";
import { listMyAccess, type MyAccess } from "../../../services/content/contentAccess";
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
  const empty = !semesterSubjects.length && !semesterSubjectsError;
  const pickerLink = <Link className={buttonClass("quiet", "small")} to="/min-side/fag">
    {empty ? <Plus size={16} aria-hidden="true" /> : <Pencil size={16} aria-hidden="true" />} {empty ? "Legg til fag" : "Endre fag"}
  </Link>;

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
        {!empty && pickerLink}
      </header>
      {semesterSubjectsError && <p role="alert">{semesterSubjectsError}</p>}
      {statusError && semesterSubjects.length > 0 && <p role="alert">Kunne ikke hente publiseringsstatus for fagene dine.</p>}
      {empty && <div className="ui-card personal-home-empty">
        <h3>Du har ingen fag ennå</h3>
        <p>Legg til fagene du ønsker å jobbe med, så får du dem samlet her.</p>
        {pickerLink}
      </div>}
      {semesterSubjects.length > 0 && <div className="subject-card-grid">
        {semesterSubjects.map(saved => {
          const known = subjectIds.includes(saved.subjectId);
          const published = publications?.get(saved.subjectId);
          return <PersonalSubjectCard key={saved.subjectId} saved={saved}
            canOpen={isAdmin || !known || published === true}
            unavailable={published === false} />;
        })}
      </div>}
    </section>
    <AccessSection />
  </main>;
};

// Purchases and access on one place. The list is read with row level security, so it only shows the signed-in user's rows.
function AccessSection() {
  const { user } = useContext(AuthContext);
  const [access, setAccess] = useState<MyAccess[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!user) return;
    let active = true;
    void listMyAccess().then(rows => {
      if (active) setAccess(rows);
    }).catch(() => {
      if (active) setFailed(true);
    });
    return () => { active = false; };
  }, [user]);

  if (!user) return null;
  return <section className="my-access" aria-labelledby="mine-kjop">
    <h2 id="mine-kjop">Mine kjøp og tilgang</h2>
    {failed && <p role="alert">Tilgangen din kunne ikke hentes. Prøv igjen senere.</p>}
    {!failed && access === null && <p>Laster tilgang …</p>}
    {access && access.length === 0 && <p>Du har ingen kjøp eller tilganger ennå.</p>}
    {access && access.length > 0 && <ul className="my-access-list">
      {access.map(entry => <li key={entry.id}>
        <strong>{entry.offer?.title ?? "Tilgang"}</strong>
        <span>{entry.source_type === "purchase" ? "Kjøpt" : entry.source_type === "manual" ? "Gitt av Teorem" : "Pakke"} · {new Date(entry.granted_at).toLocaleDateString("nb-NO")}</span>
      </li>)}
    </ul>}
  </section>;
}

function PersonalSubjectCard({ saved, canOpen, unavailable }: { saved: SemesterSubject; canOpen: boolean; unavailable: boolean }) {
  const subject = subjects.find(item => item.id === saved.subjectId);
  const code = saved.customCode ?? subject?.code ?? saved.subjectId.toUpperCase();
  const name = saved.customName ?? subject?.name ?? saved.subjectId;
  const to = `/fag/${encodeURIComponent(saved.subjectId)}?fra=din-side`;
  const { subjectProgress, isLoading, errorMessage } = useSubjectProgress(canOpen ? saved.subjectId : undefined);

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
  </article>;
}
