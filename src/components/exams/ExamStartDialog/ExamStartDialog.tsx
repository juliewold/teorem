import "./ExamStartDialog.css";
import { useState } from "react";
import { Alert } from "../../ui/Alert/Alert";
import { Button } from "../../ui/Button/Button";
import { Dialog, DialogActions } from "../../ui/Dialog/Dialog";
import { formatDuration } from "../../../services/exams/examDuration";

const EXTRA_TIME_OPTIONS = [0, 10, 15, 30, 60];

type Props = {
  title: string;
  durationMinutes: number;
  excludedTasks: number;
  /** Settet har kodeoppgaver. De skrives uten å kunne kjøres. */
  codeCannotRun?: boolean;
  busy: boolean;
  error: string;
  onCancel: () => void;
  onStart: (extraMinutes: number) => void;
};

// Startdialogen for en simulering. Tiden starter først når studenten trykker «Start eksamen».
export function ExamStartDialog({ title, durationMinutes, excludedTasks, codeCannotRun = false, busy, error, onCancel, onStart }: Props) {
  const [extra, setExtra] = useState(0);

  const total = durationMinutes + extra;

  return (
    <Dialog title={title} busy={busy} onClose={onCancel}>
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
        {codeCannotRun && <li>Kode kan ikke kjøres, akkurat som på eksamen. Tillatte hjelpemidler ligger øverst i vinduet.</li>}
        {excludedTasks > 0 && (
          <li>{excludedTasks} oppgaver med flere riktige svar er ikke med i simuleringen.</li>
        )}
      </ul>
      {error && <Alert>{error}</Alert>}
      <DialogActions>
        <Button variant="quiet" onClick={onCancel} disabled={busy}>Avbryt</Button>
        <Button onClick={() => onStart(extra)} disabled={busy}>{busy ? "Starter…" : "Start eksamen"}</Button>
      </DialogActions>
    </Dialog>
  );
}
