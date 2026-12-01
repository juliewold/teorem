import "./HomePage.css";
import { useContext, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { ProtectedRoute } from "../../../components/auth/ProtectedRoute/ProtectedRoute";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { SubjectCard } from "../../../components/subjects/SubjectCard/SubjectCard";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import { searchSubjects, subjects } from "../../../data/subjects";
import notePreviewOne from "../../../assets/notat.png";
import notePreviewTwo from "../../../assets/notat-2.png";

const featuredSubjects = ["tdt4120", "tma4412", "tdt4100", "tdt4109"].flatMap(id =>
  subjects.filter(subject => subject.id === id),
);

const sortingSteps = [
  { values: [6, 2, 4, 8], active: [0, 1], label: "Sammenlign 6 og 2." },
  { values: [2, 6, 4, 8], active: [1, 2], label: "Bytt 6 og 2. Sammenlign så 6 og 4." },
  { values: [2, 4, 6, 8], active: [2, 3], label: "Bytt 6 og 4. Sjekk at 6 og 8 står riktig." },
];

const SortingPreview = () => {
  const [step, setStep] = useState(0);
  const current = sortingSteps[step];
  const finished = step === sortingSteps.length - 1;

  return (
    <div className="sorting-preview">
      <p className="preview-label">Boblesortering</p>
      <ol aria-label="Tall i listen" className="sorting-bars">
        {current.values.map((value, index) => (
          <li key={value} className={current.active.includes(index) ? "is-active" : undefined}
            style={{ height: `${28 + value * 10}px` }}>{value}</li>
        ))}
      </ol>
      <div className="sorting-controls">
        <p aria-live="polite">{current.label}</p>
        <button className="logged-out-secondary-button" onClick={() => setStep(finished ? 0 : step + 1)}>
          {finished ? "Start på nytt" : "Neste steg"}
        </button>
      </div>
    </div>
  );
};

const FlashcardPreview = () => {
  const [showAnswer, setShowAnswer] = useState(false);
  return (
    <div className="flashcard-preview">
      <p className="preview-label">Flashcard · Algoritmer</p>
      <p className="flashcard-prompt" aria-live="polite">
        {showAnswer ? "Den finner korteste vei fra én startnode i en graf med ikke-negative kantvekter." : "Hva finner Dijkstras algoritme?"}
      </p>
      <button className="logged-out-secondary-button" onClick={() => setShowAnswer(value => !value)}>
        {showAnswer ? "Vis spørsmål" : "Vis svar"}
      </button>
    </div>
  );
};

const PublicHome = () => {
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const { hash, key } = useLocation();
  const matches = query.trim() ? searchSubjects(query) : featuredSubjects;

  useEffect(() => {
    if (hash === "#finn-fag") search.current?.focus({ preventScroll: true });
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, key]);

  return (
    <main className="logged-out-home site-container">
      <section className="logged-out-hero">
        <div className="logged-out-hero-content">
          <h1>Finn faget ditt.<br />Kom i gang.</h1>
          <p className="logged-out-hero-description">
            Finn notater, forklaringer og eksamensoppgaver for fagene du tar.
          </p>
          <div className="logged-out-hero-actions">
            <Link to={{ pathname: "/", hash: "#finn-fag" }} className="logged-out-primary-button">Finn fag</Link>
            <Link to={{ pathname: "/", hash: "#slik-fungerer-det" }} className="logged-out-secondary-button">Se hvordan det fungerer</Link>
          </div>
        </div>
        <div className="logged-out-note-preview">
          <img src={notePreviewTwo} alt="Håndskrevet studienotat fra Teorem" className="logged-out-note-image logged-out-note-image-back" width="794" height="1123" />
          <img src={notePreviewOne} alt="En annen side fra de håndskrevne studienotatene" className="logged-out-note-image logged-out-note-image-front" width="2380" height="3368" />
        </div>
      </section>

      <section id="finn-fag" className="public-subjects teorem-home-section">
        <h2><label htmlFor="public-subject-search">Finn fag</label></h2>
        <input ref={search} id="public-subject-search" className="subject-search-input" type="search"
          placeholder="Søk på fagkode eller fagnavn" value={query} onChange={event => setQuery(event.target.value)} />
        {matches.length ? (
          <div className="public-subject-results">
            {matches.map(subject => <SubjectCard key={subject.id} id={subject.id} code={subject.code}
              name={subject.name} color={subject.color} icon={subject.icon} />)}
          </div>
        ) : <p role="status">Ingen fag matcher søket.</p>}
      </section>

      <section id="slik-fungerer-det" className="teorem-home-section home-examples">
        <h2>Slik fungerer Teorem</h2>
        <section className="home-example">
          <div>
            <h3>Forstå pensum</h3>
            <p>Les fagnotatene og prøv interaktive forklaringer. Her kan du følge boblesortering steg for steg.</p>
          </div>
          <SortingPreview />
        </section>
        <section className="home-example home-example-reverse">
          <div>
            <h3>Øv til eksamen</h3>
            <p>Test hva du husker med flashcards, eller jobb deg gjennom tidligere eksamensoppgaver.</p>
          </div>
          <FlashcardPreview />
        </section>
        <section className="home-example">
          <div>
            <h3>Hold oversikt</h3>
            <p>Samle fagene du tar i Mine fag. Inne i hvert fag kan du følge fremdriften din.</p>
          </div>
          <div className="my-subjects-preview" aria-label="Eksempel på Mine fag">
            <p className="preview-label">Mine fag</p>
            <div className="my-subjects-preview-grid">
              {featuredSubjects.slice(0, 2).map(subject => (
                <div key={subject.id}><strong>{subject.code}</strong><span>{subject.name}</span></div>
              ))}
            </div>
          </div>
        </section>
      </section>

      <section id="om-teorem" className="teorem-home-section">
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
