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
import { listPurchasedSubjectIds } from "../../../services/content/contentAccess";
import type { SemesterSubject } from "../../../services/subjects/semesterSubjectsService";
import "./MySubjectsPage.css";
import "../../../styles/pageHeading.css";

const subjectIds = subjects.map(subject => subject.id);

export const MySubjectsPage = () => {
  const { user, isAdmin } = useContext(AuthContext);
  const { semesterSubjects, semesterSubjectsError } = useSemesterSubjects();
  const [publications, setPublications] = useState<Map<string, boolean>>();
  const [statusError, setStatusError] = useState(false);
  const [purchasedIds, setPurchasedIds] = useState<string[]>([]);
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

  // Bought subjects are shown even when they are not chosen, so access never depends on the subject selection.
  useEffect(() => {
    if (!user) return;
    let active = true;
    void listPurchasedSubjectIds().then(ids => {
      if (active) setPurchasedIds(ids);
    }).catch(() => {
      if (active) setPurchasedIds([]);
    });
    return () => { active = false; };
  }, [user]);
  const chosenIds = new Set(semesterSubjects.map(subject => subject.subjectId));
  const mySubjects: MySubject[] = [
    ...semesterSubjects.map(saved => ({ subjectId: saved.subjectId, customCode: saved.customCode, customName: saved.customName })),
    ...purchasedIds.filter(id => !chosenIds.has(id)).map(id => ({ subjectId: id, customCode: null, customName: null })),
  ];

  const recent = readRecentLearning(user?.id);
  const recentSubject = subjects.find(subject => subject.id === recent?.subjectId);
  const canResume = recent && recentSubject && (isAdmin || publications?.get(recent.subjectId) === true);
  const empty = !mySubjects.length && !semesterSubjectsError;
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
      {mySubjects.length > 0 && <div className="subject-card-grid">
        {mySubjects.map(item => {
          const known = subjectIds.includes(item.subjectId);
          const published = publications?.get(item.subjectId);
          return <PersonalSubjectCard key={item.subjectId} subject={item}
            canOpen={isAdmin || !known || published === true}
            unavailable={published === false} />;
        })}
      </div>}
    </section>
  </main>;
};

type MySubject = Pick<SemesterSubject, "subjectId" | "customCode" | "customName">;

function PersonalSubjectCard({ subject: item, canOpen, unavailable }: { subject: MySubject; canOpen: boolean; unavailable: boolean }) {
  const subject = subjects.find(entry => entry.id === item.subjectId);
  const code = item.customCode ?? subject?.code ?? item.subjectId.toUpperCase();
  const name = item.customName ?? subject?.name ?? item.subjectId;
  const to = `/fag/${encodeURIComponent(item.subjectId)}?fra=din-side`;
  const { subjectProgress, isLoading, errorMessage } = useSubjectProgress(canOpen ? item.subjectId : undefined);

  return <article className="personal-subject-card">
    <SubjectCard id={item.subjectId} code={code} name={name} color={subject?.color} icon={subject?.icon}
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
