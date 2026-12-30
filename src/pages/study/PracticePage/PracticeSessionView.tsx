import { useState, type ReactNode, type SetStateAction } from "react";
import { Button } from "../../../components/ui/Button/Button";
import { MathText } from "../../../components/common/MathText/MathText";
import { KodeOppgave } from "../../../components/code-exercise/KodeOppgave";
import type { Kjoring } from "../../../components/code-exercise/pythonRunner";
import { CHOICE_ANSWERS, type PracticeQuestion, type PracticeSection } from "../../../services/practice/practiceQuestionTypes";
import { parseFillAnswer, serializeFillAnswer, describeCorrectAnswer, type CodeRun } from "../../../services/practice/practiceAnswerRules";
import { QUESTION_TYPE_LABEL } from "./practiceTypes";

export type PracticeSessionViewProps = {
  /** Tells the reader if something could not be saved. */
  saveStatus: ReactNode;
  /** The subject's reference material, when it has one. */
  aids?: ReactNode;
  currentQuestion: PracticeQuestion;
  /** The shared text of a composite task, when the question belongs to one. */
  section?: PracticeSection;
  isCurrentAnswerCorrect: () => boolean;
  /** True when the student has answered enough to check the answer. */
  canCheck: boolean;
  selectedOption: string;
  numberAnswer: string;
  fillAnswer: string;
  codeRun: CodeRun | null;
  currentQuestionIndex: number;
  sessionQuestions: PracticeQuestion[];
  isAnswerChecked: boolean;
  setSelectedOption: (value: SetStateAction<string>) => void;
  setNumberAnswer: (value: SetStateAction<string>) => void;
  setFillAnswer: (value: string) => void;
  /** Code the student wrote for each code task, by question id. */
  codeDrafts: Record<string, string>;
  onCodeDraftChange: (questionId: string, kode: string) => void;
  onCodeRun: (run: CodeRun | null) => void;
  handleCheckAnswer: () => void;
  handleNextQuestion: () => void;
};

