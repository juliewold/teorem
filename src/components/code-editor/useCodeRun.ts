// Kjøringen i editorvinduet: fase, utskrift og resultat. Tolken lever så lenge vinduet er åpent.
import { useCallback, useEffect, useRef, useState } from "react";
import type { CodeLanguageDefinition, CodeSession, RunPhase, RunResult } from "./types";

// Utskriften tegnes i bolker, så en løkke som skriver mye, ikke tegner siden på nytt for hver linje.
const OUTPUT_DELAY_MS = 30;

export function useCodeRun(language: CodeLanguageDefinition) {
  const [phase, setPhase] = useState<RunPhase | null>(null);
  const [output, setOutput] = useState("");
  const [result, setResult] = useState<RunResult | null>(null);
  const [started, setStarted] = useState(false);
  const session = useRef<CodeSession | null>(null);
  const waiting = useRef("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // Bare den siste kjøringen får skrive. En kjøring som ble avbrutt av en ny, sier ikke fra.
  const latest = useRef(0);

  const flush = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = undefined;
    const text = waiting.current;
    waiting.current = "";
    if (text) setOutput(value => value + text);
  }, []);

  useEffect(() => () => {
    clearTimeout(timer.current);
    session.current?.dispose();
  }, []);

  const run = useCallback(async (code: string, inputs: readonly string[]) => {
    const own = ++latest.current;
    session.current ??= language.createSession();
    waiting.current = "";
    setOutput("");
    setResult(null);
    setStarted(true);
    const outcome = await session.current.run(code, inputs, {
      phase: next => {
        if (own !== latest.current) return;
        // Ledeteksten til input() skal være synlig før feltet kommer.
        if (next === "venter") flush();
        setPhase(next);
      },
      output: text => {
        if (own !== latest.current) return;
        waiting.current += text;
        timer.current ??= setTimeout(flush, OUTPUT_DELAY_MS);
      },
    });
    if (own !== latest.current) return;
    flush();
    setPhase(null);
    setResult(outcome);
  }, [flush, language]);

  return {
    phase,
    output,
    result,
    /** Sant når noe er kjørt, slik at terminalen skal vises. */
    started,
    run,
    stop: useCallback(() => session.current?.stop(), []),
    answer: useCallback((text: string) => session.current?.answer(text), []),
    clear: useCallback(() => { setOutput(""); setResult(null); setStarted(false); }, []),
  };
}

export type CodeRun = ReturnType<typeof useCodeRun>;
