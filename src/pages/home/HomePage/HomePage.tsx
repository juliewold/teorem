import "./HomePage.css";
import "../../subjects/curriculum/lecture/LecturePlayer.css";
import { useState } from "react";
import { Link } from "react-router-dom";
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

export const HomePage = () => (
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
        <p>Teorem samler fagnotater, interaktive forklaringer og eksamensøving, så du kan finne fagstoff og følge fremdriften på ett sted. Her kan du prøve et eksempel fra Algoritmer og datastrukturer.</p>
      </div>
      <SortingPreview />
    </section>
  </main>
);
