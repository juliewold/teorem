import "./HomePage.css";
import { useContext, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { ProtectedRoute } from "../../../components/auth/ProtectedRoute/ProtectedRoute";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { SubjectCard } from "../../../components/subjects/SubjectCard/SubjectCard";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import { searchSubjects, subjects } from "../../../data/subjects";
import notePreviewOne from "../../../assets/notat.png";
import notePreviewTwo from "../../../assets/notat-2.png";

const examples = [
  ["Notater", "Bruk håndskrevne utregninger og fagnotater når du repeterer."],
  ["Interaktive forklaringer", "Se hvordan en algoritme sorterer en liste, steg for steg."],
  ["Eksamensøving", "Prøv en oppgave fra en tidligere eksamen og sammenlign med løsningen."],
  ["Fremdrift", "Marker ressurser som fullført og se hva du har igjen i faget."],
];

const PublicHome = () => {
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const matches = searchSubjects(query);

  return (
    <main className="logged-out-home site-container">
      <section className="logged-out-hero">
        <div className="logged-out-hero-content">
          <h1>Studer fag for fag</h1>
          <p className="logged-out-hero-description">
            Finn notater, forklaringer og eksamensoppgaver for fagene du tar.
          </p>
          <div className="logged-out-hero-actions">
            <button className="logged-out-primary-button" onClick={() => search.current?.focus()}>Finn fag</button>
            <Link to="/logg-inn" className="logged-out-secondary-button">Logg inn</Link>
          </div>
        </div>
        <div className="logged-out-note-preview">
          <img src={notePreviewTwo} alt="Håndskrevet notat fra Teorem" className="logged-out-note-image logged-out-note-image-back" />
          <img src={notePreviewOne} alt="Håndskrevet notat fra Teorem" className="logged-out-note-image logged-out-note-image-front" />
        </div>
      </section>

      <section className="teorem-home-section">
        <h2><label htmlFor="public-subject-search">Finn fag</label></h2>
        <input ref={search} id="public-subject-search" className="subject-search-input" type="search"
          placeholder="Søk på fagkode eller fagnavn" value={query} onChange={event => setQuery(event.target.value)} />
        {query.trim() && (matches.length ? (
          <ul className="public-subject-results">
            {matches.map(subject => <li key={subject.id}><Link to={`/fag/${subject.id}`}>{subject.code} · {subject.name}</Link></li>)}
          </ul>
        ) : <p role="status">Ingen fag matcher søket.</p>)}
      </section>

      <section className="teorem-home-section">
        <h2>Slik fungerer Teorem</h2>
        <div className="logged-out-features">
          {examples.map(([title, description]) => <article className="logged-out-feature" key={title}><h3>{title}</h3><p>{description}</p></article>)}
        </div>
      </section>

      <section className="teorem-home-section">
        <h2>Om Teorem</h2>
        <p>Teorem samler studienotater, fagstoff og øving på ett sted, så du kan finne tilbake til det du jobber med.</p>
        <Link to="/AboutPage">Les mer om Teorem</Link>
      </section>

      <section className="teorem-home-section home-faq">
        <h2>Vanlige spørsmål</h2>
        <details><summary>Må jeg logge inn for å finne et fag?</summary><p>Du kan søke etter fag her på forsiden. Logg inn for å åpne studieressursene.</p></details>
        <details><summary>Kan jeg endre fagene mine senere?</summary><p>Ja. Gå til Mine fag og velg «Velg fag» for å oppdatere listen.</p></details>
        <details><summary>Har alle fag de samme ressursene?</summary><p>Innholdet varierer fra fag til fag. Åpne faget for å se hvilke ressurser og øvingsoppgaver som finnes.</p></details>
      </section>
    </main>
  );
};

const MySubjects = () => {
  const { semesterSubjects, semesterSubjectsError } = useSemesterSubjects();

  return (
    <main className="site-container my-subjects">
      <header className="my-subjects-header">
        <h1>Mine fag</h1>
        <Link className="logged-out-primary-button" to="/semesterstart">Velg fag</Link>
      </header>
      {semesterSubjectsError && <p role="alert">{semesterSubjectsError}</p>}
      {!semesterSubjects.length && !semesterSubjectsError && <p>Velg fagene du vil samle her.</p>}
      {semesterSubjects.length > 0 && <div className="my-subjects-grid">
        {semesterSubjects.map(saved => {
          const subject = subjects.find(item => item.id === saved.subjectId);
          return <SubjectCard key={saved.subjectId} id={saved.subjectId}
            code={saved.customCode ?? subject?.code ?? saved.subjectId.toUpperCase()}
            name={saved.customName ?? subject?.name ?? saved.subjectId}
            color={subject?.color} icon={subject?.icon} />;
        })}
      </div>}
    </main>
  );
};

export const HomePage = () => {
  const { user, isLoading } = useContext(AuthContext);
  if (isLoading) return <LoadingPlaceholder label="Laster forsiden…" />;
  return user ? <ProtectedRoute><MySubjects /></ProtectedRoute> : <PublicHome />;
};
