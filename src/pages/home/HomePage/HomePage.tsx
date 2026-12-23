import "./HomePage.css";
import { lazy, Suspense, useEffect, useState, type ComponentType } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, Layers, NotebookPen, Presentation } from "lucide-react";
import { SubjectCard } from "../../../components/subjects/SubjectCard/SubjectCard";
import { buttonClass } from "../../../components/ui/Button/buttonClass";
import { homeDescription } from "../../../seo/pages";
import { getSubjectPublications } from "../../../services/subjects/subjectPublications";
import { subjects } from "../../../subjects/registry";
import noteOne from "../../../assets/notat.png";
import noteTwo from "../../../assets/notat-2.png";

const SUBJECT_COUNT = 4;
// Shown first when they are published. Other published subjects fill the remaining places.
const FEATURED = ["tdt4120", "tma4412", "tdt4160", "tma4240"];
const candidates = [...subjects].sort((first, second) =>
  Number(FEATURED.includes(second.id)) - Number(FEATURED.includes(first.id))
  || FEATURED.indexOf(first.id) - FEATURED.indexOf(second.id));

const FEATURES = [
  [Presentation, "Undervisning", "Figurer og eksempler du kan følge steg for steg."],
  [Layers, "Flashcards", "Repeter begreper, formler og metoder."],
  [NotebookPen, "Notater", "Det viktigste i pensum, samlet og oversiktlig."],
  [GraduationCap, "Eksamensforberedelser", "Tidligere eksamener og oppgaver med løsningsforslag."],
] as const;

// The simulation uses the lecture code and its styles, so it loads on its own. If it fails, the rest of the page stays.
const HomeSimulation = lazy<ComponentType>(() => import("./HomeSimulation").catch(() => ({ default: () => null })));

function FeaturedSubjects() {
  const [published, setPublished] = useState<typeof candidates>();

  useEffect(() => {
    const request = new AbortController();
    void getSubjectPublications(candidates.map(subject => subject.id), request.signal).then(result => {
      if (!request.signal.aborted) setPublished(candidates.filter(subject => result?.get(subject.id) === true));
    }).catch(() => { if (!request.signal.aborted) setPublished([]); });
    return () => request.abort();
  }, []);

  return <section className="home-section" aria-labelledby="home-subjects-title">
    <header className="home-section-header">
      <h2 id="home-subjects-title">Utforsk fagene</h2>
      <Link className="home-link" to="/fag">Se alle fag <ArrowRight size={18} aria-hidden="true" /></Link>
    </header>
    {published?.length !== 0 && <div className="home-subjects" aria-busy={!published}>
      {published?.slice(0, SUBJECT_COUNT).map(subject => <SubjectCard key={subject.id} id={subject.id} code={subject.code}
        name={subject.name} color={subject.color} icon={subject.icon} />)}
    </div>}
  </section>;
}

export function HomePage() {
  return (
    <main className="site-container home">
      <section className="home-hero">
        <div>
          <h1>Komplisert pensum.<br /><em>Enkelt forklart.</em></h1>
          <p>{homeDescription}</p>
          <Link className={buttonClass()} to="/fag">Utforsk fag</Link>
        </div>
        <figure className="home-notes">
          <img src={noteOne} width={2380} height={3368} alt="Originalt håndskrevet fagnotat med utregninger og figurer" />
          <img src={noteTwo} width={794} height={1123} alt="En annen side med håndskrevne fagnotater" />
        </figure>
      </section>

      <FeaturedSubjects />

      <section className="home-section home-method">
        <div>
          <h2>Forståelse fremfor pugging</h2>
          <p>Teorem deler vanskelige temaer i små steg, slik at du skjønner hvorfor noe stemmer.</p>
        </div>
        <ul>
          {FEATURES.map(([Icon, title, text]) => <li key={title}>
            <Icon size={22} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{text}</p>
          </li>)}
        </ul>
      </section>

      <Suspense fallback={<div className="home-section home-simulation-loading" aria-hidden="true" />}>
        <HomeSimulation />
      </Suspense>

      <section className="home-section home-final">
        <h2>Klar for å forstå pensum?</h2>
        <Link className={buttonClass()} to="/fag">Utforsk fag</Link>
      </section>
    </main>
  );
}
