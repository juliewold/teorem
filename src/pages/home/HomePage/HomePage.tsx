import "./HomePage.css";
import "../../subjects/curriculum/lecture/LecturePlayer.css";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { ProtectedRoute } from "../../../components/auth/ProtectedRoute/ProtectedRoute";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { SubjectCard } from "../../../components/subjects/SubjectCard/SubjectCard";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import { subjects } from "../../../data/subjects";
import { InsertionSortView } from "../../subjects/curriculum/lecture/animations/InsertionSortView";
import { traceInsertionSort } from "../../subjects/curriculum/lecture/animations/insertionSort";
import notePreviewOne from "../../../assets/notat.png";
import notePreviewTwo from "../../../assets/notat-2.png";

const sortingFrames = traceInsertionSort();

const SortingPreview = () => {
  const [step, setStep] = useState(0);
  const finished = step === sortingFrames.length - 1;

  return (
    <figure className="sorting-preview">
      <figcaption>Innsettingssortering fra TDT4120</figcaption>
      <InsertionSortView block={{ type: "pseudocode", title: "Insertion-Sort", lines: [] }} step={step} />
      <button className="logged-out-secondary-button" onClick={() => setStep(finished ? 0 : step + 1)}>
        {finished ? "Start på nytt" : "Neste steg"}
      </button>
    </figure>
  );
};

const PublicHome = () => (
  <main className="logged-out-home site-container">
    <section className="logged-out-hero">
      <div>
        <h1>Finn faget ditt.<br />Kom i gang.</h1>
        <p className="logged-out-hero-description">
          Finn fagnotater, forklaringer og eksamensøving for fagene du tar.
        </p>
        <div className="logged-out-hero-actions">
          <Link to="/fag" className="logged-out-primary-button">Finn fag</Link>
        </div>
      </div>
      <div className="logged-out-note-preview">
        <img src={notePreviewTwo} alt="Håndskrevet studienotat fra Teorem" className="logged-out-note-image logged-out-note-image-back" width="794" height="1123" />
        <img src={notePreviewOne} alt="En annen side fra de håndskrevne studienotatene" className="logged-out-note-image logged-out-note-image-front" width="2380" height="3368" />
      </div>
    </section>

    <section className="home-example">
      <div>
        <h2>Se hvordan en algoritme jobber</h2>
        <p>Her kan du prøve ett eksempel fra Algoritmer og datastrukturer. I Teorem kan du lese notater, jobbe med interaktive forklaringer og øve til eksamen. Innholdet varierer fra fag til fag.</p>
      </div>
      <SortingPreview />
    </section>
  </main>
);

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
