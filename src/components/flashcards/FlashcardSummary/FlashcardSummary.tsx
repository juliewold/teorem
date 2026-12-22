import { Button } from "../../ui/Button/Button";
import "./FlashcardSummary.css";

import { CircleCheck } from "lucide-react";

import { percentCorrect, type AnswerTally, type RatingTally } from "./sessionTally";

type Tone = "success" | "danger" | "warning" | "muted";

type Figure = { value: number; label: string; tone: Tone };

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

const Figures = ({ figures }: { figures: Figure[] }) => (
  <div className="flashcard-summary-figures">
    {figures.map(({ value, label, tone }) => (
      <div key={label} className={`flashcard-summary-figure flashcard-summary-figure--${tone}`}>
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    ))}
  </div>
);

/** One segment per figure, in the same order and colour. Empty segments are left out. */
const SegmentBar = ({ figures }: { figures: Figure[] }) => {
  const total = figures.reduce((sum, figure) => sum + figure.value, 0);
  if (total === 0) return null;
  return (
    <div className="flashcard-summary-bar" aria-hidden="true">
      {figures
        .filter((figure) => figure.value > 0)
        .map((figure) => (
          <span key={figure.label} className={`flashcard-summary-segment flashcard-summary-segment--${figure.tone}`} style={{ flexGrow: figure.value }} />
        ))}
    </div>
  );
};

type Repeat = {
  label: string;
  /** Number of tasks in the repetition, not the number of units. */
  count: number;
  onClick: () => void;
};

type FlashcardSummaryProps = {
  /** Tasks in the session: one per card, and one per running time in a grouped task. */
  total: number;
  /** Only when the session has cards that are answered (multiple choice or typed). */
  answers?: AnswerTally;
  /** Only when the session has cards that are only flipped and rated. */
  ratings?: RatingTally;
  repeat?: Repeat;
  onExit: () => void;
};

/**
 * The summary after a finished session. It shows this session's results only, not the progress of the whole subject.
 * It has no frame of its own, so it sits centred in the practice screen.
 */
export const FlashcardSummary = ({ total, answers, ratings, repeat, onExit }: FlashcardSummaryProps) => {
  const answerFigures: Figure[] | null = answers
    ? [
        { value: answers.correct, label: "Riktige", tone: "success" },
        { value: answers.wrong, label: "Feil", tone: "danger" },
        { value: answers.unanswered, label: "Ubesvarte", tone: "muted" },
      ]
    : null;
  const ratingFigures: Figure[] | null = ratings
    ? [
        { value: ratings.red, label: "Kan dårlig", tone: "danger" },
        { value: ratings.yellow, label: "Usikker", tone: "warning" },
        { value: ratings.green, label: "Kan godt", tone: "success" },
        { value: ratings.unrated, label: "Ikke vurdert", tone: "muted" },
      ]
    : null;
  const percent = answers ? percentCorrect(answers) : null;

  return (
    <section className="flashcard-summary" aria-labelledby="flashcard-summary-title">
      <div className="flashcard-summary-head">
        <CircleCheck className="flashcard-summary-icon" size={20} strokeWidth={2} aria-hidden="true" />
        <h2 id="flashcard-summary-title">Øving fullført!</h2>
      </div>
      <p className="flashcard-summary-count">{plural(total, "oppgave", "oppgaver")} gjennomgått</p>

      {answerFigures && (
        <div className="flashcard-summary-block">
          <Figures figures={answerFigures} />
          <SegmentBar figures={answerFigures} />
          <p className="flashcard-summary-note">
            {percent === null ? "Ingen besvarte oppgaver" : `${percent} % riktige av besvarte`}
          </p>
        </div>
      )}

      {ratingFigures && (
        <div className="flashcard-summary-block">
          <Figures figures={ratingFigures} />
          <SegmentBar figures={ratingFigures} />
        </div>
      )}

      <div className="flashcard-summary-actions">
        {repeat && (
          <Button className="flashcard-primary-button" onClick={repeat.onClick}>
            {repeat.label} ({plural(repeat.count, "oppgave", "oppgaver")})
          </Button>
        )}
        <Button variant="secondary" className="flashcard-secondary-button" onClick={onExit}>
          Til oversikten
        </Button>
      </div>
    </section>
  );
};
