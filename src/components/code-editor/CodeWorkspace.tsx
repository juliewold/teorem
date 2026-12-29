// Innholdet i editorvinduet: kodefeltet, knappene og terminalen. Kodefeltet er det samme som i kodeoppgavene
// og på eksamen.
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Eraser, Play, Square } from "lucide-react";
import { CodeEditor } from "../exams/examSet/CodeEditor";
import "../exams/examSet/examSet.css";
import { Button } from "../ui/Button/Button";
import { Field } from "../ui/Field/Field";
import { readWork, workKey, writeWork } from "./codeStorage";
import { TIDSGRENSE_KJORING_MS } from "./python/pythonSession";
import type { CodeLanguageDefinition, RunResult } from "./types";
import type { CodeRun } from "./useCodeRun";

const SAVE_DELAY_MS = 300;
const HINT = "Tab gir innrykk. Trykk Esc og så Tab for å gå videre. Ctrl eller ⌘ + Enter kjører koden.";

const MESSAGES: Record<Exclude<RunResult["status"], "ferdig">, string> = {
  stoppet: "Stoppet.",
  tidsgrense: `Koden kjørte i mer enn ${TIDSGRENSE_KJORING_MS / 1000} sekunder og ble stoppet. Har den en løkke som aldri blir ferdig?`,
  utskriftsgrense: "Koden skrev ut for mye og ble stoppet. Sjekk om en løkke aldri blir ferdig.",
  lastefeil: "Python kunne ikke lastes. Sjekk nettforbindelsen og prøv igjen.",
  forlang: "Koden er for lang til å kjøres.",
  krasj: "Python stoppet uventet. Det skjer for eksempel ved svært dyp rekursjon eller når minnet er fullt.",
};

type Props = {
  userId: string;
  subjectId: string;
  languageId: string;
  language: CodeLanguageDefinition;
  run: CodeRun;
};

export function CodeWorkspace({ userId, subjectId, languageId, language, run }: Props) {
  const key = workKey(userId, subjectId, languageId);
  const [work, setWork] = useState(() => readWork(window.localStorage, key) ?? { code: language.starter, inputs: "" });
  const [saveFailed, setSaveFailed] = useState(false);
  // Det som ikke er lagret ennå.
  const unsaved = useRef<typeof work | null>(null);
  const waitsForInput = language.canWaitForInput();
  const running = run.phase !== null;

  useEffect(() => {
    const save = () => {
      if (!unsaved.current) return;
      const ok = writeWork(window.localStorage, key, unsaved.current);
      unsaved.current = null;
      setSaveFailed(!ok);
    };
    const timer = setTimeout(save, SAVE_DELAY_MS);
    window.addEventListener("pagehide", save);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pagehide", save);
    };
  }, [key, work]);
  // Lukkes vinduet før ventetiden er ute, lagres det her.
  useEffect(() => () => {
    if (unsaved.current) writeWork(window.localStorage, key, unsaved.current);
  }, [key]);

  const change = (next: Partial<typeof work>) => {
    const value = { ...work, ...next };
    unsaved.current = value;
    setWork(value);
  };

  const start = () => void run.run(work.code, waitsForInput || !work.inputs ? [] : work.inputs.split("\n"));

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Enter" || !(event.metaKey || event.ctrlKey) || running) return;
    event.preventDefault();
    start();
  };

  return (
    <div className="code-window-body exam-set" onKeyDown={onKeyDown}>
      <div className="code-window-editor">
        <CodeEditor label={`${language.label}-kode`} value={work.code} disabled={false} onChange={code => change({ code })}
          hint={HINT} highlight={language.Highlight} />
      </div>

      {!waitsForInput && (
        <Field className="code-window-inputs" label="Svar til input()"
          hint="Nettleseren din kan ikke stoppe koden og vente. Skriv svarene her før du kjører, ett per linje.">
          <textarea rows={2} value={work.inputs} spellCheck={false} autoCapitalize="off" autoCorrect="off"
            onChange={event => change({ inputs: event.target.value })} />
        </Field>
      )}

      <div className="code-window-actions">
        {running ? (
          <Button key="stop" variant="quiet" size="small" onClick={run.stop}>
            <Square aria-hidden="true" />Stopp
          </Button>
        ) : (
          <Button key="run" variant="primary" size="small" onClick={start}>
            <Play aria-hidden="true" />Kjør
          </Button>
        )}
        {run.started && !running && (
          <Button variant="quiet" size="small" onClick={run.clear}>
            <Eraser aria-hidden="true" />Tøm
          </Button>
        )}
        <span className="code-window-status" role="status">
          {run.phase === "laster" ? "Laster Python …" : run.phase === "kjorer" ? "Kjører …" : run.phase === "venter" ? "Venter på svar" : ""}
        </span>
      </div>
      {saveFailed && <p className="code-window-note" role="alert">Koden kan ikke lagres i denne nettleseren.</p>}

      {run.started && <Terminal language={language} run={run} />}
    </div>
  );
}

function Terminal({ language, run }: { language: CodeLanguageDefinition; run: CodeRun }) {
  const scroller = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  // Terminalen følger ny tekst så lenge brukeren ikke har rullet oppover.
  const atBottom = useRef(true);
  const [answer, setAnswer] = useState("");
  const { result } = run;
  const error = result?.status === "ferdig" ? result.feil : null;

  useEffect(() => {
    const element = scroller.current;
    if (element && atBottom.current) element.scrollTop = element.scrollHeight;
  }, [run.output, result, run.phase]);

  useEffect(() => {
    if (run.phase !== "venter") return;
    atBottom.current = true;
    field.current?.focus({ preventScroll: true });
  }, [run.phase]);

  const send = (event: FormEvent) => {
    event.preventDefault();
    run.answer(answer);
    setAnswer("");
  };

  return (
    <div className="code-terminal" ref={scroller} onScroll={event => {
      const element = event.currentTarget;
      atBottom.current = element.scrollHeight - element.scrollTop - element.clientHeight < 24;
    }}>
      <pre role="log" aria-label="Terminal">{run.output}</pre>

      {run.phase === "venter" && (
        <form className="code-terminal-form" onSubmit={send}>
          <input ref={field} value={answer} aria-label="Svar til input()" spellCheck={false} autoCapitalize="off"
            autoCorrect="off" autoComplete="off" enterKeyHint="send" onChange={event => setAnswer(event.target.value)} />
          <Button type="submit" variant="primary" size="small">Send</Button>
        </form>
      )}

      {error && (
        <div className="code-terminal-error">
          <pre>{error.sporing}</pre>
          <p>{error.linje != null && <strong>Linje {error.linje}: </strong>}{language.explain(error)}</p>
        </div>
      )}
      {result?.status === "ferdig" && !error && <p className="code-terminal-note">Programmet er ferdig.</p>}
      {result && result.status !== "ferdig" && <p className="code-terminal-note">{MESSAGES[result.status]}</p>}
    </div>
  );
}
