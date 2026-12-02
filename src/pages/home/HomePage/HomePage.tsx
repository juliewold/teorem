import "./HomePage.css";
import "../../subjects/curriculum/lecture/LecturePlayer.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, Layers, PencilLine } from "lucide-react";
import { tdt4120Curriculum } from "../../../data/curriculum/tdt4120";
import { kongruensQuestions } from "../../../data/practiceQuestions/tma4412/kongruens";
import { BfsView, DijkstraView } from "../../subjects/curriculum/lecture/animations/GraphViews";
import { traceDijkstra } from "../../subjects/curriculum/lecture/animations/dijkstra";
import { InsertionSortView } from "../../subjects/curriculum/lecture/animations/InsertionSortView";
import { StablePreviewSize } from "../../subjects/curriculum/lecture/animations/StablePreviewSize";
import { traceInsertionSort } from "../../subjects/curriculum/lecture/animations/insertionSort";
import noteOne from "../../../assets/notat.png";
import noteTwo from "../../../assets/notat-2.png";

const [concept, exercise] = kongruensQuestions;
const sortingSteps = traceInsertionSort().length;
const routeSteps = traceDijkstra().length;
const retryFeedback = "Prøv igjen. Hvor mye blir til overs etter divisjonen?";
const previewBlock = { type: "pseudocode" as const, title: "", lines: [] };

function StableLabel({ label, sizingLabel }: { label: string; sizingLabel: string }) {
  return <span className="stable-preview-label">
    <span>{label}</span>
    <span className="stable-preview-measure" aria-hidden="true">{sizingLabel}</span>
  </span>;
}

function StepControls({ step, total, setStep }: { step: number; total: number; setStep: (step: number) => void }) {
  return <div className="landing-steps">
    <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>Forrige</button>
    <span aria-live="polite">
      <StableLabel label={`Steg ${step + 1} av ${total}`} sizingLabel={`Steg ${total} av ${total}`} />
    </span>
    <button type="button" onClick={() => setStep(step + 1 === total ? 0 : step + 1)}>
      <StableLabel label={step + 1 === total ? "Start på nytt" : "Neste steg"} sizingLabel="Start på nytt" />
    </button>
  </div>;
}

function SortingPreview() {
  const [step, setStep] = useState(0);
  return <div className="landing-visual landing-animation">
    <p className="landing-sample-label">TDT4120 · Innsettingssortering</p>
    <InsertionSortView block={previewBlock} step={step} stableLayout />
    <StepControls step={step} total={sortingSteps} setStep={setStep} />
  </div>;
}

function RoutePreview() {
  const [step, setStep] = useState(0);
  return <div className="landing-visual landing-animation landing-route">
    <p className="landing-sample-label">TDT4120 · Dijkstras algoritme</p>
    <DijkstraView block={previewBlock} step={step} stableLayout />
    <StepControls step={step} total={routeSteps} setStep={setStep} />
  </div>;
}

function ExercisePreview() {
  const [answer, setAnswer] = useState("");
  return <div className="landing-visual landing-exercise">
    <p className="landing-sample-label">TMA4412 · Kongruensregning</p>
    <p className="landing-question">{exercise.question}</p>
    <div className="landing-options" role="group" aria-label="Svaralternativer">
      {exercise.type === "multiple-choice" && exercise.options.map(option => <button type="button" key={option} aria-pressed={answer === option} onClick={() => setAnswer(option)}>{option}</button>)}
    </div>
    <StablePreviewSize alternatives={[exercise.explanation, retryFeedback].map(message => <p className="landing-feedback">{message}</p>)}>
      <p className="landing-feedback" aria-live="polite">{answer && (answer === exercise.correctAnswer ? exercise.explanation : retryFeedback)}</p>
    </StablePreviewSize>
  </div>;
}

function FlashcardPreview() {
  const [flipped, setFlipped] = useState(false);
  return <div className="landing-visual landing-flashcard">
    <p className="landing-sample-label">TMA4412 · Øvingsspørsmål som flashcard</p>
    <StablePreviewSize alternatives={[concept.question, concept.correctAnswer].map(text => <p className="landing-question">{text}</p>)}>
      <p className="landing-question" aria-live="polite">{flipped ? concept.correctAnswer : concept.question}</p>
    </StablePreviewSize>
    <button type="button" onClick={() => setFlipped(value => !value)}>
      <StableLabel label={flipped ? "Vis spørsmål" : "Vis svar"} sizingLabel="Vis spørsmål" />
    </button>
  </div>;
}

