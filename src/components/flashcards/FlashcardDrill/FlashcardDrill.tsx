import "../FlashcardPractice/FlashcardPractice.css";
import "./FlashcardDrill.css";

import { useRef, useState, type KeyboardEvent } from "react";

import { useFlashcardRating } from "../../../hooks/useFlashcardRating";
import { choicesFor, gradeCardAnswer, unitsToRepeat, type DrillMode, type DrillUnit } from "../../../services/study/flashcardDrill";
import type { FlashcardLevel, FlashcardProgress } from "../../../services/study/flashcardProgressService";
import type { DatabaseFlashcard } from "../../../services/study/flashcardsService";
import { type GradeResult } from "../../../services/study/runtimeAnswerGrading";
import { RichText } from "../../common/RichText/RichText";
import { FlashcardExplanation } from "../FlashcardExplanation/FlashcardExplanation";
import { FlashcardPlot } from "../FlashcardPlot/FlashcardPlot";
import { FlashcardFigure } from "../FlashcardPractice/FlashcardPractice";
import { renderChoice } from "../FlashcardPractice/cardRendering";

const ratings: [FlashcardLevel, string][] = [["red", "Kan dårlig"], ["yellow", "Usikker"], ["green", "Kan godt"]];

type UnitProps = {
  unit: DrillUnit<DatabaseFlashcard>;
  mode: DrillMode;
  progress: Map<string, FlashcardProgress>;
  isSaving: boolean;
  isLast: boolean;
  /** An automatically checked answer. It never changes the mastery level. */
  onGraded: (cardId: string, correct: boolean) => void;
  /** The learner's own mastery rating. */
  onRate: (cardId: string, level: FlashcardLevel) => void;
  onNext: () => void;
};

