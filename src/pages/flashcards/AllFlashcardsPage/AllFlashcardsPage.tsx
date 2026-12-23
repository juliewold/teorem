import { Search } from "lucide-react";
import "../../../styles/searchField.css";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import "./AllFlashcardsPage.css";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { buttonClass } from "../../../components/ui/Button/buttonClass";
import { subjects } from "../../../subjects/registry";
import { countFlashcards } from "../../../services/study/flashcardsService";

type FlashcardSubject = {
  id: string;
  code: string;
  name: string;
  count: number;
};

export const AllFlashcardsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [counts, setCounts] = useState<ReadonlyMap<string, number>>(new Map());
  const [isLoadingFlashcards, setIsLoadingFlashcards] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isCurrent = true;
    Promise.all(subjects.map(async subject => [subject.id, await countFlashcards(subject.id)] as const))
      .then(loaded => { if (isCurrent) setCounts(new Map(loaded)); })
      .catch((error: unknown) => {
        console.error("Kunne ikke hente flashcards:", error);
        if (isCurrent) setErrorMessage("Kunne ikke hente flashcards.");
      })
      .finally(() => { if (isCurrent) setIsLoadingFlashcards(false); });
    return () => { isCurrent = false; };
  }, []);

  const flashcardSubjects = useMemo<FlashcardSubject[]>(() => {
    const normalizedSearchTerm = searchTerm
      .trim()
      .toLowerCase();

    return subjects
      .map((subject) => ({
        id: subject.id,
        code: subject.code,
        name: subject.name,
        count: counts.get(subject.id) ?? 0,
      }))
      .filter((subject) => subject.count > 0)
      .filter((subject) =>
        `${subject.code} ${subject.name}`
          .toLowerCase()
          .includes(normalizedSearchTerm),
      );
  }, [counts, searchTerm]);

  return (
    <main className="page-container">
      <p className="page-label">Flashcards</p>

      <h1>Flashcards</h1>

      <p>Velg et fag for å starte repetisjon.</p>

      <div className="site-search-field flashcards-subject-search">
        <Search size={18} aria-hidden="true" />
        <input type="search" aria-label="Søk etter fag" placeholder="Søk etter fag..."
          value={searchTerm} onChange={event => setSearchTerm(event.target.value)} />
      </div>

      {isLoadingFlashcards && <LoadingPlaceholder label="Laster flashcards..." />}

      {errorMessage && <p>{errorMessage}</p>}

      {!isLoadingFlashcards &&
        !errorMessage &&
        flashcardSubjects.length === 0 && (
          <p>Fant ingen fag med flashcards.</p>
        )}

      {!isLoadingFlashcards && !errorMessage && (
        <div className="all-flashcards-grid">
          {flashcardSubjects.map((subject) => (
            <div
              key={subject.id}
              className="ui-card flashcard-deck-card"
            >
              <p className="subject-code">
                {subject.code}
              </p>

              <h3>{subject.name}</h3>

              <p>{subject.count} flashcards</p>

              <Link
                to={`/fag/${subject.id}/flashcards`}
                className={buttonClass("quiet", "medium", "deck-button")}
              >
                Start
              </Link>
            </div>
          ))}
        </div>
      )}
    </main>
  );
};