export function HomePage() {
  return (
    <main className="site-container product-home">
      <section className="product-hero">
        <div className="product-hero-copy">
          <p className="landing-eyebrow">Læringsplattform for NTNU-studenter</p>
          <h1>Komplisert pensum.<br /><em>Enkelt forklart.</em></h1>
          <p>Forstå pensum i sivilingeniørfagene ved NTNU med visuelle forklaringer, interaktive illustrasjoner og eksamensrettede oppgaver.</p>
          <div className="product-actions">
            <Link to="/fag" className="logged-out-primary-button">Utforsk fag</Link>
          </div>
        </div>
        <div className="product-collage">
          <figure className="collage-graph">
            <figcaption>Bredde-først-søk <span>TDT4120</span></figcaption>
            <BfsView block={previewBlock} step={8} />
          </figure>
          <figure className="collage-note">
            <img src={noteTwo} width={794} height={1123} alt="Håndskrevet fagnotat fra Teorem" />
          </figure>
          <div className="collage-question">
            <p className="landing-sample-label">Diskret matematikk</p>
            <p>{concept.question}</p>
          </div>
        </div>
      </section>

      <section className="product-section" id="slik-fungerer-det">
        <h2>Alt du trenger for å forstå faget</h2>
        <div className="product-feature-grid">
          <article className="product-feature">
            <h3>Visuelle pensumforklaringer</h3>
            <p>Pensum forklart på en forståelig måte med figurer, illustrasjoner og konkrete eksempler.</p>
            <div className="landing-visual landing-animation landing-graph">
              <p className="landing-sample-label">TDT4120 · Bredde-først-søk</p>
              <BfsView block={previewBlock} step={12} />
            </div>
          </article>
          <article className="product-feature">
            <h3>Interaktiv læring</h3><p>Følg algoritmer, utregninger og konsepter steg for steg, i ditt eget tempo.</p>
            <SortingPreview />
          </article>
          <article className="product-feature">
            <h3>Eksamensrettede oppgaver</h3><p>Øv på relevante oppgavetyper med løsningsforslag og forklaringer på fremgangsmåten.</p>
            <ExercisePreview />
          </article>
          <article className="product-feature">
            <h3>Flashcards og repetisjon</h3><p>Repeter sentrale begreper, formler og metoder, og test hva du faktisk har lært.</p>
            <FlashcardPreview />
          </article>
          <article className="product-feature">
            <h3>Fagnotater og oppsummeringer</h3><p>Oversiktlige notater, formler og sammendrag som gjør det enklere å repetere pensum.</p>
            <figure className="landing-visual landing-notes">
              <img src={noteOne} width={2380} height={3368} loading="lazy" alt="Originalt håndskrevet fagnotat med utregninger og figurer" />
              <img src={noteTwo} width={794} height={1123} loading="lazy" alt="En annen side med håndskrevne fagnotater" />
            </figure>
          </article>
          <article className="product-feature">
            <h3>Strukturert læring</h3><p>Følg pensum i en naturlig rekkefølge og hold oversikt over hva du har gjennomført.</p>
            <div className="landing-visual landing-syllabus">
              <p className="landing-sample-label">TDT4120 · Eksempel på fremdrift</p>
              <progress value={1} max={3} aria-label="Én av tre forelesninger gjennomført" />
              <ol>{tdt4120Curriculum.units.slice(0, 3).map((unit, index) => <li key={unit.id}>
                <span>{unit.title}</span><small>{index === 0 ? "Fullført" : "Gjenstår"}</small>
              </li>)}</ol>
            </div>
          </article>
        </div>
      </section>

      <section className="product-section product-method">
        <h2>Forståelse fremfor pugging.</h2>
        <p>Pensum skal ikke være vanskeligere enn nødvendig. Teorem bryter ned kompliserte temaer i mindre, forståelige deler, slik at du kan bygge kunnskap steg for steg.</p>
        <ol>
          <li><Eye size={22} aria-hidden="true" /><div><strong>Se det</strong><span>Figurer og visuelle forklaringer.</span></div></li>
          <li><Layers size={22} aria-hidden="true" /><div><strong>Forstå det</strong><span>Konkrete eksempler steg for steg.</span></div></li>
          <li><PencilLine size={22} aria-hidden="true" /><div><strong>Bruk det</strong><span>Eksamensoppgaver og repetisjon.</span></div></li>
        </ol>
      </section>

      <section className="product-section product-try">
        <div><h2>Prøv Teorem</h2><p>Hvordan finner du den korteste veien gjennom et nettverk? Følg hvordan Dijkstras algoritme oppdaterer avstandene, ett steg om gangen.</p></div>
        <RoutePreview />
      </section>

      <section className="product-final">
        <div><h2>Klar for å forstå pensum?</h2><p>Finn faget ditt og kom i gang.</p></div>
        <Link className="logged-out-primary-button" to="/fag">Utforsk fag</Link>
      </section>
    </main>
  );
}
