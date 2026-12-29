// Det flytende vinduet. På brede skjermer kan det flyttes og endres i størrelse. På mobil er det et panel nederst
// med justerbar høyde. Det er ikke en dialog: forelesningen bak kan rulles og brukes som vanlig.
import {
  useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore,
  type CSSProperties, type KeyboardEvent, type PointerEvent as ReactPointerEvent,
} from "react";
import { ChevronUp, GripVertical, Minus, X } from "lucide-react";
import { IconButton } from "../ui/Button/Button";
import type { CodeEditorLanguage } from "../../subjects/types";
import { CODE_LANGUAGES } from "./languages";
import { closeCodeWindow, minimizeCodeWindow, openCodeWindow, useCodeWindow } from "./codeWindowStore";
import { CodeWorkspace } from "./CodeWorkspace";
import { useCodeRun } from "./useCodeRun";
import { clampRect, defaultRect, moveRect, readRect, resizeRect, type Edge, type Rect, type Viewport } from "./windowGeometry";
import "./CodeWindow.css";

const RECT_KEY = "teorem:code-editor:window";
const SHEET_QUERY = "(max-width: 600px), (max-height: 500px)";
const SHEET_MIN = 280;
const STEP = 24;
const EDGES: readonly Edge[] = ["n", "s", "e", "w", "ne", "nw", "sw"];
const ARROWS: Record<string, readonly [number, number]> = {
  ArrowLeft: [-STEP, 0], ArrowRight: [STEP, 0], ArrowUp: [0, -STEP], ArrowDown: [0, STEP],
};

type Screen = Viewport & { sheet: boolean; /* Høyden tastaturet dekker nederst. */ keyboard: number };

// Skjermen som en tekst, så React bare tegner på nytt når noe har endret seg.
function screenSnapshot(): string {
  const visual = window.visualViewport;
  const keyboard = visual ? Math.max(0, Math.round(window.innerHeight - visual.height - visual.offsetTop)) : 0;
  const top = document.querySelector<HTMLElement>(".app-topbar")?.offsetHeight ?? 0;
  const sheet = window.matchMedia(SHEET_QUERY).matches;
  return JSON.stringify({ width: document.documentElement.clientWidth, height: window.innerHeight, top, sheet, keyboard });
}

function subscribeToScreen(listener: () => void) {
  window.addEventListener("resize", listener);
  window.visualViewport?.addEventListener("resize", listener);
  window.visualViewport?.addEventListener("scroll", listener);
  return () => {
    window.removeEventListener("resize", listener);
    window.visualViewport?.removeEventListener("resize", listener);
    window.visualViewport?.removeEventListener("scroll", listener);
  };
}

/** Følger pekeren til den slippes. Fanger pekeren, så draget fortsetter også utenfor vinduet. */
function drag(event: ReactPointerEvent<HTMLElement>, onMove: (dx: number, dy: number) => void, onEnd?: () => void) {
  if (event.button !== 0) return;
  event.preventDefault();
  const element = event.currentTarget;
  const { clientX, clientY, pointerId } = event;
  element.setPointerCapture(pointerId);
  const move = (next: PointerEvent) => onMove(next.clientX - clientX, next.clientY - clientY);
  const end = () => {
    element.removeEventListener("pointermove", move);
    element.removeEventListener("pointerup", end);
    element.removeEventListener("pointercancel", end);
    onEnd?.();
  };
  element.addEventListener("pointermove", move);
  element.addEventListener("pointerup", end);
  element.addEventListener("pointercancel", end);
}

