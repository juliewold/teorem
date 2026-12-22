import { Alert } from "../../ui/Alert/Alert";
import { Button } from "../../ui/Button/Button";
import "./FlashcardPractice.css";

import { createElement, lazy, Suspense, useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode, type RefObject, type SyntheticEvent } from "react";

import { useFlashcardRating, type FlashcardRatingStore } from "../../../hooks/useFlashcardRating";
import { usePrivateStorageUrl } from "../../../hooks/usePrivateStorageUrl";
import type { FlashcardLevel, FlashcardProgress } from "../../../services/study/flashcardProgressService";
import type { DatabaseFlashcard } from "../../../services/study/flashcardsService";
import { subjectConfig } from "../../../services/subjects/subjectConfig";
import { subjectModules } from "../../../subjects/modules";
import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";
import { FlashcardExplanation } from "../FlashcardExplanation/FlashcardExplanation";
import { LearningAidControls, type FlashcardLearningAids } from "../FlashcardLearningAids/FlashcardLearningAids";
import { FlashcardPlot } from "../FlashcardPlot/FlashcardPlot";
import { FlashcardSummary } from "../FlashcardSummary/FlashcardSummary";
import { tallyAnswers, tallyRatings } from "../FlashcardSummary/sessionTally";
import { renderCardText, renderChoice, shuffle } from "./cardRendering";

const levelOrder: FlashcardLevel[] = ["red", "yellow", "green"];

// What each rating means for the learner. Shown inside the buttons.
const levelButtonLabels: Record<FlashcardLevel, string> = {
  red: "Kan dårlig",
  yellow: "Usikker",
  green: "Kan godt",
};

// Longer question or answer text gets a smaller font, so more of it fits in the card without scrolling.
export const LONG_TEXT_LENGTH = 180;

// The practice screen never gets shorter than this, so the card keeps a usable size on very small windows.
const MIN_SCREEN_HEIGHT = 320;

// On wide screens the practice screen is capped, so the card does not leave a lot of empty space. Stable for the whole session.
const DESKTOP_MAX_SCREEN_HEIGHT = 620;
const DESKTOP_MIN_WIDTH = 701;

// Air between the control row and the bottom edge of the window.
const BOTTOM_GAP = 20;

/**
 * Height of the practice screen: from its top edge down to the bottom of the window, minus a small gap.
 * The rating and action rows sit at the bottom of that screen, so they stay in the same place for the whole session.
 */
