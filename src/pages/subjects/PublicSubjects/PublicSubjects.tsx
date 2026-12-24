import { useContext, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { SubjectCard } from "../../../components/subjects/SubjectCard/SubjectCard";
import { searchSubjects, subjects } from "../../../subjects/registry";
import { getSubjectPublications } from "../../../services/subjects/subjectPublications";
import { withSubjectOrigin } from "../../../services/subjects/subjectOrigin";
import { catalogDescription } from "../../../seo/pages";
import "./PublicSubjects.css";
import "../../../styles/pageHeading.css";
import "../../../styles/searchField.css";

const catalogIds = subjects.map(subject => subject.id);

export function PublicSubjectCatalog() {
  const { isAdmin } = useContext(AuthContext);
  const [params, setParams] = useSearchParams();
  const query = params.get("sok") ?? "";
  const [availability, setAvailability] = useState<Map<string, boolean> | null>();

  useEffect(() => {
    const request = new AbortController();
    void getSubjectPublications(catalogIds, request.signal).then(result => {
      if (!request.signal.aborted) setAvailability(result);
    }).catch(() => { if (!request.signal.aborted) setAvailability(null); });
    return () => request.abort();
  }, []);

  const matches = searchSubjects(query);
  const isPublished = (id: string) => availability?.get(id) === true;
  // The sections follow the publication status, also for an admin, who can open every subject.
  const sections = availability ? [
    { id: "tilgjengelige-fag", heading: "Tilgjengelige fag", subjects: matches.filter(subject => isPublished(subject.id)) },
    { id: "under-utvikling", heading: "Under utvikling", subjects: matches.filter(subject => !isPublished(subject.id)) },
  ].filter(section => section.subjects.length > 0) : [];

  return (
    <main className="public-subject-catalog page-container">
      <header className="site-page-heading">
        <h1>Fag</h1>
        <p>{catalogDescription}</p>
      </header>
      <div className="catalog-search site-search-field">
        <Search size={18} aria-hidden="true" />
        <input type="search" value={query} aria-label="Søk på fagkode eller fagnavn"
          placeholder="Søk på fagkode eller fagnavn"
          onChange={event => {
            const value = event.target.value;
            setParams(value ? { sok: value } : {}, { replace: true });
          }} />
      </div>
      {availability === undefined && <LoadingPlaceholder label="Laster fag…" />}
      {availability === null && <p role="alert">Kunne ikke hente fagene. Last inn siden på nytt.</p>}
      {sections.map(section => <section key={section.id} className="catalog-section" aria-labelledby={section.id}>
        <h2 id={section.id}>{section.heading}</h2>
        <div className="subject-card-grid">
          {section.subjects.map(subject => <SubjectCard key={subject.id} id={subject.id} code={subject.code}
            name={subject.name} color={subject.color} icon={subject.icon}
            to={withSubjectOrigin(`/fag/${subject.id}`, new URLSearchParams({ fagsok: query }).toString())}
            muted={!isPublished(subject.id)} isEmpty={!isAdmin && !isPublished(subject.id)} emptyText="Under utvikling" />)}
        </div>
      </section>)}
      {!matches.length && <p role="status">Ingen fag matcher søket.</p>}
    </main>
  );
}
