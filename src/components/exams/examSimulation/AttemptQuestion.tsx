import type { ChangeEvent, ReactNode } from "react";
import { colorPseudo } from "../../lesson/pseudocode";
import { rt } from "../../lesson/teachingText";
import type { ExamCardEntry } from "../../../services/exams/examBank/examBankModel";
import { choiceLetter, type AnswerKind } from "./examAttemptModel";
import { Button } from "../../ui/Button/Button";

// Innholdsfeltene i Eksamensbanken-kortene. Fasit og løsningsforslag hentes aldri inn i simuleringen.
export type QuestionCard = ExamCardEntry & {
  text: ReactNode[];
  options: { t: ReactNode }[];
  figure?: ReactNode;
  code?: string[];
  ownOptions?: boolean;
};

type Props = {
  label: string;
  kind: AnswerKind;
  card: QuestionCard | null;
  /** True when the exam has an original PDF to read the task from. */
  hasPdf: boolean;
  choiceKey: string | null;
  answerText: string | null;
  marked: boolean;
  disabled?: boolean;
  onChoose: (choiceKey: string) => void;
  onText: (value: string) => void;
  onToggleMark: () => void;
};

export function AttemptQuestion({
  label,
  kind,
  card,
  hasPdf,
  choiceKey,
  answerText,
  marked,
  disabled = false,
  onChoose,
  onText,
  onToggleMark,
}: Props) {
  const handleText = (event: ChangeEvent<HTMLTextAreaElement>) => onText(event.target.value);

  return (
    <article className="attempt-question" aria-labelledby="attempt-question-title">
      <header className="attempt-question-header">
        <h2 id="attempt-question-title">{label}</h2>
        <Button variant="quiet" size="small" className={marked ? "attempt-mark is-marked" : "attempt-mark"}
          aria-pressed={marked}
          onClick={onToggleMark}
          disabled={disabled}
        >
          {marked ? "Markert for gjennomgang" : "Marker"}
        </Button>
      </header>

      {card ? (
        <div className="attempt-question-body">
          {card.text.map((paragraph, index) => (
            <p key={index}>{rt(paragraph)}</p>
          ))}
          {card.figure && <div className="attempt-figure">{card.figure}</div>}
          {card.code && (
            <div className="pseudo attempt-code">
              {card.code.map((line, index) => (
                <span className="ln" key={index}>{colorPseudo(line)}</span>
              ))}
            </div>
          )}
        </div>
      ) : (
        hasPdf && <p className="attempt-muted">Oppgaveteksten finnes i oppgavesettet.</p>
      )}

      {kind === "choice" && card && (
        <fieldset className="attempt-options" disabled={disabled}>
          <legend>Velg ett svar</legend>
          {card.options.map((option, index) => {
            const key = String(index);
            const selected = choiceKey === key;
            return (
              <label key={key} className={`attempt-option${selected ? " is-selected" : ""}`}>
                <input
                  type="radio"
                  name={`choice-${label}`}
                  value={key}
                  checked={selected}
                  onChange={() => onChoose(key)}
                />
                <span className="attempt-option-letter">{choiceLetter(key)}</span>
                <span className="attempt-option-text">{rt(option.t)}</span>
              </label>
            );
          })}
          {card.ownOptions && (
            <p className="attempt-muted attempt-note">
              Svaralternativene er utarbeidet av Teorem og er ikke fra den originale eksamenen. Ett alternativ er riktig.
            </p>
          )}
        </fieldset>
      )}

      {kind === "text" && (
        <div className="attempt-answer">
          <label htmlFor="attempt-answer-text" className="attempt-answer-label">Din besvarelse</label>
          <textarea
            id="attempt-answer-text"
            className="attempt-textarea"
            value={answerText ?? ""}
            onChange={handleText}
            disabled={disabled}
            rows={12}
            placeholder="Skriv besvarelsen her. Den lagres automatisk."
          />
        </div>
      )}
    </article>
  );
}
