import "./FlashcardPractice.css";

import { lazy, Suspense, useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode, type RefObject } from "react";

import { useFlashcardRating } from "../../../hooks/useFlashcardRating";
import { usePrivateStorageUrl } from "../../../hooks/usePrivateStorageUrl";
import type { FlashcardLevel, FlashcardProgress } from "../../../services/study/flashcardProgressService";
import type { DatabaseFlashcard } from "../../../services/study/flashcardsService";
import { subjectConfig } from "../../../services/subjects/subjectConfig";
import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";
import { FlashcardExplanation } from "../FlashcardExplanation/FlashcardExplanation";
import { LearningAidControls, type FlashcardLearningAids } from "../FlashcardLearningAids/FlashcardLearningAids";
import { FlashcardPlot } from "../FlashcardPlot/FlashcardPlot";
import { renderCardText, renderChoice, shuffle } from "./cardRendering";

const levelOrder: FlashcardLevel[] = ["red", "yellow", "green"];

// What each rating means for the learner. Shown inside the buttons.
const levelButtonLabels: Record<FlashcardLevel, string> = {
  red: "Kan dårlig",
  yellow: "Usikker",
  green: "Kan godt",
};

// Longer question or answer text gets a smaller font, so more of it fits in the card without scrolling.
const LONG_TEXT_LENGTH = 180;

// The practice screen never gets shorter than this, so the card keeps a usable size on very small windows.
const MIN_SCREEN_HEIGHT = 360;

/**
 * Height of the practice screen: from its top edge down to the bottom of the window.
 * The rating and navigation panel sits at the bottom of that screen, so it stays in the same place for the whole session.
 */
