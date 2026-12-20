// Plays finished sessions through the real components and checks the summary. Ratings go to a fake store, so no
// database is called and no real progress changes. Open /tests/flashcard-summary.html with the dev server running.
// Add ?show=<scenario> to keep one scenario on screen after it has been played, for a visual check.
import "../src/pages/flashcards/FlashcardsPage/FlashcardsPage.css";

import { useState, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";

import { FlashcardDrill } from "../src/components/flashcards/FlashcardDrill/FlashcardDrill";
import { FlashcardPractice } from "../src/components/flashcards/FlashcardPractice/FlashcardPractice";
import type { FlashcardRatingStore } from "../src/hooks/useFlashcardRating";
import type { DrillMode, DrillUnit } from "../src/services/study/flashcardDrill";
import type { FlashcardLevel, FlashcardProgress } from "../src/services/study/flashcardProgressService";
import type { DatabaseFlashcard } from "../src/services/study/flashcardsService";

type Progress = Map<string, FlashcardProgress>;
type OnProgressChange = (flashcardId: string, next: FlashcardProgress | null) => void;

const card = (
  id: string,
  subjectId: string,
  question: string,
  answer: string,
  distractors: string[],
  multipleChoice = true,
) => ({
  id,
  subjectId,
  topicId: "topic",
  topicName: "Tema",
  subtopicId: "subtopic",
  subtopicName: "Undertema",
  slug: `card-${id}`,
  question,
  answer,
  examTask: null,
  questionImagePath: null,
  answerImagePath: null,
  explanation: `Forklaring for ${id}.`,
  figureKey: null,
  multipleChoice,
  distractors,
}) as unknown as DatabaseFlashcard;

// Drill: two running times of one algorithm, and one theory card.
const A = card("card-a", "tdt4120", "Spørsmål A", "Svar A", ["A1", "A2", "A3"]);
const B = card("card-b", "tdt4120", "Spørsmål B", "Svar B", ["B1", "B2", "B3"]);
const C = card("card-c", "tdt4120", "Teorispørsmål C", "Svar C", ["C1", "C2", "C3"]);
// Typed answers of running times are graded as asymptotic notation, so these have Θ answers.
const AT = card("card-a", "tdt4120", "Kjøretid A", "$\\Theta(n)$", ["$\\Theta(1)$", "$\\Theta(n^2)$", "$\\Theta(\\lg n)$"]);
const BT = card("card-b", "tdt4120", "Kjøretid B", "$\\Theta(n^2)$", ["$\\Theta(1)$", "$\\Theta(n)$", "$\\Theta(\\lg n)$"]);
const drillUnits = (asymptotic = false): DrillUnit<DatabaseFlashcard>[] => [
  {
    kind: "runtime",
    key: "group-x",
    title: "Testalgoritme",
    items: asymptotic ? [{ label: "Verste tilfelle", card: AT }, { label: "Beste tilfelle", card: BT }] : [{ label: "Verste tilfelle", card: A }, { label: "Beste tilfelle", card: B }],
  },
  { kind: "theory", key: "theory-c", card: C },
];

// Practice (TDT4160): two multiple-choice cards and two flip cards.
const X = card("card-x", "tdt4160", "Spørsmål X", "Svar X", ["X1", "X2", "X3"]);
const Y = card("card-y", "tdt4160", "Spørsmål Y", "Svar Y", ["Y1", "Y2", "Y3"]);
const Z = card("card-z", "tdt4160", "Flippkort Z", "Svar Z", [], false);
const W = card("card-w", "tdt4160", "Flippkort W", "Svar W", [], false);

const results: string[] = [];
const check = (name: string, condition: unknown, detail = "") => {
  results.push(`${condition ? "PASS" : "FAIL"}  ${name}${condition ? "" : `  (${detail})`}`);
};
const wait = (ms = 40) => new Promise((resolve) => setTimeout(resolve, ms));

const ratingStore: FlashcardRatingStore = {
  setLevel: async () => {},
  clearLevel: async () => {},
};

type Mounted = { container: HTMLElement; root: Root; unmount: () => void };

type Build = (progress: Progress, onProgressChange: OnProgressChange) => ReactNode;

// Holds the progress like the page does, so ratings show their colour and the summary reads the new levels.
const mountWith = (build: Build): Mounted => {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  const Host = () => {
    const [progress, setProgress] = useState<Progress>(() => new Map());
    const onProgressChange: OnProgressChange = (flashcardId, next) => {
      setProgress((current) => {
        const updated = new Map(current);
        if (next) updated.set(flashcardId, next);
        else updated.delete(flashcardId);
        return updated;
      });
    };
    return <>{build(progress, onProgressChange)}</>;
  };
  root.render(<Host />);
  return { container, root, unmount: () => { root.unmount(); container.remove(); } };
};

const mountDrill = (mode: DrillMode, asymptotic = false): Mounted =>
  mountWith((progress, onProgressChange) => (
    <FlashcardDrill
      title="Test"
      units={drillUnits(asymptotic)}
      mode={mode}
      progress={progress}
      onProgressChange={onProgressChange}
      onExit={() => {}}
      ratingStore={ratingStore}
    />
  ));

const mountPractice = (flashcards: DatabaseFlashcard[]): Mounted =>
  mountWith((progress, onProgressChange) => (
    <FlashcardPractice
      title="Test"
      flashcards={flashcards}
      progress={progress}
      onProgressChange={onProgressChange}
      onExit={() => {}}
      ratingStore={ratingStore}
    />
  ));

// Every step has its own hidden controls. Only the visible step is used, as a learner sees it.
const visibleSlot = (container: HTMLElement) => container.querySelector<HTMLElement>(".flashcard-practice-slot:not([hidden])") as HTMLElement;
const controls = (container: HTMLElement) => visibleSlot(container).querySelector<HTMLElement>(".flashcard-practice-controls") as HTMLElement;
const buttonIn = (scope: ParentNode, text: string) =>
  [...scope.querySelectorAll<HTMLButtonElement>("button")].find((button) => button.textContent?.trim() === text) ?? null;

const choose = (container: HTMLElement, option: string) => buttonIn(visibleSlot(container), option)?.click();
const rate = (container: HTMLElement, level: FlashcardLevel) =>
  buttonIn(controls(container), { red: "Kan dårlig", yellow: "Usikker", green: "Kan godt" }[level])?.click();
const turn = (container: HTMLElement) => visibleSlot(container).querySelector<HTMLElement>("[role='button']")?.click();
const checkTyped = (container: HTMLElement) => buttonIn(controls(container), "Sjekk svar")?.click();
const typeInto = (container: HTMLElement, text: string) => {
  const input = visibleSlot(container).querySelector<HTMLInputElement>("input.drill-input");
  if (!input) throw new Error("no typing field in the visible step");
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(input, text);
  input.dispatchEvent(new Event("input", { bubbles: true }));
};
// Moves on. The last step's button says "Se resultat", the others "Neste →".
const next = (container: HTMLElement) => {
  const button = buttonIn(controls(container), "Neste →") ?? buttonIn(controls(container), "Se resultat");
  button?.click();
};

type Summary = {
  title: string;
  count: string;
  figures: Record<string, number>;
  note: string | null;
  repeat: string | null;
  exitVisible: boolean;
};

const summaryOf = (container: HTMLElement): Summary | null => {
  const section = container.querySelector<HTMLElement>(".flashcard-summary");
  if (!section) return null;
  const figures = Object.fromEntries(
    [...section.querySelectorAll(".flashcard-summary-figure")].map((figure) => [
      figure.querySelector("span")?.textContent ?? "",
      Number(figure.querySelector("strong")?.textContent),
    ]),
  );
  return {
    title: section.querySelector("h2")?.textContent ?? "",
    count: section.querySelector(".flashcard-summary-count")?.textContent ?? "",
    figures,
    note: section.querySelector(".flashcard-summary-note")?.textContent ?? null,
    repeat: section.querySelector(".flashcard-primary-button")?.textContent?.trim() ?? null,
    exitVisible: container.querySelector(".flashcard-end-practice") !== null,
  };
};

const expectFigures = (name: string, actual: Record<string, number>, expected: Record<string, number>) => {
  const mismatch = Object.entries(expected).find(([label, value]) => actual[label] !== value);
  check(name, !mismatch, mismatch ? `${mismatch[0]}: ${JSON.stringify(actual)}` : "");
};

type Scenario = {
  name: string;
  mount: () => Mounted;
  play: (container: HTMLElement) => Promise<void>;
  verify: (summary: Summary, container: HTMLElement) => void;
};

const scenarios: Scenario[] = [
  {
    name: "drill-choice-all-correct",
    mount: () => mountDrill("choice"),
    play: async (c) => {
      choose(c, "Svar A"); await wait(); next(c); await wait();
      choose(c, "Svar B"); await wait(); next(c); await wait();
      choose(c, "Svar C"); await wait(); next(c); await wait();
    },
    verify: (s) => {
      check("all-correct: heading shows the session is complete", s.title === "Øving fullført!", s.title);
      check("all-correct: counts the 3 tasks", s.count === "3 oppgaver gjennomgått", s.count);
      expectFigures("all-correct: right, wrong, unanswered", s.figures, { Riktige: 3, Feil: 0, Ubesvarte: 0 });
      check("all-correct: 100 % of answered", s.note === "100 % riktige av besvarte", s.note ?? "");
      check("all-correct: no repetition when nothing is wrong", s.repeat === null, s.repeat ?? "");
      check("all-correct: exit button is gone", s.exitVisible === false);
    },
  },
  {
    name: "drill-choice-wrong-and-unanswered",
    mount: () => mountDrill("choice"),
    play: async (c) => {
      choose(c, "A1"); await wait(); next(c); await wait();
      next(c); await wait();
      choose(c, "Svar C"); await wait(); next(c); await wait();
    },
    verify: (s) => {
      expectFigures("wrong-and-unanswered: right, wrong, unanswered", s.figures, { Riktige: 1, Feil: 1, Ubesvarte: 1 });
      check("wrong-and-unanswered: 50 % of answered", s.note === "50 % riktige av besvarte", s.note ?? "");
      check("wrong-and-unanswered: repeats the whole algorithm, 2 tasks", s.repeat === "Øv på feilene (2 oppgaver)", s.repeat ?? "");
    },
  },
  {
    name: "drill-choice-none-answered",
    mount: () => mountDrill("choice"),
    play: async (c) => {
      next(c); await wait(); next(c); await wait(); next(c); await wait();
    },
    verify: (s) => {
      expectFigures("none-answered: all unanswered", s.figures, { Riktige: 0, Feil: 0, Ubesvarte: 3 });
      check("none-answered: says there are no answered tasks", s.note === "Ingen besvarte oppgaver", s.note ?? "");
      check("none-answered: unanswered tasks are not repeated", s.repeat === null, s.repeat ?? "");
    },
  },
  {
    name: "drill-typed-mixed",
    mount: () => mountDrill("typed", true),
    play: async (c) => {
      typeInto(c, "Θ(n)"); await wait(); checkTyped(c); await wait(); next(c); await wait();
      typeInto(c, "Θ(1)"); await wait(); checkTyped(c); await wait(); next(c); await wait();
      choose(c, "C1"); await wait(); next(c); await wait();
    },
    verify: (s) => {
      expectFigures("typed: right, wrong, unanswered", s.figures, { Riktige: 1, Feil: 2, Ubesvarte: 0 });
      check("typed: 33 % of answered", s.note === "33 % riktige av besvarte", s.note ?? "");
      check("typed: repeats the algorithm and the theory card, 3 tasks", s.repeat === "Øv på feilene (3 oppgaver)", s.repeat ?? "");
    },
  },
  {
    name: "drill-flip-rated",
    mount: () => mountDrill("flip"),
    play: async (c) => {
      turn(c); await wait(); rate(c, "red"); await wait(); next(c); await wait();
      turn(c); await wait(); rate(c, "green"); await wait(); next(c); await wait();
      next(c); await wait();
    },
    verify: (s) => {
      check("flip-rated: no answer counts for flip cards", !("Riktige" in s.figures), JSON.stringify(s.figures));
      expectFigures("flip-rated: ratings", s.figures, { "Kan dårlig": 1, Usikker: 0, "Kan godt": 1, "Ikke vurdert": 1 });
      check("flip-rated: no percent for flip cards", s.note === null, s.note ?? "");
      check("flip-rated: repeats the rated-red algorithm, 2 tasks", s.repeat === "Øv på de usikre (2 oppgaver)", s.repeat ?? "");
    },
  },
  {
    name: "drill-flip-unrated",
    mount: () => mountDrill("flip"),
    play: async (c) => {
      next(c); await wait(); next(c); await wait(); next(c); await wait();
    },
    verify: (s) => {
      expectFigures("flip-unrated: all not rated", s.figures, { "Kan dårlig": 0, Usikker: 0, "Kan godt": 0, "Ikke vurdert": 3 });
      check("flip-unrated: no repetition without red or yellow", s.repeat === null, s.repeat ?? "");
    },
  },
  {
    name: "practice-mixed",
    mount: () => mountPractice([X, Y, Z, W]),
    play: async (c) => {
      choose(c, "Svar X"); await wait(); next(c); await wait();
      choose(c, "Y1"); await wait(); next(c); await wait();
      rate(c, "yellow"); await wait(); next(c); await wait();
      next(c); await wait();
    },
    verify: (s) => {
      check("practice: heading", s.title === "Øving fullført!", s.title);
      check("practice: counts 4 cards", s.count === "4 oppgaver gjennomgått", s.count);
      expectFigures("practice: answered cards", s.figures, { Riktige: 1, Feil: 1, Ubesvarte: 0 });
      expectFigures("practice: rated flip cards", s.figures, { "Kan dårlig": 0, Usikker: 1, "Kan godt": 0, "Ikke vurdert": 1 });
      check("practice: 50 % of answered", s.note === "50 % riktige av besvarte", s.note ?? "");
      check("practice: no repetition button in practice", s.repeat === null, s.repeat ?? "");
      check("practice: exit button is gone", s.exitVisible === false);
    },
  },
];

const showName = new URLSearchParams(window.location.search).get("show");

const main = async () => {
  for (const scenario of scenarios) {
    if (showName && showName !== scenario.name) continue;
    let mounted: Mounted | null = null;
    try {
      mounted = scenario.mount();
      await wait(80);
      await scenario.play(mounted.container);
      await wait(80);
      const summary = summaryOf(mounted.container);
      if (!summary) {
        check(`${scenario.name}: summary is shown`, false, "no summary after the last step");
      } else {
        scenario.verify(summary, mounted.container);
      }
    } catch (error) {
      check(scenario.name, false, error instanceof Error ? error.message : String(error));
    } finally {
      if (!showName) mounted?.unmount();
    }
  }
  const output = results.join("\n") + `\n\n${results.filter((line) => line.startsWith("PASS")).length} av ${results.length} tester bestått.`;
  const pre = document.getElementById("results");
  if (pre) pre.textContent = output;
  (window as unknown as { __summaryResults: string }).__summaryResults = output;
};

void main();
