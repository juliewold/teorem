import "../examSimulation/examSimulation.css";
import "./examSet.css";
import { useEffect, useState } from "react";
import { Alert } from "../../ui/Alert/Alert";
import type { AttemptTask, ExamAttempt } from "../../../services/exams/examAttemptsService";
import { getExamSetSolution, setExamCriteria } from "../../../services/exams/examSetsService";
import { attemptStatusLabel, groupAttemptTasks, isAnswered } from "../examSimulation/examAttemptModel";
import { AnswersContext, NO_ANSWER, type Answers } from "./answers";
import { Blocks, Text } from "./Blocks";
import { PythonCode } from "./PythonCode";
import { SharedSection } from "./SetQuestion";
import { formatPoints, scoreOf, type Criterion, type ExamSet, type TaskSolution } from "./examSetModel";
import { Button } from "../../ui/Button/Button";

type Tone = "right" | "partial" | "wrong" | "open";
const TONE_LABELS: Record<Tone, string> = { right: "full uttelling", partial: "delvis riktig", wrong: "ingen poeng", open: "ikke vurdert" };

function toneOf(fields: AttemptTask[]): Tone {
  if (fields.every(field => field.kind === "code" ? field.awarded === null : !isAnswered(field))) return "open";
  const awarded = fields.reduce((sum, field) => sum + (field.awarded ?? 0), 0);
  const points = fields.reduce((sum, field) => sum + (field.points ?? 0), 0);
  if (awarded >= points - 0.001) return "right";
  return awarded > 0 ? "partial" : "wrong";
}

/** Egenvurdering av kode: ett kryss per krav. Poengene regnes ut av serveren. */
function Criteria({ task, criteria, onChange }: { task: AttemptTask; criteria: Criterion[]; onChange: (met: number[] | null) => void }) {
  const met = task.criteriaMet;
  const toggle = (index: number, checked: boolean) => {
    const next = checked ? [...(met ?? []), index] : (met ?? []).filter(item => item !== index);
    onChange(next.length ? next : null);
  };
  return (
    <section className="attempt-review-block">
      <h3>Vurder koden din</h3>
      <p>Les koden din linje for linje og sammenlign med løsningen. Kryss av for det koden din faktisk gjør. Små skrivefeil trekker lite på eksamen, så lenge det er tydelig hva du mener.</p>
      <div className="exam-criteria" role="group" aria-label="Vurderingskriterier">
        {criteria.map((criterion, i) => (
          <label key={i}>
            <input type="checkbox" checked={met?.includes(i) ?? false} onChange={event => toggle(i, event.target.checked)} />
            <span><Text text={criterion.text} /></span>
            <span className="attempt-muted">{formatPoints(criterion.points)} p</span>
          </label>
        ))}
        <label>
          <input type="checkbox" checked={met?.length === 0} onChange={event => onChange(event.target.checked ? [] : null)} />
          <span>Ingen av punktene er oppfylt</span>
          <span className="attempt-muted">0 p</span>
        </label>
      </div>
      <p className="exam-criteria-sum" role="status">
        {task.awarded === null ? "Ikke vurdert ennå" : `${formatPoints(task.awarded)} av ${formatPoints(task.points ?? 0)} poeng`}
      </p>
    </section>
  );
}

function Solution({ solution }: { solution: TaskSolution["solution"] }) {
  return (
    <section className="attempt-review-block exam-solution">
      <h3>Løsningsforslag</h3>
      <h4>Slik leser du oppgaven</h4>
      <Blocks blocks={solution.read} />
      <h4>Steg for steg</h4>
      <ol className="exam-steps">
        {solution.steps.map((step, i) => (
          <li key={i}>
            <h5>{step.title}</h5>
            <Blocks blocks={step.blocks} />
          </li>
        ))}
      </ol>
      {solution.code && (
        <>
          <h4>Ferdig kode</h4>
          <div className="exam-code" tabIndex={0} role="group" aria-label="Ferdig kode"><PythonCode code={solution.code} /></div>
        </>
      )}
      {solution.mistakes.length > 0 && (
        <>
          <h4>Vanlige feil</h4>
          <dl className="exam-mistakes">
            {solution.mistakes.map((mistake, i) => (
              <div key={i}><dt><Text text={mistake.wrong} /></dt><dd><Text text={mistake.why} /></dd></div>
            ))}
          </dl>
        </>
      )}
      {solution.links.length > 0 && (
        <>
          <h4>Les mer i pensumgjennomgangen</h4>
          <ul className="exam-list">{solution.links.map(link => <li key={link.href}><Text text={`[${link.label}](${link.href})`} /></li>)}</ul>
        </>
      )}
    </section>
  );
}

