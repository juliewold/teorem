import "../FlashcardPractice/FlashcardPractice.css";
import "./FlashcardDrill.css";

import { useMemo, useState, type KeyboardEvent } from "react";

import { useFlashcardRating, type FlashcardRatingStore } from "../../../hooks/useFlashcardRating";
import {
  choicesFor,
  drillStepsOf,
  gradeCardAnswer,
  unitsToRepeat,
  type DrillMode,
  type DrillStep,
  type DrillUnit,
} from "../../../services/study/flashcardDrill";
import type { FlashcardLevel, FlashcardProgress } from "../../../services/study/flashcardProgressService";
import type { DatabaseFlashcard } from "../../../services/study/flashcardsService";
import { type GradeResult } from "../../../services/study/runtimeAnswerGrading";
import { RichText } from "../../common/RichText/RichText";
import { FlashcardExplanation } from "../FlashcardExplanation/FlashcardExplanation";
import { FlashcardPlot } from "../FlashcardPlot/FlashcardPlot";
import {
  FlashcardFigure,
  LONG_TEXT_LENGTH,
  PracticeActions,
  PracticeRatingRow,
  PracticeScreen,
  PracticeTopBar,
  type PracticeAction,
} from "../FlashcardPractice/FlashcardPractice";
import { renderChoice } from "../FlashcardPractice/cardRendering";
import { FlashcardSummary } from "../FlashcardSummary/FlashcardSummary";
import { tallyAnswers, tallyRatings } from "../FlashcardSummary/sessionTally";

type AnswerKind = "typed" | "choice" | "flip";

/**
 * How a step is answered. Grouped running times are typed in "Skriv selv". Theory keeps answer choices when typing
 * is chosen. A card without choices is turned, like an ordinary flip card.
 */
const answerKindOf = (step: DrillStep<DatabaseFlashcard>, mode: DrillMode): AnswerKind => {
  if (mode === "flip") return "flip";
  if (mode === "typed" && step.unit.kind === "runtime") return "typed";
  return choicesFor(step.item.card).length > 0 ? "choice" : "flip";
};

type StepProps = {
  step: DrillStep<DatabaseFlashcard>;
  kind: AnswerKind;
  progress: Map<string, FlashcardProgress>;
  isSaving: boolean;
  isFirst: boolean;
  isLast: boolean;
  onPrevious: () => void;
  onNext: () => void;
  /** An automatically checked answer. It never changes the mastery level. */
  onGraded: (cardId: string, correct: boolean) => void;
  /** The learner's own mastery rating for this card. */
  onRate: (cardId: string, level: FlashcardLevel) => void;
};

/**
 * One card on screen: a theory question, or one running time of an algorithm. Remounted for every round,
 * and kept mounted after it has been shown, so going back keeps the answer and the rating.
 * The card has the same layout for every answer mode. The rating row and the action row sit below it,
 * so they stay in the same place while the learner answers, rates and moves on.
 */