function usePracticeScreenHeight(ref: RefObject<HTMLDivElement | null>) {
  const [height, setHeight] = useState<number | null>(null);

  useLayoutEffect(() => {
    const update = () => {
      const element = ref.current;
      if (!element) return;

      const top = element.getBoundingClientRect().top + window.scrollY;
      const fitsWindow = Math.floor(window.innerHeight - top - BOTTOM_GAP);
      const limit = window.innerWidth >= DESKTOP_MIN_WIDTH ? DESKTOP_MAX_SCREEN_HEIGHT : Infinity;
      setHeight(Math.max(MIN_SCREEN_HEIGHT, Math.min(limit, fitsWindow)));
    };

    // Start at the top of the page, so the measured top edge is the screen's real position.
    window.scrollTo(0, 0);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [ref]);

  return height;
}

/** Figure on one side of a card. Loaded through the private storage hook, so only signed-in users see it. */
export const FlashcardFigure = ({ path }: { path: string }) => {
  const image = usePrivateStorageUrl("note-images", path);

  if (image.url) {
    return <img className="flashcard-figure" src={image.url} alt="" />;
  }

  return null;
};

/** The practice screen: a fixed height, a page without scrolling, and a centred column of constant width. */
export const PracticeScreen = ({ children }: { children: ReactNode }) => {
  const screenRef = useRef<HTMLDivElement>(null);
  const screenHeight = usePracticeScreenHeight(screenRef);

  return (
    <main className="page-container flashcard-practice-page">
      <div className="flashcard-practice-screen" ref={screenRef} style={screenHeight ? { height: screenHeight } : undefined}>
        {children}
      </div>
    </main>
  );
};

type PracticeTopBarProps = {
  title: string;
  /** Left out once the session is finished, so there is nothing to exit from. */
  onExit?: () => void;
  /** The session position, for example "3 av 20". */
  counter: ReactNode;
  /** 0 to 1, the share of the session that has been reached. */
  fraction: number;
  errorMessage?: string;
};

/** One compact row with exit, the tema or subject, and the progress. The progress line sits right below it. */
export const PracticeTopBar = ({ title, onExit, counter, fraction, errorMessage }: PracticeTopBarProps) => (
  <div className="flashcard-practice-top">
    <div className="flashcard-practice-bar-row">
      {onExit ? (
        <button type="button" className="flashcard-end-practice" onClick={onExit}>
          ← Avslutt øving
        </button>
      ) : (
        // Keeps the title in place when there is no exit button.
        <span aria-hidden="true" />
      )}

      <h1 className="flashcard-practice-title">{title}</h1>

      <div className="flashcard-practice-counter">
        <span className="flashcard-practice-progress">{counter}</span>
      </div>
    </div>

    <div className="flashcard-progress-track">
      <div className="flashcard-progress-bar" style={{ width: `${fraction * 100}%` }} />
    </div>

    {errorMessage && <Alert>{errorMessage}</Alert>}
  </div>
);

/** The three ratings in one row of equal width. They are disabled, not removed, when they do not apply. */
export const PracticeRatingRow = ({ current, disabled, onRate, label = "Hvor godt kan du dette?" }: {
  current?: FlashcardLevel;
  disabled: boolean;
  onRate: (level: FlashcardLevel) => void;
  label?: string;
}) => (
  <div className="flashcard-rating flashcard-practice-rating" role="group" aria-label={label}>
    {levelOrder.map((level) => (
      <button
        key={level}
        type="button"
        aria-pressed={current === level}
        className={`flashcard-rating-button flashcard-rating-${level} ${current === level ? "flashcard-rating-current" : ""}`}
        disabled={disabled}
        onClick={() => onRate(level)}
      >
        {levelButtonLabels[level]}
      </button>
    ))}
  </div>
);

export type PracticeAction = { label: string; onClick: () => void };

/**
 * The action row. Back is bottom left and Next bottom right, so they mirror each other.
 * The answer action (Vis fasit, Sjekk svar) sits in the middle and only appears when it is needed.
 * Every column keeps its place on every card type.
 */
export const PracticeActions = ({ previous, middle, next }: {
  previous?: PracticeAction & { disabled?: boolean };
  middle?: PracticeAction;
  next: PracticeAction;
}) => (
  <div className="flashcard-practice-actions">
    {previous ? (
      <Button variant="secondary" className="flashcard-secondary-button flashcard-previous-action" onClick={previous.onClick} disabled={previous.disabled}>
        {previous.label}
      </Button>
    ) : (
      <span aria-hidden="true" />
    )}
    {middle ? (
      <Button variant="secondary" className="flashcard-secondary-button" onClick={middle.onClick}>
        {middle.label}
      </Button>
    ) : (
      <span aria-hidden="true" />
    )}
    <Button className="flashcard-primary-button" onClick={next.onClick}>
      {next.label}
    </Button>
  </div>
);

type PracticeNavigation = {
  /** Moves on. A card that is not answered is skipped without any rating. */
  onNext: () => void;
  nextLabel: string;
  /** Moves back. Answers and ratings already given stay as they are. */
  onPrevious?: () => void;
  previousDisabled?: boolean;
};

export type PracticeCardProps = {
  flashcard: DatabaseFlashcard;
  progress: FlashcardProgress | undefined;
  isSaving: boolean;
  onRate: (level: FlashcardLevel) => void;
  /** Called once, when a multiple-choice card is answered. The summary counts these answers. */
  onAnswer?: (correct: boolean) => void;
  learningAids?: FlashcardLearningAids;
  /** Only the practice screen passes this. The topic page shows the card and the ratings only. */
  navigation?: PracticeNavigation;
  /**
   * In the practice screen the feedback and explanations sit inside the fixed card, so they never move the controls.
   * Elsewhere they stay below the card, as before.
   */
  framed?: boolean;
};

/**
 * One card. Its state (side, chosen option) resets because the parent gives each card its own key.
 * Renders the card, and below it the rating row and (in the practice screen) the action row.
 */
export const PracticeCardBody = ({ flashcard, progress, isSaving, onRate, onAnswer, learningAids, navigation, framed = false }: PracticeCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [options] = useState(() =>
    flashcard.multipleChoice ? shuffle([flashcard.answer, ...flashcard.distractors]) : [],
  );

  const correctIndex = options.indexOf(flashcard.answer);

  const flip = () => setIsFlipped((current) => !current);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      flip();
    }
  };

  const chooseOption = (event: MouseEvent, index: number) => {
    // Choosing an answer must not also flip the card.
    event.stopPropagation();

    if (selectedIndex === null) {
      setSelectedIndex(index);
      onAnswer?.(index === correctIndex);
    }
  };

  // Buttons and explanations inside the card must not flip it when they are used.
  const stopCardEvent = (event: SyntheticEvent) => event.stopPropagation();

  const shownFigure = isFlipped ? flashcard.answerImagePath : flashcard.questionImagePath;
  const shownText = isFlipped ? flashcard.answer : flashcard.question;

  // Multiple-choice cards are answered, not flipped. Other cards flip between question and answer.
  const isMultipleChoice = flashcard.multipleChoice;
  // Ordinary flip cards: neither multiple choice nor a learning card.
  const isFlipCard = !isMultipleChoice && !learningAids;
  const hasChosen = selectedIndex !== null;
  const wasCorrect = hasChosen && selectedIndex === correctIndex;
  // Multiple-choice explanations are shown inside the feedback box instead.
  const showExplanation = !isMultipleChoice && isFlipped && Boolean(flashcard.explanation);

  // Long text is decided by the card, not by the side shown, so the question and the answer keep the same size.
  const isLongText = [flashcard.question, flashcard.answer].some((text) => text.length > LONG_TEXT_LENGTH);

  const cardClassName = [
    "flashcard-practice-card",
    learningAids ? "flashcard-practice-card--learning" : "",
    // Only ordinary flip cards centre their side. Every other card flows from the top, so the question stays near the top.
    framed && isFlipCard ? "flashcard-practice-card--flip" : "",
    framed && isMultipleChoice && !learningAids ? "flashcard-practice-card--choice" : "",
    progress ? `flashcard-card-${progress.level}` : "",
    isLongText ? "flashcard-practice-card--long" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const feedback = isMultipleChoice && hasChosen && (
    <div className={`flashcard-feedback ${wasCorrect ? "flashcard-feedback-correct" : "flashcard-feedback-wrong"}`}>
      <div className="flashcard-feedback-title">{wasCorrect ? "Riktig!" : "Ikke helt riktig"}</div>

      {learningAids?.explanation ?? (flashcard.explanation && (
        <div className="flashcard-feedback-explanation">
          <FlashcardExplanation text={flashcard.explanation} />
        </div>
      ))}
    </div>
  );

  const feedbackBlock = (
    <>
      {!learningAids && feedback}

      {/* On a flip card in the practice screen the explanation sits with the answer, in the centred group. */}
      {showExplanation && !(framed && isFlipCard) && (
        <div className="flashcard-explanation">
          <FlashcardExplanation text={flashcard.explanation ?? ""} />
        </div>
      )}

      {learningAids && (
        <LearningAidControls aids={learningAids} answered={hasChosen}>
          {feedback}
        </LearningAidControls>
      )}
    </>
  );

  const content = (
    <>
      {!framed && <p className="flashcard-label">{isFlipped ? "Svar" : "Spørsmål"}</p>}

      {renderCardText(shownText)}

      <FlashcardPlot figureKey={flashcard.figureKey} />

      {shownFigure && <FlashcardFigure key={shownFigure} path={shownFigure} />}

      {framed && isFlipCard && showExplanation && (
        <div className="flashcard-explanation">
          <FlashcardExplanation text={flashcard.explanation ?? ""} />
        </div>
      )}

      {isMultipleChoice && (
        <div className={`flashcard-choices${learningAids ? " flashcard-choices--learning" : ""}`} role="group" aria-label="Svaralternativer">
          {options.map((option, index) => {
            const stateClass =
              selectedIndex === null
                ? ""
                : index === correctIndex
                  ? "flashcard-choice-correct"
                  : index === selectedIndex
                    ? "flashcard-choice-wrong"
                    : "";

            return (
              <button
                key={option}
                type="button"
                className={`flashcard-choice ${stateClass}`}
                disabled={selectedIndex !== null}
                onClick={(event) => chooseOption(event, index)}
              >
                {renderChoice(option)}
              </button>
            );
          })}
        </div>
      )}

    </>
  );

  // Ordinary flip cards get a keyed face, so each side plays the short turn when it appears.
  // Multiple-choice cards and the topic page keep their markup.
  const face = framed && !isMultipleChoice ? (
    <div key={isFlipped ? "back" : "front"} className="flashcard-face">{content}</div>
  ) : content;

  // The explanations and choices of a multiple-choice card or a learning card are controls, so a click there must not flip.
  // Ordinary flip cards flip on any click, also on the explanation.
  const feedbackIsInteractive = !isFlipCard;

  // In the practice screen the question and the feedback are two parts of the card, so the feedback never moves the question.
  const card = (
    <div
      className={cardClassName}
      role={isMultipleChoice ? undefined : "button"}
      tabIndex={isMultipleChoice ? undefined : 0}
      aria-pressed={isMultipleChoice ? undefined : isFlipped}
      onClick={isMultipleChoice ? undefined : flip}
      onKeyDown={isMultipleChoice ? undefined : handleKeyDown}
    >
      {framed ? (
        <>
          <div className="flashcard-card-main">{face}</div>
          <div
            className="flashcard-card-extras"
            onClick={feedbackIsInteractive ? stopCardEvent : undefined}
            onKeyDown={feedbackIsInteractive ? stopCardEvent : undefined}
          >
            {feedbackBlock}
          </div>
        </>
      ) : (
        content
      )}
    </div>
  );

  return (
    <>
      <div className="flashcard-practice-stage">
        {card}
        {!framed && feedbackBlock}
      </div>

      <div className="flashcard-practice-controls">
        <PracticeRatingRow current={progress?.level} disabled={isSaving} onRate={onRate} />

        {navigation && (
          <PracticeActions
            previous={navigation.onPrevious ? { label: "← Forrige", onClick: navigation.onPrevious, disabled: navigation.previousDisabled } : undefined}
            next={{ label: navigation.nextLabel, onClick: navigation.onNext }}
          />
        )}
      </div>
    </>
  );
};