export function CodeWindow({ userId, subjectId, language: languageId }: {
  userId: string;
  subjectId: string;
  language: CodeEditorLanguage;
}) {
  const language = CODE_LANGUAGES[languageId];
  const { minimized } = useCodeWindow();
  const run = useCodeRun(language);
  const snapshot = useSyncExternalStore(subscribeToScreen, screenSnapshot, screenSnapshot);
  const screen = useMemo(() => JSON.parse(snapshot) as Screen, [snapshot]);
  const [preferred, setPreferred] = useState<Rect>(() => readRect(window.localStorage, RECT_KEY) ?? defaultRect(screen));
  const [sheetPreferred, setSheetPreferred] = useState<number | null>(null);
  const windowRef = useRef<HTMLElement>(null);
  const rect = clampRect(preferred, screen);
  const sheetMax = screen.keyboard ? screen.height - screen.keyboard - 8 : screen.height - screen.top;
  const sheetHeight = Math.min(Math.max(sheetPreferred ?? Math.round(screen.height * 0.6), SHEET_MIN), sheetMax);

  // Fokus flyttes til vinduet når det åpnes, uten å rulle forelesningen eller åpne tastaturet på mobil.
  useEffect(() => { windowRef.current?.focus({ preventScroll: true }); }, []);

  // Siden får luft nederst der editoren ligger fast, så alt innholdet, også «neste tema», kan rulles opp over den.
  // Det åpne vinduet på brede skjermer kan flyttes og trenger ingen luft.
  const covered = minimized ? 72 : screen.sheet ? sheetHeight : 0;
  useEffect(() => {
    if (!covered) return;
    document.body.style.paddingBottom = `${covered}px`;
    return () => { document.body.style.paddingBottom = ""; };
  }, [covered]);

  const keep = useCallback((next: Rect) => {
    setPreferred(next);
    try {
      window.localStorage.setItem(RECT_KEY, JSON.stringify(next));
    } catch {
      // Uten lagring huskes plasseringen bare så lenge vinduet er åpent.
    }
  }, []);

  const startMove = (event: ReactPointerEvent<HTMLElement>) => {
    if ((event.target as Element).closest("[data-no-drag]")) return;
    if (screen.sheet) {
      drag(event, (_, dy) => setSheetPreferred(sheetHeight - dy));
      return;
    }
    let last = rect;
    drag(event, (dx, dy) => { last = moveRect(rect, dx, dy, screen); setPreferred(last); }, () => keep(last));
  };

  const startResize = (edge: Edge) => (event: ReactPointerEvent<HTMLElement>) => {
    let last = rect;
    drag(event, (dx, dy) => { last = resizeRect(rect, edge, dx, dy, screen); setPreferred(last); }, () => keep(last));
  };

  const moveWithKeys = (event: KeyboardEvent) => {
    const step = ARROWS[event.key];
    if (!step) return;
    event.preventDefault();
    if (screen.sheet) setSheetPreferred(sheetHeight - step[1]);
    else keep(moveRect(rect, step[0], step[1], screen));
  };

  const resizeWithKeys = (event: KeyboardEvent) => {
    const step = ARROWS[event.key];
    if (!step) return;
    event.preventDefault();
    keep(resizeRect(rect, "se", step[0], step[1], screen));
  };

  const style: CSSProperties | undefined = minimized ? undefined
    : screen.sheet ? { height: sheetHeight, bottom: screen.keyboard }
    : { left: rect.x, top: rect.y, width: rect.width, height: rect.height };
  const className = [
    "code-window",
    screen.sheet && "is-sheet",
    screen.keyboard > 0 && "is-keyboard",
    minimized && "is-minimized",
  ].filter(Boolean).join(" ");
  const status = run.phase === "venter" ? "Venter på svar" : run.phase ? "Kjører …" : `${language.label} · ${language.fileName}`;

  return (
    <section ref={windowRef} className={className} style={style} aria-label="Kodeeditor" tabIndex={-1}>
      <header className="code-window-header" onPointerDown={minimized ? undefined : startMove}>
        {!minimized && (
          <IconButton label={screen.sheet ? "Endre høyden med piltastene" : "Flytt vinduet med piltastene"}
            className="code-window-grip" onKeyDown={moveWithKeys}>
            <GripVertical size={16} aria-hidden="true" />
          </IconButton>
        )}
        <div className="code-window-title">
          <strong>Kodeeditor</strong>
          <span>{status}</span>
        </div>
        {minimized ? (
          <IconButton label="Vis kodeeditoren" data-no-drag onClick={openCodeWindow}>
            <ChevronUp size={18} aria-hidden="true" />
          </IconButton>
        ) : (
          <IconButton label="Minimer" data-no-drag onClick={minimizeCodeWindow}>
            <Minus size={18} aria-hidden="true" />
          </IconButton>
        )}
        <IconButton label="Lukk kodeeditoren" data-no-drag onClick={closeCodeWindow}>
          <X size={18} aria-hidden="true" />
        </IconButton>
      </header>

      {/* Skjult, ikke fjernet, når vinduet er minimert: koden og kjøringen fortsetter. */}
      <div className="code-window-content" hidden={minimized}>
        <CodeWorkspace userId={userId} subjectId={subjectId} languageId={languageId} language={language} run={run} />
      </div>

      {!minimized && !screen.sheet && (
        <>
          {EDGES.map(edge => (
            <div key={edge} className={`code-window-edge is-${edge}`} aria-hidden="true" onPointerDown={startResize(edge)} />
          ))}
          <button type="button" className="code-window-edge is-se" aria-label="Endre størrelsen med piltastene"
            title="Endre størrelsen" onPointerDown={startResize("se")} onKeyDown={resizeWithKeys} />
        </>
      )}
    </section>
  );
}