/** One algorithm with all its running times, or one theory question. Remounted for every unit. */
const DrillUnitCard = ({ unit, mode, progress, isSaving, isLast, onGraded, onRate, onNext }: UnitProps) => {
  const items = unit.kind === "runtime" ? unit.items : [{ label: "", card: unit.card }];
  const [choices] = useState(() => items.map(({ card }) => (mode === "flip" ? [] : choicesFor(card))));
  // Theory keeps answer choices when typing is chosen. Cards without choices are flipped.
  const kinds = items.map((_, index) =>
    mode === "typed" && unit.kind === "runtime" ? "typed" : choices[index].length > 0 ? "choice" : "flip",
  );

  const [typed, setTyped] = useState<string[]>(() => items.map(() => ""));
  const [grades, setGrades] = useState<GradeResult[] | null>(null);
  const [picked, setPicked] = useState<Record<number, string>>({});
  const [revealed, setRevealed] = useState(false);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const answered = (index: number) =>
    kinds[index] === "typed" ? grades !== null : kinds[index] === "choice" ? index in picked : revealed;
  const done = items.every((_, index) => answered(index));

  const check = () => {
    const results = items.map(({ card }, index) => gradeCardAnswer(typed[index], card));
    setGrades(results);
    results.forEach((result, index) => onGraded(items[index].card.id, result.correct));
  };

  // Enter moves to the next empty field, and checks when every field is filled.
  const handleEnter = (event: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
    event.preventDefault();
    const order = [...typed.keys()].map((offset) => (index + 1 + offset) % typed.length);
    const empty = order.find((other) => !typed[other].trim());
    if (empty === undefined) check();
    else inputs.current[empty]?.focus();
  };

  const pick = (index: number, option: string) => {
    setPicked((current) => ({ ...current, [index]: option }));
    onGraded(items[index].card.id, option === items[index].card.answer);
  };

  return (
    <section className="drill-card" aria-label={unit.kind === "runtime" ? unit.title : "Teorispørsmål"}>
      <p className="flashcard-label">{unit.kind === "runtime" ? "Kjøretider" : "Teorispørsmål"}</p>
      {unit.kind === "runtime" && <h2>{unit.title}</h2>}

      {items.map(({ label, card }, index) => {
        const grade = grades?.[index];
        const correct = kinds[index] === "typed" ? grade?.correct : picked[index] === card.answer;
        const showResult = answered(index);

        return (
          <div className="drill-item" key={card.id}>
            {label && <h3>{label}</h3>}
            <div className="drill-question"><RichText mode="block">{card.question}</RichText></div>
            <FlashcardPlot figureKey={card.figureKey} />
            {card.questionImagePath && <FlashcardFigure path={card.questionImagePath} />}

            {kinds[index] === "typed" && (
              <input
                ref={(element) => { inputs.current[index] = element; }}
                className={`drill-input${grade ? (grade.correct ? " drill-input-correct" : " drill-input-wrong") : ""}`}
                type="text"
                value={typed[index]}
                readOnly={grades !== null}
                autoFocus={index === 0}
                autoCapitalize="none"
                autoCorrect="off"
                autoComplete="off"
                spellCheck={false}
                placeholder="f.eks. Theta(n lg n)"
                aria-label={`${label}: ${card.question}`}
                onChange={(event) => setTyped((current) => current.map((value, i) => (i === index ? event.target.value : value)))}
                onKeyDown={(event) => handleEnter(event, index)}
              />
            )}

            {kinds[index] === "choice" && (
              <div className="flashcard-choices" role="group" aria-label="Svaralternativer">
                {choices[index].map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`flashcard-choice ${!showResult ? "" : option === card.answer ? "flashcard-choice-correct" : option === picked[index] ? "flashcard-choice-wrong" : ""}`}
                    disabled={showResult}
                    onClick={() => pick(index, option)}
                  >
                    {renderChoice(option)}
                  </button>
                ))}
              </div>
            )}

            {showResult && (
              <div
                className={`drill-result${kinds[index] === "flip" ? "" : correct ? " drill-result-correct" : " drill-result-wrong"}`}
                role="status"
              >
                {kinds[index] !== "flip" && (
                  <strong>{correct ? "✓ Riktig" : `✗ ${grade?.message ?? "Feil"}`}</strong>
                )}
                <div className="drill-answer"><span>Fasit:</span> <RichText mode="block">{card.answer}</RichText></div>
                {card.answerImagePath && <FlashcardFigure path={card.answerImagePath} />}
                {card.explanation && <FlashcardExplanation text={card.explanation} />}
              </div>
            )}

            {showResult && (
              <div className="flashcard-rating" role="group" aria-label={label ? `Hvor godt kan du ${label}?` : "Hvor godt kan du dette?"}>
                {ratings.map(([level, text]) => (
                  <button
                    key={level}
                    type="button"
                    aria-pressed={progress.get(card.id)?.level === level}
                    className={`flashcard-rating-button flashcard-rating-${level} ${progress.get(card.id)?.level === level ? "flashcard-rating-current" : ""}`}
                    disabled={isSaving}
                    onClick={() => onRate(card.id, level)}
                  >
                    {text}
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}

      <div className="drill-actions">
        {done ? (
          <button key="next" type="button" className="flashcard-primary-button" autoFocus onClick={onNext}>
            {isLast ? "Se resultat" : "Neste →"}
          </button>
        ) : (
          <>
            {kinds.includes("typed") && (
              <button type="button" className="flashcard-primary-button" onClick={check}>Sjekk svar</button>
            )}
            {kinds.includes("flip") && (
              <button type="button" className="flashcard-primary-button" autoFocus onClick={() => setRevealed(true)}>Vis fasit</button>
            )}
            <button type="button" className="flashcard-secondary-button" onClick={onNext}>Hopp over</button>
          </>
        )}
      </div>
    </section>
  );
};

type FlashcardDrillProps = {
  title: string;
  units: DrillUnit<DatabaseFlashcard>[];
  mode: DrillMode;
  progress: Map<string, FlashcardProgress>;
  onProgressChange: (flashcardId: string, next: FlashcardProgress | null) => void;
  onExit: () => void;
};

export const FlashcardDrill = ({ title, units, mode, progress, onProgressChange, onExit }: FlashcardDrillProps) => {
  const [queue, setQueue] = useState(units);
  const [round, setRound] = useState(0);
  const [index, setIndex] = useState(0);
  const [graded, setGraded] = useState<Map<string, boolean>>(() => new Map());
  const [rated, setRated] = useState<Set<string>>(() => new Set());
  const { rate, isSaving, errorMessage } = useFlashcardRating(progress, onProgressChange);

  const unit = queue[index];
  // Flipped cards are not checked, so there is no score to show for them.
  const hasScore = mode !== "flip";
  const correct = [...graded.values()].filter(Boolean).length;
  const wrong = graded.size - correct;
  const toRepeat = unitsToRepeat(queue, graded, rated, (cardId) => progress.get(cardId)?.level);

  const recordGrade = (cardId: string, isCorrect: boolean) => {
    setGraded((current) => new Map(current).set(cardId, isCorrect));
  };

  const rateCard = (cardId: string, level: FlashcardLevel) => {
    setRated((current) => new Set(current).add(cardId));
    void rate(cardId, level);
  };

  const next = () => {
    setIndex((current) => current + 1);
    window.scrollTo({ top: 0 });
  };

  const repeatWrong = () => {
    setQueue(toRepeat);
    setGraded(new Map());
    setRated(new Set());
    setIndex(0);
    setRound((current) => current + 1);
  };

  return (
    <main className="page-container">
      <button type="button" className="flashcard-end-practice" onClick={onExit}>← Avslutt øving</button>

      <div className="flashcard-practice-header">
        <div>
          <p className="page-label">Flashcards</p>
          <h1>{title}</h1>
        </div>
        <span className="flashcard-practice-progress">
          {Math.min(index + 1, queue.length)} av {queue.length}
          {hasScore && (
            <>
              {" · "}<span className="drill-score-correct">✓ {correct}</span>{" "}
              <span className="drill-score-wrong">✗ {wrong}</span>
            </>
          )}
        </span>
      </div>

      <div className="flashcard-progress-track">
        <div className="flashcard-progress-bar" style={{ width: `${(Math.min(index + 1, queue.length) / queue.length) * 100}%` }} />
      </div>

      {errorMessage && <p className="flashcards-error">{errorMessage}</p>}

      {unit ? (
        <DrillUnitCard
          key={`${round}-${unit.key}`}
          unit={unit}
          mode={mode}
          progress={progress}
          isSaving={isSaving}
          isLast={index === queue.length - 1}
          onGraded={recordGrade}
          onRate={rateCard}
          onNext={next}
        />
      ) : (
        <section className="drill-card drill-summary">
          <h2>Ferdig!</h2>
          {hasScore && <p>{correct} riktige og {wrong} feil.</p>}
          <div className="drill-actions">
            {toRepeat.length > 0 && (
              <button type="button" className="flashcard-primary-button" autoFocus onClick={repeatWrong}>
                {hasScore ? "Øv på feilene" : "Øv på de usikre"} ({toRepeat.length})
              </button>
            )}
            <button type="button" className="flashcard-secondary-button" onClick={onExit}>Til oversikten</button>
          </div>
        </section>
      )}
    </main>
  );
};