function usePracticeScreenHeight(ref: RefObject<HTMLDivElement | null>) {
  const [height, setHeight] = useState<number | null>(null);

  useLayoutEffect(() => {
    const update = () => {
      const element = ref.current;
      if (!element) return;

      const top = element.getBoundingClientRect().top + window.scrollY;
      setHeight(Math.max(MIN_SCREEN_HEIGHT, Math.floor(window.innerHeight - top)));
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

export type PracticeCardProps = {
  flashcard: DatabaseFlashcard;
  progress: FlashcardProgress | undefined;
  isSaving: boolean;
  onRate: (level: FlashcardLevel) => void;
  learningAids?: FlashcardLearningAids;
  navigation?: ReactNode;
};

/**
 * One card. Its state (side, chosen option) resets because the parent gives each card its own key.
 * Renders two regions: the card and its explanations (scrolls when needed), and the fixed control panel below.
 */
export const PracticeCardBody = ({ flashcard, progress, isSaving, onRate, learningAids, navigation }: PracticeCardProps) => {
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
    }
  };

  const shownFigure = isFlipped ? flashcard.answerImagePath : flashcard.questionImagePath;
  const shownText = isFlipped ? flashcard.answer : flashcard.question;

  // Multiple-choice cards are answered, not flipped. Other cards flip between question and answer.
  const isMultipleChoice = flashcard.multipleChoice;
  const hasChosen = selectedIndex !== null;
  const wasCorrect = hasChosen && selectedIndex === correctIndex;
  // Multiple-choice explanations are shown inside the feedback box instead.
  const showExplanation = !isMultipleChoice && isFlipped && Boolean(flashcard.explanation);

  const cardClassName = [
    "flashcard-practice-card",
    learningAids ? "flashcard-practice-card--learning" : "",
    progress ? `flashcard-card-${progress.level}` : "",
    isFlipped && !isMultipleChoice ? "flashcard-practice-card--answer" : "",
    shownText.length > LONG_TEXT_LENGTH ? "flashcard-practice-card--long" : "",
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

  return (
    <>
      <div className="flashcard-practice-stage">
        <div
          className={cardClassName}
          role={isMultipleChoice ? undefined : "button"}
          tabIndex={isMultipleChoice ? undefined : 0}
          aria-pressed={isMultipleChoice ? undefined : isFlipped}
          onClick={isMultipleChoice ? undefined : flip}
          onKeyDown={isMultipleChoice ? undefined : handleKeyDown}
        >
          <p className="flashcard-label">{isFlipped ? "Svar" : "Spørsmål"}</p>

          {renderCardText(shownText)}

          <FlashcardPlot figureKey={flashcard.figureKey} />

          {shownFigure && <FlashcardFigure key={shownFigure} path={shownFigure} />}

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
        </div>

        {!learningAids && feedback}

        {showExplanation && (
          <div className="flashcard-explanation">
            <FlashcardExplanation text={flashcard.explanation ?? ""} />
          </div>
        )}

        {learningAids && (
          <LearningAidControls aids={learningAids} answered={hasChosen}>
            {feedback}
          </LearningAidControls>
        )}
      </div>

      <div className="flashcard-practice-controls">
        <div className="flashcard-rating" role="group" aria-label="Hvor godt kan du dette?">
          {levelOrder.map((level) => (
            <button
              key={level}
              type="button"
              aria-pressed={progress?.level === level}
              className={`flashcard-rating-button flashcard-rating-${level} ${
                progress?.level === level ? "flashcard-rating-current" : ""
              }`}
              disabled={isSaving}
              onClick={() => onRate(level)}
            >
              {levelButtonLabels[level]}
            </button>
          ))}
        </div>

        {navigation}
      </div>
    </>
  );
};

function isRuntimeCard(card: DatabaseFlashcard) {
  const aids = subjectConfig(card.subjectId).learningAids;
  return aids !== undefined && card.multipleChoice && card.slug.startsWith(aids.slugPrefix);
}

const Tdt4120LearningCard = lazy(() => import("../Tdt4120LearningAids/Tdt4120LearningCard"));

export function PracticeCard(props: PracticeCardProps) {
  if (!isRuntimeCard(props.flashcard)) {
    return <PracticeCardBody {...props} />;
  }
  return (
    <Suspense fallback={<LoadingPlaceholder label="Laster kort…" />}>
      <Tdt4120LearningCard {...props} />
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
};

export const FlashcardPractice = ({
  title,
  flashcards,
  progress,
  onProgressChange,
  onExit,
}: FlashcardPracticeProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { rate, isSaving, errorMessage } = useFlashcardRating(progress, onProgressChange);
  const screenRef = useRef<HTMLDivElement>(null);
  const screenHeight = usePracticeScreenHeight(screenRef);

  const currentFlashcard = flashcards[currentIndex];
  const isFirstCard = currentIndex === 0;
  const isLastCard = currentIndex === flashcards.length - 1;

  if (!currentFlashcard) {
    return null;
  }

  const hasRuntimeLayout = isRuntimeCard(currentFlashcard);
  const navigation = (
    <div className={`flashcard-practice-navigation${hasRuntimeLayout ? " flashcard-practice-navigation--learning" : ""}`}>
      <button
        type="button"
        className="flashcard-secondary-button"
        onClick={() => setCurrentIndex((index) => Math.max(index - 1, 0))}
        disabled={isFirstCard}
      >
        ← Forrige
      </button>

      {isLastCard ? (
        <button type="button" className="flashcard-primary-button" onClick={onExit}>
          Fullfør øving
        </button>
      ) : (
        <button
          type="button"
          className="flashcard-primary-button"
          onClick={() => setCurrentIndex((index) => Math.min(index + 1, flashcards.length - 1))}
        >
          Neste →
        </button>
      )}
    </div>
  );

  return (
    <main className="page-container flashcard-practice-page">
      <div
        className="flashcard-practice-screen"
        ref={screenRef}
        style={screenHeight ? { height: screenHeight } : undefined}
      >
        <div className="flashcard-practice-top">
          <button type="button" className="flashcard-end-practice" onClick={onExit}>
            ← Avslutt øving
          </button>

          <div className="flashcard-practice-header">
            <div>
              <p className="page-label">Flashcards</p>

              <h1>{title}</h1>
            </div>

            <span className="flashcard-practice-progress">
              {currentIndex + 1} av {flashcards.length}
            </span>
          </div>

          <div className="flashcard-progress-track">
            <div
              className="flashcard-progress-bar"
              style={{ width: `${((currentIndex + 1) / flashcards.length) * 100}%` }}
            />
          </div>

          {errorMessage && <p className="flashcards-error">{errorMessage}</p>}
        </div>

        <PracticeCard
          key={currentFlashcard.id}
          flashcard={currentFlashcard}
          navigation={navigation}
          progress={progress.get(currentFlashcard.id)}
          isSaving={isSaving}
          onRate={(level) => rate(currentFlashcard.id, level)}
        />
      </div>
    </main>
  );
};