function isRuntimeCard(card: DatabaseFlashcard) {
  const aids = subjectConfig(card.subjectId).learningAids;
  return aids !== undefined && card.multipleChoice && card.slug.startsWith(aids.slugPrefix);
}

// The interactive card of each course that has one. Downloaded when the first such card is shown.
const learningCards = new Map(Object.entries(subjectModules).flatMap(([id, { flashcards }]) =>
  flashcards ? [[id, lazy(flashcards.learningCard)] as const] : []));

export function PracticeCard(props: PracticeCardProps) {
  const learningCard = isRuntimeCard(props.flashcard) ? learningCards.get(props.flashcard.subjectId) : undefined;
  if (!learningCard) {
    return <PracticeCardBody {...props} />;
  }
  return (
    <Suspense fallback={<LoadingPlaceholder label="Laster kort…" />}>
      {createElement(learningCard, props)}
    </Suspense>
  );
}

type FlashcardPracticeProps = {
  title: string;
  /** Already in practice order. */
  flashcards: DatabaseFlashcard[];
  progress: Map<string, FlashcardProgress>;
  onProgressChange: (flashcardId: string, next: FlashcardProgress | null) => void;
  onExit: () => void;
  /** Where ratings are saved. Only tests pass their own store. */
  ratingStore?: FlashcardRatingStore;
};

