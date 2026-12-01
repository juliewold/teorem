import { useContext, useEffect, useState } from "react";
import { Link, useLocation, useParams, useSearchParams } from "react-router-dom";
import { BookOpen, Lock, Search } from "lucide-react";
import { ProtectedRoute } from "../../../components/auth/ProtectedRoute/ProtectedRoute";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { SubjectCard } from "../../../components/subjects/SubjectCard/SubjectCard";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { searchSubjects, subjects } from "../../../data/subjects";
import { getPublicSubjectMaterials } from "../../../services/subjects/publicSubjectMaterials";
import { SubjectPage } from "../SubjectPage/SubjectPage";
import "./PublicSubjects.css";

export function PublicSubjectCatalog() {
  const [params, setParams] = useSearchParams();
  const query = params.get("sok") ?? "";
  const matches = searchSubjects(query);

  return (
    <main className="public-subject-catalog site-container">
      <h1>Fag</h1>
      <p>Finn faget ditt og se hvilket studiemateriale som finnes.</p>
      <label htmlFor="catalog-search">Søk på fagkode eller fagnavn</label>
      <div className="catalog-search">
        <Search size={18} aria-hidden="true" />
        <input id="catalog-search" className="subject-search-input" type="search" value={query}
          placeholder="For eksempel TDT4120 eller algoritmer"
          onChange={event => {
            const value = event.target.value;
            setParams(value ? { sok: value } : {}, { replace: true });
          }} />
      </div>
      <div className="catalog-subject-grid">
        {matches.map(subject => <SubjectCard key={subject.id} id={subject.id} code={subject.code}
          name={subject.name} color={subject.color} icon={subject.icon} />)}
      </div>
      {!matches.length && <p role="status">Ingen fag matcher søket.</p>}
    </main>
  );
}

export function SubjectEntryPage() {
  const { user, isLoading } = useContext(AuthContext);
  const { subjectId } = useParams();

  if (isLoading) return <LoadingPlaceholder label="Laster fag…" />;
  if (user) return <ProtectedRoute><SubjectPage /></ProtectedRoute>;

  const subject = subjects.find(item => item.id === subjectId);
  return subject ? <PublicSubjectOverview key={subject.id} subject={subject} /> : (
    <main className="public-subject-overview site-container">
      <h1>Fant ikke faget</h1>
      <Link to="/fag">Se alle fag</Link>
    </main>
  );
}

function PublicSubjectOverview({ subject }: { subject: (typeof subjects)[number] }) {
  const { pathname } = useLocation();
  const [materials, setMaterials] = useState<Awaited<ReturnType<typeof getPublicSubjectMaterials>>>();

  useEffect(() => {
    const request = new AbortController();
    void getPublicSubjectMaterials(subject.id, request.signal).then(result => {
      if (!request.signal.aborted) setMaterials(result);
    });
    return () => request.abort();
  }, [subject.id]);

  return (
    <main className="public-subject-overview site-container">
      <Link to="/fag" className="catalog-back">Alle fag</Link>
      <header className="public-subject-heading">
        <p className="page-label">{subject.code}</p>
        <h1>{subject.name}</h1>
      </header>
      <section className="subject-material-panel">
        <h2>Studiemateriale i faget</h2>
        {!materials && <LoadingPlaceholder label="Sjekker studiematerialet…" />}
        {materials && materials.types.length > 0 && (
          <ul>{materials.types.map(type => <li key={type}><BookOpen size={17} aria-hidden="true" />{type}</li>)}</ul>
        )}
        {materials?.complete && materials.types.length === 0 && <p>Det er ikke lagt til studiemateriale for dette faget ennå.</p>}
        {materials && !materials.complete && <p>Den fullstendige innholdsoversikten er tilgjengelig etter innlogging.</p>}
      </section>
      <div className="subject-material-login">
        <p><Lock size={16} aria-hidden="true" /> Logg inn for å åpne studiematerialet.</p>
        <Link to="/logg-inn" state={{ from: pathname }} className="logged-out-primary-button">Logg inn til faget</Link>
      </div>
    </main>
  );
}