export function PracticeSessionView({
  saveStatus,
  aids,
  currentQuestion,
  section,
  isCurrentAnswerCorrect,
  canCheck,
  selectedOption,
  numberAnswer,
  fillAnswer,
  codeRun,
  currentQuestionIndex,
  sessionQuestions,
  isAnswerChecked,
  setSelectedOption,
  setNumberAnswer,
  setFillAnswer,
  codeDrafts,
  onCodeDraftChange,
  onCodeRun,
  handleCheckAnswer,
  handleNextQuestion,
}: PracticeSessionViewProps) {
  const answerIsCorrect = isCurrentAnswerCorrect();
  const hints = currentQuestion.type === "code" ? [] : currentQuestion.hint ?? [];

  return (
    <main className="practice-page page-container">
      {saveStatus}
      {aids}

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

            <span>{QUESTION_TYPE_LABEL[currentQuestion.type]}</span>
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

        {section && (
          <div className="practice-section">
            <h2>{section.title}</h2>
            <p><MathText>{section.text}</MathText></p>
            {section.code && <pre className="practice-code"><code>{section.code}</code></pre>}
          </div>
        )}

        <h1>
          <MathText>{currentQuestion.question}</MathText>
        </h1>

        {currentQuestion.type === "true-false-error" && (
          <>
            <pre className="practice-code"><code>{currentQuestion.code ? `${currentQuestion.code}\n` : ""}{currentQuestion.expression}</code></pre>
            <ChoiceOptions
              options={CHOICE_ANSWERS}
              selected={selectedOption}
              disabled={isAnswerChecked}
              onSelect={setSelectedOption}
            />
          </>
        )}

        {currentQuestion.type === "multiple-choice" && (
          <>
            {currentQuestion.code && <pre className="practice-code"><code>{currentQuestion.code}</code></pre>}
            <ChoiceOptions
              options={currentQuestion.options}
              selected={selectedOption}
              disabled={isAnswerChecked}
              onSelect={setSelectedOption}
            />
          </>
        )}

        {currentQuestion.type === "number-answer" && (
          <div className="number-answer-wrapper">
            {currentQuestion.code && <pre className="practice-code"><code>{currentQuestion.code}</code></pre>}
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

        {currentQuestion.type === "fill-in" && (
          <FillIn
            template={currentQuestion.template}
            blanks={currentQuestion.blanks}
            values={parseFillAnswer(fillAnswer)}
            disabled={isAnswerChecked}
            onChange={(key, value) => setFillAnswer(serializeFillAnswer({ ...parseFillAnswer(fillAnswer), [key]: value }))}
          />
        )}

        {currentQuestion.type === "code" && (
          <>
            {/* Løsningsforslaget vises først når svaret er sjekket. Oppgaven nullstilles for hver oppgave. */}
            <KodeOppgave
              key={currentQuestion.id}
              oppgave={currentQuestion.kodeoppgave}
              startKode={codeDrafts[currentQuestion.id]}
              onKodeEndret={(kode: string) => {
                // A changed program has not been run, so the earlier run no longer counts.
                onCodeDraftChange(currentQuestion.id, kode);
                onCodeRun(null);
              }}
              onKjort={(run: Kjoring) => {
                if (run.status === "ferdig") onCodeRun({ bestatt: run.tester.filter(t => t.ok).length, antall: run.tester.length });
              }}
              visLosning={isAnswerChecked}
            />
            {!isAnswerChecked && codeRun === null && (
              <p className="attempt-muted">Kjør koden minst én gang før du sjekker svaret.</p>
            )}
          </>
        )}

        {!isAnswerChecked && hints.length > 0 && <PracticeHints key={currentQuestion.id} hints={hints} />}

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
                <MathText>{describeCorrectAnswer(currentQuestion)}</MathText>
              </p>
            )}

            {currentQuestion.type === "fill-in" && (
              <>
                <p>Riktig kode gir denne utskriften:</p>
                <pre className="practice-code"><code>{currentQuestion.output}</code></pre>
              </>
            )}

            <p>
              <MathText>{currentQuestion.explanation}</MathText>
            </p>
          </div>
        )}

        {!isAnswerChecked ? (
          <Button className="start-practice-button"
            disabled={!canCheck}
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

/** Radio buttons for a question with fixed answers. Used by multiple choice and True, False or Error. */
function ChoiceOptions({ options, selected, disabled, onSelect }: {
  options: readonly string[];
  selected: string;
  disabled: boolean;
  onSelect: (value: string) => void;
}) {
  return (
    <div className="answer-options">
      {options.map((option) => (
        <label
          key={option}
          className={`answer-option ${selected === option ? "answer-option-selected" : ""}`}
        >
          <input
            type="radio"
            name="answer"
            value={option}
            checked={selected === option}
            disabled={disabled}
            onChange={() => onSelect(option)}
          />

          <span>
            <MathText>{option}</MathText>
          </span>
        </label>
      ))}
    </div>
  );
}

/** The template of a fill-in question, with a drop-down list in place of each `{{key}}`. */
function FillIn({ template, blanks, values, disabled, onChange }: {
  template: string;
  blanks: readonly { key: string; options: string[] }[];
  values: Record<string, string>;
  disabled: boolean;
  onChange: (key: string, value: string) => void;
}) {
  const parts = template.split(/(\{\{\w+\}\})/);
  return (
    <pre className="practice-code practice-fill"><code>
      {parts.map((part, index) => {
        const key = /^\{\{(\w+)\}\}$/.exec(part)?.[1];
        const blank = key ? blanks.find(b => b.key === key) : undefined;
        if (!blank) return <span key={index}>{part}</span>;
        return (
          <select
            key={index}
            aria-label={`Felt ${blank.key}`}
            value={values[blank.key] ?? ""}
            disabled={disabled}
            onChange={(event) => onChange(blank.key, event.target.value)}
          >
            <option value="">Velg</option>
            {blank.options.map(option => <option key={option} value={option}>{option}</option>)}
          </select>
        );
      })}
    </code></pre>
  );
}

/** Hints are shown one at a time, when the student asks for them. The state resets for each question. */
function PracticeHints({ hints }: { hints: readonly string[] }) {
  const [shown, setShown] = useState(0);
  return (
    <div className="practice-hints">
      {shown > 0 && (
        <ol>
          {hints.slice(0, shown).map((hint) => <li key={hint}><MathText>{hint}</MathText></li>)}
        </ol>
      )}
      {shown < hints.length && (
        <Button variant="quiet" onClick={() => setShown(n => n + 1)}>
          {shown === 0 ? "Vis hint" : "Vis neste hint"}
        </Button>
      )}
    </div>
  );
}
