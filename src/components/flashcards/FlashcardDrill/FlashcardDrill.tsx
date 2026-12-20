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
import {
  FlashcardFigure,
  PracticeActions,
  PracticeRatingRow,
  PracticeScreen,
  PracticeTopBar,
  type PracticeAction,
} from "../FlashcardPractice/FlashcardPractice";
import { usesCentredLayout } from "../FlashcardPractice/cardLayout";
import { renderChoice } from "../FlashcardPractice/cardRendering";

type UnitProps = {
  unit: DrillUnit<DatabaseFlashcard>;
  mode: DrillMode;
  progress: Map<string, FlashcardProgress>;
  isSaving: boolean;
  isLast: boolean;
  isFirst: boolean;
  onPrevious: () => void;
  /** An automatically checked answer. It never changes the mastery level. */
  onGraded: (cardId: string, correct: boolean) => void;
  /** The learner's own mastery rating. */
  onRate: (cardId: string, level: FlashcardLevel) => void;
  onNext: () => void;
};

/**
 * One algorithm with all its running times, or one theory question. Remounted for every unit.
 * The card keeps a fixed size and scrolls inside itself. The rating row and the action row sit below it,
 * so they stay in the same place while the learner answers, rates and moves on.
 */
const DrillUnitCard = ({ unit, mode, progress, isSaving, isLast, isFirst, onGraded, onRate, onPrevious, onNext }: UnitProps) => {
  const items = unit.kind === "runtime" ? unit.items : [{ label: "", card: unit.card }];
  const [choices] = useState(() => items.map(({ card }) => (mode === "flip" ? [] : choicesFor(card))));
  // Theory keeps answer choices when typing is chosen. Cards without choices are flipped.
  const kinds = items.map((_, index) =>
    mode === "typed" && unit.kind === "runtime" ? "typed" : choices[index].length > 0 ? "choice" : "flip",
  );

  // A single theory card in flip mode is an ordinary flip card: the question on the front, the answer on the back.
  const isSingleFlip = unit.kind === "theory" && kinds[0] === "flip";
  const [showBack, setShowBack] = useState(false);

  const [typed, setTyped] = useState<string[]>(() => items.map(() => ""));
  const [grades, setGrades] = useState<GradeResult[] | null>(null);
  const [picked, setPicked] = useState<Record<number, string>>({});
  const [revealed, setRevealed] = useState(false);
  // Items whose mastery rating has been given during this unit.
  const [ratedIndexes, setRatedIndexes] = useState<number[]>([]);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const answered = (index: number) =>
    kinds[index] === "typed" ? grades !== null : kinds[index] === "choice" ? index in picked : revealed;
  const answeredIndexes = items.flatMap((_, index) => (answered(index) ? [index] : []));

  // The rating row rates the first answered item that has no rating yet. When all are rated, it changes the last one.
  const ratingIndex =
    answeredIndexes.find((index) => !ratedIndexes.includes(index)) ?? answeredIndexes[answeredIndexes.length - 1];
  const ratingCard = ratingIndex === undefined ? undefined : items[ratingIndex].card;

  const rateItem = (level: FlashcardLevel) => {
    if (ratingIndex === undefined || !ratingCard) return;
    setRatedIndexes((current) => (current.includes(ratingIndex) ? current : [...current, ratingIndex]));
    onRate(ratingCard.id, level);
  };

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

  // The middle action only appears when this unit needs it: a check for typed answers, a reveal for flipped cards.
  // Choice units have none, since choosing an option is the answer.
  const hasTyped = kinds.includes("typed");
  const hasFlip = kinds.includes("flip");
  const middle: PracticeAction | undefined =
    hasTyped && grades === null
      ? { label: "Sjekk svar", onClick: check }
      : hasFlip && !revealed && !isSingleFlip
        ? { label: "Vis fasit", onClick: () => setRevealed(true) }
        : undefined;

  // Turning the card counts as having answered it, so it can be rated. Turning back does not take that away.
  const flipSingle = () => {
    setShowBack((current) => !current);
    setRevealed(true);
  };

  // A single item gives its mastery colour to the whole card. Several items each take the colour of their own rating.
  const levelOf = (cardId: string) => progress.get(cardId)?.level;
  const cardLevel = items.length === 1 ? levelOf(items[0].card.id) : undefined;

  // A card with one item and short text is centred: the question in the middle, the result below it.
  const centred = items.length === 1 && usesCentredLayout(items[0].card);

  // The question part of an item: its label, the question, any figure and the answer field or choices.
  const renderQuestion = (index: number) => {
    const { label, card } = items[index];

    return (
      <>
        {label && <p className="drill-item-label">{label}</p>}
        <div className="drill-question"><RichText mode="block">{card.question}</RichText></div>
        <FlashcardPlot figureKey={card.figureKey} />
        {card.questionImagePath && <FlashcardFigure path={card.questionImagePath} />}

        {kinds[index] === "typed" && (
          <input
            ref={(element) => { inputs.current[index] = element; }}
            className={`drill-input${grades?.[index] ? (grades[index].correct ? " drill-input-correct" : " drill-input-wrong") : ""}`}
            type="text"
            value={typed[index]}
            readOnly={grades !== null}
            autoFocus={index === 0}
            autoCapitalize="none"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            placeholder="Skriv svaret, f.eks. Theta(n lg n)"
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
                className={`flashcard-choice ${!answered(index) ? "" : option === card.answer ? "flashcard-choice-correct" : option === picked[index] ? "flashcard-choice-wrong" : ""}`}
                disabled={answered(index)}
                onClick={() => pick(index, option)}
              >
                {renderChoice(option)}
              </button>
            ))}
          </div>
        )}
      </>
    );
  };

  // The result part of an item: right or wrong, the solution and the explanation. Empty until the item is answered.
  const renderResult = (index: number) => {
    if (!answered(index)) return null;

    const { card } = items[index];
    const grade = grades?.[index];
    const correct = kinds[index] === "typed" ? grade?.correct : picked[index] === card.answer;

    return (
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
    );
  };

  // The whole card turns on a click, a tap or Enter/Space. The front shows only the question, the back only the answer and its explanation.
  const renderFlipCard = () => {
    const { card } = items[0];
    const figure = showBack ? card.answerImagePath : card.questionImagePath;

    return (
      <section
        className={[
          "flashcard-practice-card",
          "drill-card",
          "flashcard-practice-card--flip",
          cardLevel ? `flashcard-card-${cardLevel}` : "",
        ].filter(Boolean).join(" ")}
        role="button"
        tabIndex={0}
        aria-pressed={showBack}
        aria-label="Teorispørsmål"
        onClick={flipSingle}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            flipSingle();
          }
        }}
      >
        <div className="flashcard-card-main">
          <div className="flashcard-face" key={showBack ? "back" : "front"}>
            {showBack ? (
              <div className="drill-answer-main"><RichText mode="block">{card.answer}</RichText></div>
            ) : (
              <div className="drill-question"><RichText mode="block">{card.question}</RichText></div>
            )}
            <FlashcardPlot figureKey={card.figureKey} />
            {figure && <FlashcardFigure key={figure} path={figure} />}
            {showBack && card.explanation && (
              <div className="flashcard-explanation"><FlashcardExplanation text={card.explanation} /></div>
            )}
          </div>
        </div>
      </section>
    );
  };

  const title = unit.kind === "runtime" ? <p className="drill-unit-title">{unit.title}</p> : null;

  return (
    <>
      <div className="flashcard-practice-stage">
        {isSingleFlip ? renderFlipCard() : (
        <section
          className={[
            "flashcard-practice-card",
            "drill-card",
            centred ? "flashcard-practice-card--centred" : "",
            cardLevel ? `flashcard-card-${cardLevel}` : "",
            unit.kind === "runtime" ? "drill-card--grouped" : "",
          ].filter(Boolean).join(" ")}
          aria-label={unit.kind === "runtime" ? unit.title : "Teorispørsmål"}
        >
          {centred ? (
            <>
              <div className="flashcard-card-main">
                {title}
                <div className="drill-item">{renderQuestion(0)}</div>
              </div>
              <div className="flashcard-card-extras">{renderResult(0)}</div>
            </>
          ) : (
            <>
              {title}
              {items.map(({ card }, index) => {
                const itemLevel = items.length > 1 ? levelOf(card.id) : undefined;

                return (
                  <div className={`drill-item${itemLevel ? ` drill-item--${itemLevel}` : ""}`} key={card.id}>
                    {renderQuestion(index)}
                    {renderResult(index)}
                  </div>
                );
              })}
            </>
          )}
        </section>
        )}
      </div>

      <div className="flashcard-practice-controls">
        <PracticeRatingRow
          current={ratingCard ? progress.get(ratingCard.id)?.level : undefined}
          disabled={isSaving || !ratingCard}
          onRate={rateItem}
          label={ratingCard ? `Hvor godt kan du ${items[ratingIndex ?? 0].label || "dette"}?` : undefined}
        />

        <PracticeActions
          previous={{ label: "← Forrige", onClick: onPrevious, disabled: isFirst }}
          middle={middle}
          next={{ label: isLast ? "Se resultat" : "Neste →", onClick: onNext }}
        />
      </div>
    </>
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
  // The furthest unit reached. Units up to it stay mounted but hidden, so going back keeps their answers and ratings on screen.
  const [reached, setReached] = useState(0);
  const [graded, setGraded] = useState<Map<string, boolean>>(() => new Map());
  const [rated, setRated] = useState<Set<string>>(() => new Set());
  const { rate, isSaving, errorMessage } = useFlashcardRating(progress, onProgressChange);

  const unit = queue[index];
  // Flipped cards are not checked, so there is no score to show for them.
  const hasScore = mode !== "flip";
  const correct = [...graded.values()].filter(Boolean).length;
  const wrong = graded.size - correct;
  const toRepeat = unitsToRepeat(queue, graded, rated, (cardId) => progress.get(cardId)?.level);
  const position = Math.min(index + 1, queue.length);

  const recordGrade = (cardId: string, isCorrect: boolean) => {
    setGraded((current) => new Map(current).set(cardId, isCorrect));
  };

  const rateCard = (cardId: string, level: FlashcardLevel) => {
    setRated((current) => new Set(current).add(cardId));
    void rate(cardId, level);
  };

  // Moving never rates or grades anything. Only the rating buttons and the answer checks do that.
  const next = () => {
    setIndex((current) => current + 1);
    setReached((current) => Math.max(current, index + 1));
    window.scrollTo({ top: 0 });
  };

  const previous = () => setIndex((current) => Math.max(0, current - 1));

  const repeatWrong = () => {
    setQueue(toRepeat);
    setGraded(new Map());
    setRated(new Set());
    setIndex(0);
    setReached(0);
    setRound((current) => current + 1);
  };

  const counter = (
    <>
      {position} av {queue.length}
      {hasScore && (
        <>
          {" · "}<span className="drill-score-correct">✓ {correct}</span>{" "}
          <span className="drill-score-wrong">✗ {wrong}</span>
        </>
      )}
    </>
  );

  return (
    <PracticeScreen>
      <PracticeTopBar
        title={title}
        onExit={onExit}
        counter={counter}
        fraction={queue.length ? position / queue.length : 1}
        errorMessage={errorMessage}
      />

      {queue.slice(0, reached + 1).map((item, position) => (
        <div key={`${round}-${item.key}`} className="flashcard-practice-slot" hidden={position !== index}>
          <DrillUnitCard
            unit={item}
            mode={mode}
            progress={progress}
            isSaving={isSaving}
            isLast={position === queue.length - 1}
            isFirst={position === 0}
            onGraded={recordGrade}
            onRate={rateCard}
            onPrevious={previous}
            onNext={next}
          />
        </div>
      ))}

      {!unit && (
        <div className="flashcard-practice-stage">
          <section className="flashcard-practice-card drill-card drill-summary">
            <p className="flashcard-label">Oppsummering</p>
            <h2>Ferdig!</h2>
            {hasScore && <p className="drill-summary-score">{correct} riktige og {wrong} feil.</p>}
            <div className="drill-summary-actions">
              {toRepeat.length > 0 && (
                <button type="button" className="flashcard-primary-button" onClick={repeatWrong}>
                  {hasScore ? "Øv på feilene" : "Øv på de usikre"} ({toRepeat.length})
                </button>
              )}
              <button type="button" className="flashcard-secondary-button" onClick={onExit}>Til oversikten</button>
            </div>
          </section>
        </div>
      )}
    </PracticeScreen>
  );
};
