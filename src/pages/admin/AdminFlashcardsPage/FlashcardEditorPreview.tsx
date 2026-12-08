import "../../flashcards/FlashcardsPage/FlashcardsPage.css";
import "../../../components/flashcards/FlashcardPractice/FlashcardPractice.css";
import "../../../components/flashcards/FlashcardExplanation/FlashcardExplanation.css";
import "./FlashcardEditorPreview.css";

import { useEffect, useMemo, useState, type KeyboardEvent, type MouseEvent } from "react";

import { FlashcardExplanation } from "../../../components/flashcards/FlashcardExplanation/FlashcardExplanation";
import { FlashcardFigure } from "../../../components/flashcards/FlashcardPractice/FlashcardPractice";
import { renderCardText, renderChoice, shuffle } from "../../../components/flashcards/FlashcardPractice/cardRendering";
import type { FlashcardFormState } from "../../../hooks/admin/useAdminFlashcards";

type Props = {
  form: FlashcardFormState;
  /** Subject, topic and subtopic names, shown above the card like in practice. */
  breadcrumb: string[];
};

const useObjectUrl = (file: File | null) => {
  const url = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);

  useEffect(() => {
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [url]);

  return url;
};

// Option 0 is the correct answer. Its position is shuffled once and kept while the author types.
const optionIndices = [0, 1, 2, 3];

/**
 * Shows the card the way a student meets it in practice: flip for ordinary cards,
 * choose an option for multiple-choice cards, and the same explanation box.
 * It uses the student's own renderers and styles, so the two views stay in step.
 */
export const FlashcardEditorPreview = ({ form, breadcrumb }: Props) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [order, setOrder] = useState<number[]>(() => shuffle(optionIndices));

  const questionImageUrl = useObjectUrl(form.questionImageFile);
  const answerImageUrl = useObjectUrl(form.answerImageFile);

  const isMultipleChoice = form.isMultipleChoice;
  const allOptions = [form.answer, ...form.distractors];
  const correctIndex = order.indexOf(0);
  const hasChosen = selectedIndex !== null;
  const wasCorrect = hasChosen && selectedIndex === correctIndex;

  const questionText = form.question.trim();
  const answerText = form.answer.trim();
  const explanationText = form.explanation.trim();

  const shownText = isFlipped ? answerText : questionText;
  const shownPendingUrl = isFlipped ? answerImageUrl : questionImageUrl;
  const shownSavedPath = isFlipped ? form.answerImagePath : form.questionImagePath;

  const flip = () => setIsFlipped((current) => !current);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      flip();
    }
  };

  const choose = (event: MouseEvent, index: number) => {
    // Choosing an answer must not also flip the card.
    event.stopPropagation();
    if (selectedIndex === null) setSelectedIndex(index);
  };

  const restart = () => {
    setIsFlipped(false);
    setSelectedIndex(null);
    setOrder(shuffle(optionIndices));
  };

  // Multiple-choice cards are answered, not flipped. Explanations go in the feedback box.
  const showExplanation = !isMultipleChoice && isFlipped && explanationText !== "";

  const feedback = isMultipleChoice && hasChosen && (
    <div className={`flashcard-feedback ${wasCorrect ? "flashcard-feedback-correct" : "flashcard-feedback-wrong"}`}>
      <div className="flashcard-feedback-title">{wasCorrect ? "Riktig!" : "Ikke helt riktig"}</div>
      {explanationText && (
        <div className="flashcard-feedback-explanation">
          <FlashcardExplanation text={form.explanation} />
        </div>
      )}
    </div>
  );

  return (
    <div className="fc-preview-root admin-flashcard-preview">
      <div className="fc-preview-head">
        <div>
          <p className="fc-preview-title">Forhåndsvisning</p>
          <p className="fc-preview-subtitle">Slik ser studenten kortet i øving</p>
        </div>
        <button type="button" className="fc-preview-restart" onClick={restart}>
          Start på nytt
        </button>
      </div>

      {breadcrumb.some(Boolean) && (
        <p className="fc-preview-crumbs">{breadcrumb.filter(Boolean).join(" · ")}</p>
      )}

      <div
        className={`flashcard-practice-card fc-preview-card ${isMultipleChoice ? "" : "fc-preview-card-clickable"}`}
        role={isMultipleChoice ? undefined : "button"}
        tabIndex={isMultipleChoice ? undefined : 0}
        aria-pressed={isMultipleChoice ? undefined : isFlipped}
        onClick={isMultipleChoice ? undefined : flip}
        onKeyDown={isMultipleChoice ? undefined : handleKeyDown}
      >
        <p className="flashcard-label">{isFlipped ? "Svar" : "Spørsmål"}</p>

        {shownText ? (
          renderCardText(isFlipped ? form.answer : form.question)
        ) : (
          <p className="fc-preview-empty">
            {isFlipped ? "Svaret vises her." : "Spørsmålet vises her."}
          </p>
        )}

        {shownPendingUrl ? (
          <img className="flashcard-figure" src={shownPendingUrl} alt="" />
        ) : shownSavedPath ? (
          <FlashcardFigure key={shownSavedPath} path={shownSavedPath} />
        ) : null}

        {isMultipleChoice && (
          <div className="flashcard-choices" role="group" aria-label="Svaralternativer">
            {order.map((source, index) => {
              const text = allOptions[source] ?? "";
              const stateClass = !hasChosen
                ? ""
                : source === 0
                  ? "flashcard-choice-correct"
                  : index === selectedIndex
                    ? "flashcard-choice-wrong"
                    : "";

              return (
                <button
                  key={source}
                  type="button"
                  className={`flashcard-choice ${stateClass}`}
                  disabled={hasChosen}
                  onClick={(event) => choose(event, index)}
                >
                  {text.trim() ? renderChoice(text) : <em className="fc-preview-empty">Tomt svaralternativ</em>}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {feedback}

      {showExplanation && (
        <div className="flashcard-explanation">
          <FlashcardExplanation text={form.explanation} />
        </div>
      )}

      {!isMultipleChoice && (
        <p className="fc-preview-hint">
          {isFlipped ? "Klikk på kortet for å gå tilbake til spørsmålet." : "Klikk på kortet for å se svaret."}
        </p>
      )}
    </div>
  );
};