export const FlashcardPractice = ({
  title,
  flashcards,
  progress,
  onProgressChange,
  onExit,
  ratingStore,
}: FlashcardPracticeProps) => {
  // One past the last card when the session is finished. Then the summary is shown.
  const [currentIndex, setCurrentIndex] = useState(0);
  // The furthest card reached. Cards up to it stay mounted but hidden, so going back keeps their answers and side.
  const [reachedIndex, setReachedIndex] = useState(0);
  // This session's checked answers and ratings. Only these are counted in the summary.
  const [answered, setAnswered] = useState<Map<string, boolean>>(() => new Map());
  const [rated, setRated] = useState<Set<string>>(() => new Set());
  const { rate, isSaving, errorMessage } = useFlashcardRating(progress, onProgressChange, ratingStore);

  const finished = currentIndex >= flashcards.length;

  // Moving does not rate anything. Ratings are only saved by the rating buttons.
  const goToNext = () => {
    const next = Math.min(currentIndex + 1, flashcards.length);
    setCurrentIndex(next);
    setReachedIndex((reached) => Math.max(reached, Math.min(next, flashcards.length - 1)));
  };
  const goToPrevious = () => setCurrentIndex((index) => Math.max(index - 1, 0));

  const rateCard = (cardId: string, level: FlashcardLevel) => {
    setRated((current) => new Set(current).add(cardId));
    void rate(cardId, level);
  };
  const recordAnswer = (cardId: string, correct: boolean) => {
    setAnswered((current) => new Map(current).set(cardId, correct));
  };

  // Multiple-choice cards are answered. The others are turned and rated, so only their ratings are counted.
  const answerIds = flashcards.filter((card) => card.multipleChoice).map((card) => card.id);
  const ratingIds = flashcards.filter((card) => !card.multipleChoice).map((card) => card.id);
  const answers = answerIds.length > 0 ? tallyAnswers(answerIds, answered) : undefined;
  const ratings = ratingIds.length > 0 ? tallyRatings(ratingIds, rated, (cardId) => progress.get(cardId)?.level) : undefined;

  const position = Math.min(currentIndex + 1, flashcards.length);

  return (
    <PracticeScreen>
      <PracticeTopBar
        title={title}
        onExit={finished ? undefined : onExit}
        counter={`${position} av ${flashcards.length}`}
        fraction={flashcards.length ? position / flashcards.length : 1}
        errorMessage={errorMessage}
      />

      {flashcards.slice(0, reachedIndex + 1).map((flashcard, index) => (
        <div key={flashcard.id} className="flashcard-practice-slot" hidden={index !== currentIndex}>
          <PracticeCard
            flashcard={flashcard}
            framed
            navigation={{
              onNext: goToNext,
              nextLabel: index === flashcards.length - 1 ? "Se resultat" : "Neste →",
              onPrevious: goToPrevious,
              previousDisabled: index === 0,
            }}
            progress={progress.get(flashcard.id)}
            isSaving={isSaving}
            onRate={(level) => rateCard(flashcard.id, level)}
            onAnswer={(correct) => recordAnswer(flashcard.id, correct)}
          />
        </div>
      ))}

      {finished && (
        <div className="flashcard-practice-stage">
          <FlashcardSummary total={flashcards.length} answers={answers} ratings={ratings} onExit={onExit} />
        </div>
      )}
    </PracticeScreen>
  );
};