const DrillStepCard = ({ step, kind, progress, isSaving, isFirst, isLast, onGraded, onRate, onPrevious, onNext }: StepProps) => {
  const { unit, item: { label, card }, position, size } = step;
  const grouped = unit.kind === "runtime";
  const [choices] = useState(() => (kind === "choice" ? choicesFor(card) : []));

  const [typed, setTyped] = useState("");
  const [grade, setGrade] = useState<GradeResult | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  // A flip card has been turned at least once. Turning back does not take that away.
  const [turned, setTurned] = useState(false);
  const [showBack, setShowBack] = useState(false);

  const answered = kind === "typed" ? grade !== null : kind === "choice" ? picked !== null : turned;
  const correct = kind === "typed" ? grade?.correct === true : picked !== null && picked === card.answer;

  // The mastery colour of this card is the colour of its own rating.
  const level = progress.get(card.id)?.level;

  // Checking a typed answer, choosing an option or turning a card is the answer. Only then can it be rated.
  const check = () => {
    const result = gradeCardAnswer(typed, card);
    setGrade(result);
    onGraded(card.id, result.correct);
  };

  // Enter checks the typed answer, once.
  const handleEnter = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter" || event.nativeEvent.isComposing || grade !== null) return;
    event.preventDefault();
    check();
  };

  const pick = (option: string) => {
    setPicked(option);
    onGraded(card.id, option === card.answer);
  };

  const flip = () => {
    setShowBack((current) => !current);
    setTurned(true);
  };

  // Only a typed answer has a middle action. Choices and flips are done by the card itself.
  const middle: PracticeAction | undefined = kind === "typed" && grade === null
    ? { label: "Sjekk svar", onClick: check }
    : undefined;

  // Long question or answer text gets the smaller size, so the card keeps its content in view.
  const longText = card.question.length > LONG_TEXT_LENGTH || card.answer.length > LONG_TEXT_LENGTH;
  const figure = showBack ? card.answerImagePath : card.questionImagePath;

  const classes = [
    "flashcard-practice-card",
    "drill-card",
    kind === "flip" ? "flashcard-practice-card--flip" : "",
    grouped ? "drill-card--grouped" : "",
    longText ? "flashcard-practice-card--long" : "",
    level ? `flashcard-card-${level}` : "",
  ].filter(Boolean).join(" ");

  // The header of a grouped task: the algorithm and the running time's label on the left, the place on the right.
  const header = grouped ? (
    <div className="drill-step-header">
      <span className="drill-unit-title">
        {unit.title}
        {label && <span className="drill-step-label"> · {label}</span>}
      </span>
      <span className="drill-step-count">{position} av {size}</span>
    </div>
  ) : null;

  // The question and its figure, the same for choice and typed cards.
  const questionPart = (
    <>
      <div className="drill-question"><RichText mode="block">{card.question}</RichText></div>
      <FlashcardPlot figureKey={card.figureKey} />
      {card.questionImagePath && <FlashcardFigure path={card.questionImagePath} />}
    </>
  );

  // The solution once answered. Empty until then.
  const result = kind !== "flip" && answered ? (
    <div className={`drill-result${correct ? " drill-result-correct" : " drill-result-wrong"}`} role="status">
      <strong>{correct ? "✓ Riktig" : `✗ ${grade?.message ?? "Feil"}`}</strong>
      <div className="drill-answer"><span>Fasit:</span> <RichText mode="block">{card.answer}</RichText></div>
      {card.answerImagePath && <FlashcardFigure path={card.answerImagePath} />}
      {card.explanation && <FlashcardExplanation text={card.explanation} />}
    </div>
  ) : null;

  // The options of a choice card.
  const options = kind === "choice" ? (
    <div className="flashcard-choices" role="group" aria-label="Svaralternativer">
      {choices.map((option) => (
        <button
          key={option}
          type="button"
          className={`flashcard-choice ${!answered ? "" : option === card.answer ? "flashcard-choice-correct" : option === picked ? "flashcard-choice-wrong" : ""}`}
          disabled={answered}
          onClick={() => pick(option)}
        >
          {renderChoice(option)}
        </button>
      ))}
    </div>
  ) : null;

  // Typed cards: the question, the answer field and the solution once answered.
  const typedInput = kind === "typed" ? (
    <input
      className={`drill-input${grade ? (grade.correct ? " drill-input-correct" : " drill-input-wrong") : ""}`}
      type="text"
      value={typed}
      readOnly={grade !== null}
      autoFocus
      autoCapitalize="none"
      autoCorrect="off"
      autoComplete="off"
      spellCheck={false}
      placeholder="Skriv svaret, f.eks. Theta(n lg n)"
      aria-label={`${label || "Svar"}: ${card.question}`}
      onChange={(event) => setTyped(event.target.value)}
      onKeyDown={handleEnter}
    />
  ) : null;

  // Flip cards: the whole card turns on a click, a tap or Enter/Space. The front shows only the question,
  // the back only the answer and its explanation.
  const flipCard = (
    <section
      className={classes}
      role="button"
      tabIndex={0}
      aria-pressed={showBack}
      aria-label={grouped ? `${unit.title}: ${label}` : "Teorispørsmål"}
      onClick={flip}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          flip();
        }
      }}
    >
      {header}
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

  return (
    <>
      <div className="flashcard-practice-stage">
        {kind === "flip" && flipCard}

        {kind === "choice" && (
          <section className={`${classes} flashcard-practice-card--choice`} aria-label={grouped ? unit.title : "Teorispørsmål"}>
            {header}
            <div className="flashcard-card-main">
              {questionPart}
              {options}
            </div>
            <div className="flashcard-card-extras">{result}</div>
          </section>
        )}

        {kind === "typed" && (
          <section className={classes} aria-label={grouped ? unit.title : "Teorispørsmål"}>
            {header}
            <div className="drill-item">
              {questionPart}
              {typedInput}
              {result}
            </div>
          </section>
        )}
      </div>

      <div className="flashcard-practice-controls">
        <PracticeRatingRow
          current={level}
          disabled={isSaving || !answered}
          onRate={(rating) => onRate(card.id, rating)}
          label={`Hvor godt kan du ${label || "dette"}?`}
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
  /** Where ratings are saved. Only tests pass their own store. */
  ratingStore?: FlashcardRatingStore;
};