/** Resultatet av et lagret eksamenssett: poeng, egne svar, egenvurdering av kode og løsningsforslag. */
export function SetResults({ attempt, examSet }: { attempt: ExamAttempt; examSet: ExamSet }) {
  const [fields, setFields] = useState(attempt.tasks);
  const [selected, setSelected] = useState(0);
  const [solutions, setSolutions] = useState<Record<string, TaskSolution>>({});
  const [error, setError] = useState("");

  const groups = groupAttemptTasks(fields);
  const group = groups[selected];
  const task = examSet.tasks.find(item => item.key === group?.key);
  const solution = group ? solutions[group.key] : undefined;
  const section = examSet.sections.find(item => item.key === task?.section);
  const score = scoreOf(fields);

  const taskKey = group?.key;
  useEffect(() => {
    if (!taskKey || solution) return;
    let cancelled = false;
    getExamSetSolution(attempt.examRef, taskKey)
      .then(loaded => { if (!cancelled) setSolutions(current => ({ ...current, [taskKey]: loaded })); })
      .catch(caught => { if (!cancelled) setError(caught instanceof Error ? caught.message : "Kunne ikke hente løsningsforslaget."); });
    return () => { cancelled = true; };
  }, [attempt.examRef, taskKey, solution]);

  const assess = async (field: AttemptTask, met: number[] | null) => {
    const set = (patch: Partial<AttemptTask>) => setFields(current => current.map(item => item.key === field.key ? { ...item, ...patch } : item));
    const criteria = solution?.fields[field.key].criteria ?? [];
    setError("");
    set({ criteriaMet: met, awarded: met && met.reduce((sum, i) => sum + criteria[i].points, 0) });
    try {
      await setExamCriteria(attempt.id, field.key, met);
    } catch (caught) {
      set({ criteriaMet: field.criteriaMet, awarded: field.awarded });
      setError(caught instanceof Error ? caught.message : "Kunne ikke lagre egenvurderingen.");
    }
  };

  const go = (index: number) => {
    setSelected(index);
    setError("");
  };

  const byKey = new Map(fields.map(field => [field.key, field]));
  const context: Answers = {
    value: key => byKey.get(key) ?? NO_ANSWER,
    disabled: true,
    onChange: () => {},
    review: key => ({ isCorrect: byKey.get(key)?.isCorrect ?? null, accepted: solution?.fields[key]?.accepted ?? [] }),
  };
  const awarded = group?.tasks.reduce((sum, field) => sum + (field.awarded ?? 0), 0) ?? 0;
  const points = group?.tasks.reduce((sum, field) => sum + (field.points ?? 0), 0) ?? 0;
  const codeFields = group?.tasks.filter(field => field.kind === "code") ?? [];

  return (
    <div className="attempt-results exam-set">
      <header className="attempt-results-header">
        <p className="attempt-bar-kicker">
          {attemptStatusLabel(attempt.status)}
          {attempt.finishedAt && ` · ${new Date(attempt.finishedAt).toLocaleString("nb-NO", { dateStyle: "medium", timeStyle: "short" })}`}
        </p>
        <h1>{attempt.examTitle}</h1>
      </header>

      <section className="attempt-summary" aria-label="Oppsummering">
        <span className="attempt-chip"><span>Automatisk rettet</span><strong>{formatPoints(score.auto)} av {formatPoints(score.autoMax)} poeng</strong></span>
        {score.codeCount > 0 && (
          <span className="attempt-chip"><span>Kode, egenvurdert</span><strong>{formatPoints(score.code)} av {formatPoints(score.codeMax)} poeng</strong></span>
        )}
        <span className="attempt-chip"><span>Samlet</span><strong>{formatPoints(score.auto + score.code)} av {formatPoints(score.autoMax + score.codeMax)} poeng</strong></span>
        <p className="attempt-muted attempt-note">
          {score.codeAssessed < score.codeCount
            ? `Du har vurdert ${score.codeAssessed} av ${score.codeCount} kodeoppgaver. Samlet poengsum er ikke ferdig før alle er vurdert.`
            : "Det beregnes ingen karakter."}
        </p>
      </section>

      {error && <Alert>{error}</Alert>}

      <div className="attempt-review">
        <ol className="attempt-review-list" aria-label="Oppgaver">
          {groups.map((item, index) => {
            const tone = toneOf(item.tasks);
            return (
              <li key={item.key}>
                <button type="button" className={`tone-${tone}${index === selected ? " is-current" : ""}`} aria-current={index === selected ? "step" : undefined}
                  aria-label={`${item.label}, ${TONE_LABELS[tone]}`} onClick={() => go(index)}>
                  {item.label.replace(/^Oppgave\s*/i, "")}
                </button>
              </li>
            );
          })}
        </ol>

        {group && task && (
          <article className="attempt-review-card" aria-label={group.label}>
            <div className="attempt-pager">
              <Button variant="quiet" size="small" onClick={() => go(selected - 1)} disabled={selected === 0}>← Forrige</Button>
              <span className="attempt-pager-position">Oppgave {selected + 1} av {groups.length}</span>
              <Button variant="quiet" size="small" onClick={() => go(selected + 1)} disabled={selected >= groups.length - 1}>Neste →</Button>
            </div>
            <section className="attempt-review-block">
              <h2>{task.label} {task.title}</h2>
              <p className="attempt-muted exam-points">
                {codeFields.length > 0 && codeFields.every(field => field.awarded === null) ? "Ikke vurdert ennå"
                  : `${formatPoints(awarded)} av ${formatPoints(points)} poeng`}
              </p>
              {section && <SharedSection key={section.key} section={section} open={false} />}
              <AnswersContext value={context}><Blocks blocks={task.content.blocks} /></AnswersContext>
            </section>
            {solution ? (
              <>
                {codeFields.map(field => (
                  <Criteria key={field.key} task={field} criteria={solution.fields[field.key].criteria} onChange={met => void assess(field, met)} />
                ))}
                <Solution solution={solution.solution} />
              </>
            ) : !error && <p className="attempt-muted" role="status">Laster løsningsforslaget…</p>}
          </article>
        )}
      </div>
    </div>
  );
}
