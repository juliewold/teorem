import { Button } from "../../../components/ui/Button/Button";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { subjects } from "../../../subjects/registry";
import { getSubjectPublications, initializeSubjectPublications, setSubjectPublication } from "../../../services/subjects/subjectPublications";
import { getSubjectCatalogAvailability } from "../../../services/subjects/subjectCatalogAvailability";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { SubjectCard } from "../../../components/subjects/SubjectCard/SubjectCard";
import { PublicationSwitch } from "./PublicationSwitch";
import "./AdminPage.css";
import "./AdminSubjectsPage.css";

const subjectIds = subjects.map(subject => subject.id);

async function loadPublications(signal: AbortSignal) {
  const saved = await getSubjectPublications(subjectIds, signal);
  if (!saved) throw new Error("Publisering er ikke tilgjengelig.");
  const missing = subjectIds.filter(id => !saved.has(id));
  if (!missing.length || signal.aborted) return saved;

  const availability = await getSubjectCatalogAvailability(missing, true, signal);
  // A failed or incomplete legacy check must not close a previously open link.
  const defaults = new Map(missing.map(id => [id, availability.get(id) !== "under-development"]));
  await initializeSubjectPublications(defaults, signal);
  if (signal.aborted) return saved;
  const initialized = await getSubjectPublications(subjectIds, signal);
  if (initialized?.size !== subjectIds.length) throw new Error("Kunne ikke bekrefte alle fagstatusene.");
  return initialized;
}

export function AdminSubjectsPage() {
  const [publications, setPublications] = useState<Map<string, boolean>>();
  const pendingIds = useRef(new Set<string>());
  const [pending, setPending] = useState(new Map<string, boolean>());
  const [errors, setErrors] = useState(new Map<string, string>());
  const [showDeployNotice, setShowDeployNotice] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const request = new AbortController();
    void loadPublications(request.signal).then(rows => {
      if (!request.signal.aborted) setPublications(rows);
    }).catch(() => {
      if (!request.signal.aborted) setLoadFailed(true);
    });
    return () => request.abort();
  }, [attempt]);

  async function save(id: string, publish: boolean) {
    if (pendingIds.current.has(id)) return;
    pendingIds.current.add(id);
    setPending(current => new Map(current).set(id, publish));
    setErrors(current => {
      const next = new Map(current);
      next.delete(id);
      return next;
    });
    try {
      await setSubjectPublication(id, publish);
      setPublications(current => new Map(current).set(id, publish));
      setShowDeployNotice(true);
    } catch {
      setErrors(current => new Map(current).set(id, "Kunne ikke lagre statusen. Prøv igjen."));
    } finally {
      pendingIds.current.delete(id);
      setPending(current => {
        const next = new Map(current);
        next.delete(id);
        return next;
      });
    }
  }

  return <main className="page-container">
    <Link to="/admin" className="back-link">← Tilbake til adminpanelet</Link>
    <h1>Administrer fag</h1>
    <p className="admin-deploy-notice" role="status">
      {showDeployNotice && <>
        Fagstatusen er lagret. Kjør{" "}
        <a href="https://github.com/juliewold/teorem/actions/workflows/deploy.yml" target="_blank" rel="noopener noreferrer">
          Deploy to GitHub Pages
        </a>{" "}
        på main for å oppdatere fagoversiktene og nettstedskartet.
      </>}
    </p>
    {!loadFailed && !publications && <LoadingPlaceholder label="Laster fagstatus…" />}
    {loadFailed && <p role="alert">Kunne ikke hente fagstatus.{" "}
      <Button variant="quiet" size="small" onClick={() => { setLoadFailed(false); setAttempt(value => value + 1); }}>Prøv igjen</Button>
    </p>}
    {publications && <div className="admin-grid admin-subject-grid">
      {subjects.map(subject => {
        const published = pending.get(subject.id) ?? publications.get(subject.id) === true;
        const saving = pending.has(subject.id);
        const error = errors.get(subject.id);
        return <SubjectCard key={subject.id} {...subject} year={undefined} footer={
          <div className="admin-subject-controls">
            <PublicationSwitch label={subject.code} published={published} saving={saving}
              error={error} onChange={() => void save(subject.id, !published)} />
            <Link className="back-link admin-content-link" to={`/admin/fag/${subject.id}`}>Administrer faginnhold →</Link>
          </div>
        } />;
      })}
    </div>}
  </main>;
}
