import { useContext, useEffect, useState } from "react";
import { Link, useLocation, useParams, useSearchParams } from "react-router-dom";
import { Lock, Search } from "lucide-react";
import { ProtectedRoute } from "../../../components/auth/ProtectedRoute/ProtectedRoute";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { SubjectCard } from "../../../components/subjects/SubjectCard/SubjectCard";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { searchSubjects, subjects } from "../../../data/subjects";
import { hasStaticSubjectContent } from "../../../services/subjects/subjectContent";
import { getPublicCatalogAvailability } from "../../../services/subjects/publicSubjectMaterials";
import { withSubjectOrigin } from "../../../services/subjects/subjectOrigin";
import { SubjectPage } from "../SubjectPage/SubjectPage";
import "./PublicSubjects.css";

const catalogIds = subjects.map(subject => subject.id);

export function PublicSubjectCatalog() {
  const [params, setParams] = useSearchParams();
  const query = params.get("sok") ?? "";
  const { user, isLoading } = useContext(AuthContext);
  const signedIn = Boolean(user);
  const [checked, setChecked] = useState<{
    signedIn: boolean;
    result: Awaited<ReturnType<typeof getPublicCatalogAvailability>>;
  }>();

  useEffect(() => {
    if (isLoading) return;
    const request = new AbortController();
    void getPublicCatalogAvailability(catalogIds, signedIn, request.signal).then(result => {
      if (!request.signal.aborted) setChecked({ signedIn, result });
    });
    return () => request.abort();
  }, [signedIn, isLoading]);

  const availability = checked?.signedIn === signedIn ? checked.result : undefined;
  const matches = searchSubjects(query).map(subject => ({
    subject,
    rank: hasStaticSubjectContent(subject.id) || availability?.found.has(subject.id) ? 0 : availability?.complete ? 2 : 1,
  })).sort((first, second) => first.rank - second.rank);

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
      {availability && !availability.complete && matches.some(({ rank }) => rank === 1) && (
        <p>Innholdsstatus er foreløpig ukjent for noen fag.</p>
      )}
      <div className="catalog-subject-grid">
        {matches.map(({ subject, rank }) => <SubjectCard key={subject.id} id={subject.id} code={subject.code}
          name={subject.name} color={subject.color} icon={subject.icon}
          to={withSubjectOrigin(`/fag/${subject.id}`, new URLSearchParams({ fagsok: query }).toString())}
          isEmpty={rank === 2} emptyText="Ikke tilgjengelig ennå" />)}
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
  const { pathname, search } = useLocation();

  return (
    <main className="public-subject-overview site-container">
      <header className="public-subject-heading">
        <p className="page-label">{subject.code}</p>
        <h1>{subject.name}</h1>
        <p className="subject-description">{subject.description}</p>
      </header>
      <p>Bruk fagfanene for å bla i temaer og publiserte titler.</p>
      <Link to={withSubjectOrigin(`${pathname}/ressurser`, search)} className="catalog-back">Se ressurser</Link>
      <div className="subject-material-login">
        <p><Lock size={16} aria-hidden="true" /> Logg inn for å åpne studiematerialet.</p>
        <Link to="/logg-inn" state={{ from: pathname + search }} className="logged-out-primary-button">Logg inn til faget</Link>
      </div>
    </main>
  );
}
