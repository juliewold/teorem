import { useContext, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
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

  const matches = searchSubjects(query).map(subject => ({
    subject,
    published: availability?.get(subject.id),
  })).sort((first, second) => Number(second.published === true) - Number(first.published === true));

  return (
    <main className="public-subject-catalog site-container site-heading-page">
      <header className="site-page-heading">
        <h1>Fag</h1>
        <p>{catalogDescription}</p>
      </header>
      <label htmlFor="catalog-search">Søk på fagkode eller fagnavn</label>
      <div className="catalog-search site-search-field">
        <Search size={18} aria-hidden="true" />
        <input id="catalog-search" type="search" value={query}
          placeholder="For eksempel TDT4120 eller algoritmer"
          onChange={event => {
            const value = event.target.value;
            setParams(value ? { sok: value } : {}, { replace: true });
          }} />
      </div>
      <div className="catalog-subject-grid" aria-busy={availability === undefined}>
        {matches.map(({ subject, published }) => <SubjectCard key={subject.id} id={subject.id} code={subject.code}
          name={subject.name} color={subject.color} icon={subject.icon}
          to={withSubjectOrigin(`/fag/${subject.id}`, new URLSearchParams({ fagsok: query }).toString())}
          isEmpty={!isAdmin && published !== true} emptyText={!isAdmin && availability && published !== true ? "Under utvikling" : undefined} />)}
      </div>
      {!matches.length && <p role="status">Ingen fag matcher søket.</p>}
    </main>
  );
}
