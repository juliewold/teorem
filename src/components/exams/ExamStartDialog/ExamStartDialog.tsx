import "./ExamStartDialog.css";
import { useEffect, useRef, useState } from "react";
import { formatDuration } from "../../../pages/exams/ExamHubPage/examHubRows";

const EXTRA_TIME_OPTIONS = [0, 10, 15, 30, 60];

type Props = {
  title: string;
  durationMinutes: number;
  excludedTasks: number;
  busy: boolean;
  error: string;
  onCancel: () => void;
  onStart: (extraMinutes: number) => void;
};

// Startdialogen for en simulering. Tiden starter først når studenten trykker «Start eksamen».
export function ExamStartDialog({ title, durationMinutes, excludedTasks, busy, error, onCancel, onStart }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [extra, setExtra] = useState(0);

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }, []);

  const total = durationMinutes + extra;

  return (
    <dialog
      ref={dialog}
      className="exam-start-dialog"
      aria-labelledby="exam-start-title"
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onCancel();
      }}
    >
      <h2 id="exam-start-title">{title}</h2>
      <dl className="exam-start-facts">
        <div>
          <dt>Original varighet</dt>
          <dd>{formatDuration(durationMinutes)}</dd>
        </div>
        <div>
          <dt>Tilleggstid</dt>
          <dd>
            <select
              aria-label="Tilleggstid"
              value={extra}
              onChange={(event) => setExtra(Number(event.target.value))}
              disabled={busy}
            >
              {EXTRA_TIME_OPTIONS.map((minutes) => (
                <option key={minutes} value={minutes}>
                  {minutes === 0 ? "Ingen" : `+${minutes} min`}
                </option>
              ))}
            </select>
          </dd>
        </div>
        <div className="exam-start-total">
          <dt>Total eksamenstid</dt>
          <dd>{formatDuration(total)}</dd>
        </div>
      </dl>
      <ul className="exam-start-info">
        <li>Svarene lagres automatisk mens du skriver.</li>
        <li>Tiden følger serverens klokke. Eksamen leveres automatisk når tiden er ute.</li>
        <li>Fasit og løsningsforslag vises først etter innlevering.</li>
        {excludedTasks > 0 && (
          <li>{excludedTasks} oppgaver med flere riktige svar er ikke med i simuleringen.</li>
        )}
      </ul>
      {error && <p className="exam-start-error" role="alert">{error}</p>}
      <div className="exam-start-actions">
        <button type="button" className="exam-start-cancel" onClick={onCancel} disabled={busy}>
          Avbryt
        </button>
        <button type="button" className="exam-start-confirm" onClick={() => onStart(extra)} disabled={busy}>
          {busy ? "Starter…" : "Start eksamen"}
        </button>
      </div>
    </dialog>
  );
}