export const FlashcardDrill = ({ title, units, mode, progress, onProgressChange, onExit, ratingStore }: FlashcardDrillProps) => {
  const [queue, setQueue] = useState(units);
  const [round, setRound] = useState(0);
  const [index, setIndex] = useState(0);
  // The furthest step reached. Steps up to it stay mounted but hidden, so going back keeps their answers and ratings.
  const [reached, setReached] = useState(0);
  const [graded, setGraded] = useState<Map<string, boolean>>(() => new Map());
  const [rated, setRated] = useState<Set<string>>(() => new Set());
  const { rate, isSaving, errorMessage } = useFlashcardRating(progress, onProgressChange, ratingStore);

  // Grouped running times are shown one at a time. The count in the top bar is still the number of units.
  const steps = useMemo(() => drillStepsOf(queue), [queue]);
  const kinds = useMemo(() => new Map(steps.map((item) => [item.key, answerKindOf(item, mode)])), [steps, mode]);
  const step = steps[index];
  const unitPosition = step ? step.unitIndex + 1 : queue.length;
  // Flipped cards are not checked, so there is no score to show for them.
  const hasScore = mode !== "flip";
  const correct = [...graded.values()].filter(Boolean).length;
  const wrong = graded.size - correct;
  const toRepeat = unitsToRepeat(queue, graded, rated, (cardId) => progress.get(cardId)?.level);

  // The summary counts this session's tasks only. Checked cards are answers, the rest are flipped and rated.
  const answerIds = steps.filter((item) => kinds.get(item.key) !== "flip").map((item) => item.item.card.id);
  const ratingIds = steps.filter((item) => kinds.get(item.key) === "flip").map((item) => item.item.card.id);
  const answerTally = answerIds.length > 0 ? tallyAnswers(answerIds, graded) : undefined;
  const ratingTally = ratingIds.length > 0 ? tallyRatings(ratingIds, rated, (cardId) => progress.get(cardId)?.level) : undefined;
  const repeatLabel = answerTally && ratingTally
    ? "Øv på de som trenger repetisjon"
    : answerTally ? "Øv på feilene" : "Øv på de usikre";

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
      {unitPosition} av {queue.length}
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
        onExit={step ? onExit : undefined}
        counter={counter}
        fraction={queue.length ? unitPosition / queue.length : 1}
        errorMessage={errorMessage}
      />

      {steps.slice(0, reached + 1).map((item, position) => (
        <div key={`${round}-${item.key}`} className="flashcard-practice-slot" hidden={position !== index}>
          <DrillStepCard
            step={item}
            kind={kinds.get(item.key) ?? "flip"}
            progress={progress}
            isSaving={isSaving}
            isFirst={position === 0}
            isLast={position === steps.length - 1}
            onGraded={recordGrade}
            onRate={rateCard}
            onPrevious={previous}
            onNext={next}
          />
        </div>
      ))}

      {!step && (
        <div className="flashcard-practice-stage">
          <FlashcardSummary
            total={steps.length}
            answers={answerTally}
            ratings={ratingTally}
            repeat={toRepeat.length > 0 ? { label: repeatLabel, count: drillStepsOf(toRepeat).length, onClick: repeatWrong } : undefined}
            onExit={onExit}
          />
        </div>
      )}
    </PracticeScreen>
  );
};
