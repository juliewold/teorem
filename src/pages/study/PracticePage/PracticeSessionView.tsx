import { Button } from "../../../components/ui/Button/Button";
import { MathText } from "../../../components/common/MathText/MathText";
import type { MultipleChoiceQuestion, NumberAnswerQuestion, PracticeQuestion } from "../../../subjects/practiceQuestions";
import type { ReactNode, SetStateAction } from "react";

export type PracticeSessionViewProps = {
  /** Tells the reader if something could not be saved. */
  saveStatus: ReactNode;
  currentQuestion: MultipleChoiceQuestion | NumberAnswerQuestion;
  isCurrentAnswerCorrect: () => boolean;
  selectedOption: string;
  numberAnswer: string;
  currentQuestionIndex: number;
  sessionQuestions: PracticeQuestion[];
  isAnswerChecked: boolean;
  setSelectedOption: (value: SetStateAction<string>) => void;
  setNumberAnswer: (value: SetStateAction<string>) => void;
  handleCheckAnswer: () => void;
  handleNextQuestion: () => void;
};

export function PracticeSessionView({
  saveStatus,
  currentQuestion,
  isCurrentAnswerCorrect,
  selectedOption,
  numberAnswer,
  currentQuestionIndex,
  sessionQuestions,
  isAnswerChecked,
  setSelectedOption,
  setNumberAnswer,
  handleCheckAnswer,
  handleNextQuestion,
}: PracticeSessionViewProps) {
  const answerIsCorrect = isCurrentAnswerCorrect();

  const hasAnswer =
    currentQuestion.type === "multiple-choice"
      ? selectedOption !== ""
      : numberAnswer.trim() !== "";

  return (
    <main className="practice-page page-container">
      {saveStatus}

      <section className="ui-panel question-section">
        <div className="question-header">
          <span className="question-counter">
            Oppgave {currentQuestionIndex + 1} av {sessionQuestions.length}
          </span>

          <div className="question-meta">
            <span>{currentQuestion.topic}</span>

            <span>•</span>

            <span>
              {
                {
                  easy: "Lett",
                  medium: "Middels",
                  hard: "Vanskelig",
                }[currentQuestion.difficulty]
              }
            </span>

            <span>•</span>

            <span>
              {currentQuestion.type === "multiple-choice"
                ? "Flervalg"
                : "Tallsvar"}
            </span>
          </div>
        </div>

        <div className="question-progress">
          <div
            className="question-progress-fill"
            style={{
              width: `${
                ((currentQuestionIndex + 1) / sessionQuestions.length) * 100
              }%`,
            }}
          />
        </div>

        <h1>
          <MathText>{currentQuestion.question}</MathText>
        </h1>

        {currentQuestion.type === "multiple-choice" && (
          <div className="answer-options">
            {currentQuestion.options.map((option) => (
              <label
                key={option}
                className={`answer-option ${
                  selectedOption === option ? "answer-option-selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="answer"
                  value={option}
                  checked={selectedOption === option}
                  disabled={isAnswerChecked}
                  onChange={() => setSelectedOption(option)}
                />

                <span>
                  <MathText>{option}</MathText>
                </span>
              </label>
            ))}
          </div>
        )}

        {currentQuestion.type === "number-answer" && (
          <div className="number-answer-wrapper">
            <label htmlFor="number-answer">Skriv inn svaret</label>

            <input
              id="number-answer"
              type="number"
              value={numberAnswer}
              disabled={isAnswerChecked}
              onChange={(event) => setNumberAnswer(event.target.value)}
            />
          </div>
        )}

        {isAnswerChecked && (
          <div
            className={`answer-feedback ${
              answerIsCorrect
                ? "answer-feedback-correct"
                : "answer-feedback-wrong"
            }`}
          >
            <strong>
              {answerIsCorrect ? "Riktig!" : "Ikke helt riktig"}
            </strong>

            {!answerIsCorrect && (
              <p>
                Riktig svar:{" "}
                <MathText>{String(currentQuestion.correctAnswer)}</MathText>
              </p>
            )}

            <p>
              <MathText>{currentQuestion.explanation}</MathText>
            </p>
          </div>
        )}

        {!isAnswerChecked ? (
          <Button className="start-practice-button"
            disabled={!hasAnswer}
            onClick={handleCheckAnswer}
          >
            Sjekk svar
          </Button>
        ) : (
          <Button className="start-practice-button"
            onClick={handleNextQuestion}
          >
            {currentQuestionIndex === sessionQuestions.length - 1
              ? "Se resultat"
              : "Neste oppgave"}
          </Button>
        )}
      </section>
    </main>
  );
}
