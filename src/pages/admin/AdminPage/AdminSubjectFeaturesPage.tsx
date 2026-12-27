import { Button } from "../../../components/ui/Button/Button";
import { useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { getSubjectFeatures } from "../../../subjects/features";
import { subjects } from "../../../subjects/registry";
import { useFeaturePublications } from "../../../hooks/useFeaturePublications";
import { setFeaturePublication } from "../../../services/subjects/subjectPublications";
import { PublicationSwitch } from "./PublicationSwitch";
import { ContentOffersPanel } from "./ContentOffersPanel";
import "./AdminPage.css";
import "./AdminSubjectsPage.css";
import "../../../components/subjects/SubjectFeatureCard/SubjectFeatureCard.css";

export function AdminSubjectFeaturesPage() {
  const { subjectId } = useParams();
  const subject = subjects.find(item => item.id === subjectId);
  return <main className="page-container">
    <Link className="back-link" to="/admin/fag">← Administrer fag</Link>
    <h1>Administrer faginnhold</h1>
    {subject ? <>
      <p>{subject.code} · {subject.name}</p>
      <Link className="back-link" to={`/fag/${subject.id}`}>Åpne fagsiden →</Link>
      <FeatureGrid key={subject.id} subjectId={subject.id} />
      <ContentOffersPanel key={`${subject.id}-offers`} subjectId={subject.id} />
    </> : <p>Fant ikke faget.</p>}
  </main>;
}

function FeatureGrid({ subjectId }: { subjectId: string }) {
  const [attempt, setAttempt] = useState(0);
  const publications = useFeaturePublications(subjectId, attempt);
  const [saved, setSaved] = useState(new Map<string, boolean>());
  const [pending, setPending] = useState(new Map<string, boolean>());
  const [errors, setErrors] = useState(new Map<string, string>());
  const pendingIds = useRef(new Set<string>());

  async function save(id: string, publish: boolean) {
    if (pendingIds.current.has(id)) return;
    pendingIds.current.add(id);
    setPending(current => new Map(current).set(id, publish));
    setErrors(current => without(current, id));
    try {
      await setFeaturePublication(subjectId, id, publish);
      setSaved(current => new Map(current).set(id, publish));
    } catch {
      setErrors(current => new Map(current).set(id, "Kunne ikke lagre statusen. Prøv igjen."));
    } finally {
      pendingIds.current.delete(id);
      setPending(current => without(current, id));
    }
  }

  return <>
    {publications === undefined && <LoadingPlaceholder label="Laster publiseringsstatus…" />}
    {publications === null && <p role="alert">Kunne ikke hente publiseringsstatus.{" "}
      <Button variant="quiet" size="small" onClick={() => setAttempt(value => value + 1)}>Prøv igjen</Button>
    </p>}
    <div className="admin-grid admin-subject-grid">
      {getSubjectFeatures(subjectId).map(({ id, title, icon: Icon, path }) => {
        const published = pending.get(id) ?? saved.get(id) ?? publications?.get(id) ?? false;
        return <article key={id} className="ui-card subject-feature-card admin-feature-card">
          <div className="subject-feature-icon"><Icon size={24} aria-hidden="true" /></div>
          <div className="subject-feature-copy">
            <h3>{title}</h3>
            {publications && <PublicationSwitch label={title.toLowerCase()} published={published}
              saving={pending.has(id)} error={errors.get(id)} onChange={() => void save(id, !published)} />}
            <Link className="back-link admin-content-link" to={`/fag/${subjectId}/${path}`}
              aria-label={`Åpne ${title.toLowerCase()}`}>Åpne funksjonen →</Link>
          </div>
        </article>;
      })}
    </div>
  </>;
}

function without<T>(current: Map<string, T>, key: string) {
  const next = new Map(current);
  next.delete(key);
  return next;
}
