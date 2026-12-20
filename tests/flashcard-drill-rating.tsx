// Component tests for rating running times in the drill. The ratings go to a fake store, so no database
// is called and no real progress changes. Open /tests/flashcard-drill-rating.html with the dev server running.
import { useState } from "react";
import { createRoot, type Root } from "react-dom/client";

import { FlashcardDrill } from "../src/components/flashcards/FlashcardDrill/FlashcardDrill";
import type { FlashcardRatingStore } from "../src/hooks/useFlashcardRating";
import type { DrillMode, DrillUnit } from "../src/services/study/flashcardDrill";
import type { FlashcardLevel, FlashcardProgress } from "../src/services/study/flashcardProgressService";
import type { DatabaseFlashcard } from "../src/services/study/flashcardsService";

type Write = { op: "set"; flashcardId: string; level: FlashcardLevel; currentLevel: FlashcardLevel | null } | { op: "clear"; flashcardId: string };

const card = (id: string, question: string, answer: string, distractors: string[]) => ({
  id,
  subjectId: "tdt4120",
  topicId: "topic",
  topicName: "Tema",
  subtopicId: "subtopic",
  subtopicName: "Undertema",
  slug: `runtime-${id}`,
  question,
  answer,
  examTask: null,
  questionImagePath: null,
  answerImagePath: null,
  explanation: `Forklaring for ${id}.`,
  figureKey: null,
  multipleChoice: true,
  distractors,
}) as unknown as DatabaseFlashcard;

// Two running times of one algorithm, and one theory card. The same cards are used in every test.
const A = card("card-a", "Spørsmål A", "Svar A", ["A1", "A2", "A3"]);
const B = card("card-b", "Spørsmål B", "Svar B", ["B1", "B2", "B3"]);
const C = card("card-c", "Teorispørsmål C", "Svar C", ["C1", "C2", "C3"]);
const units = (): DrillUnit<DatabaseFlashcard>[] => [
  { kind: "runtime", key: "group-x", title: "Testalgoritme", items: [{ label: "Verste tilfelle", card: A }, { label: "Beste tilfelle", card: B }] },
  { kind: "theory", key: "theory-c", card: C },
];

const results: string[] = [];
const check = (name: string, condition: unknown, detail = "") => {
  results.push(`${condition ? "PASS" : "FAIL"}  ${name}${condition ? "" : `  (${detail})`}`);
};
const wait = (ms = 30) => new Promise((resolve) => setTimeout(resolve, ms));

type Mounted = { container: HTMLElement; root: Root; writes: Write[]; unmount: () => void };

// Mounts the drill with a fake rating store. Progress starts empty, like a new learner.
const mount = (mode: DrillMode, unitList: DrillUnit<DatabaseFlashcard>[] = units()): Mounted => {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  const writes: Write[] = [];

  const ratingStore: FlashcardRatingStore = {
    setLevel: async (flashcardId, level, currentLevel) => {
      writes.push({ op: "set", flashcardId, level, currentLevel });
    },
    clearLevel: async (flashcardId) => {
      writes.push({ op: "clear", flashcardId });
    },
  };

  const Harness = () => {
    const [progress, setProgress] = useState<Map<string, FlashcardProgress>>(() => new Map());
    return (
      <FlashcardDrill
        title="Test"
        units={unitList}
        mode={mode}
        progress={progress}
        onProgressChange={(flashcardId, next) => {
          setProgress((current) => {
            const updated = new Map(current);
            if (next) updated.set(flashcardId, next);
            else updated.delete(flashcardId);
            return updated;
          });
        }}
        onExit={() => {}}
        ratingStore={ratingStore}
      />
    );
  };

  root.render(<Harness />);
  return { container, root, writes, unmount: () => { root.unmount(); container.remove(); } };
};

const visibleCard = (container: HTMLElement) =>
  container.querySelector<HTMLElement>(".flashcard-practice-slot:not([hidden]) .drill-card");

const buttonIn = (container: HTMLElement, text: string, scope: ParentNode = container) =>
  [...scope.querySelectorAll<HTMLButtonElement>("button")].find((button) => button.textContent?.trim() === text) ?? null;

// Every step has its own hidden controls. Only the visible step's controls are used, as a learner sees them.
const visibleSlot = (container: HTMLElement) => container.querySelector<HTMLElement>(".flashcard-practice-slot:not([hidden])") as HTMLElement;
const controls = (container: HTMLElement) => visibleSlot(container).querySelector<HTMLElement>(".flashcard-practice-controls") as HTMLElement;
const ratingButton = (container: HTMLElement, level: FlashcardLevel) =>
  buttonIn(container, { red: "Kan dårlig", yellow: "Usikker", green: "Kan godt" }[level], controls(container));
const navigate = (container: HTMLElement, text: string) => buttonIn(container, text, controls(container))?.click();
const choose = (container: HTMLElement, option: string) => buttonIn(container, option, visibleCard(container) as HTMLElement)?.click();

const cardText = (container: HTMLElement) => visibleCard(container)?.textContent ?? "";
const level = (container: HTMLElement) => {
  const className = visibleCard(container)?.className ?? "";
  return (["red", "yellow", "green"] as const).find((value) => className.includes(`flashcard-card-${value}`)) ?? null;
};

const run = async (name: string, body: () => Promise<void>) => {
  try {
    await body();
  } catch (error) {
    check(name, false, error instanceof Error ? error.message : String(error));
  }
};

const main = async () => {
  await run("choosing an option does not rate the card", async () => {
    const { container, writes, unmount } = mount("choice");
    await wait();
    check("rating buttons are disabled before the sub-question is answered", ratingButton(container, "yellow")?.disabled === true);
    choose(container, "Svar A");
    await wait();
    check("choosing an option is an answer, not a rating", writes.length === 0, JSON.stringify(writes));
    check("rating buttons are enabled after the answer", ratingButton(container, "yellow")?.disabled === false);
    unmount();
  });

  await run("rating the visible running time writes that card only", async () => {
    const { container, writes, unmount } = mount("choice");
    await wait();
    choose(container, "Svar A");
    await wait();
    ratingButton(container, "yellow")?.click();
    await wait();
    check("one write for the rated card", writes.length === 1, JSON.stringify(writes));
    check("write goes to card A with the chosen level", writes[0]?.op === "set" && writes[0].flashcardId === "card-a" && writes[0].level === "yellow" && writes[0].currentLevel === null, JSON.stringify(writes));
    check("the card takes the colour of its rating", level(container) === "yellow", String(level(container)));
    unmount();
  });

  await run("moving to the next running time shows it unrated and writes nothing", async () => {
    const { container, writes, unmount } = mount("choice");
    await wait();
    choose(container, "Svar A");
    await wait();
    ratingButton(container, "yellow")?.click();
    await wait();
    navigate(container, "Neste →");
    await wait();
    check("the visible sub-question is B", cardText(container).includes("Spørsmål B"), cardText(container));
    check("header shows 2 av 2", visibleCard(container)?.querySelector(".drill-step-count")?.textContent === "2 av 2");
    check("B is unrated, so the card has no mastery colour", level(container) === null, String(level(container)));
    check("rating buttons are disabled for B until it is answered", ratingButton(container, "green")?.disabled === true);
    check("moving did not write anything extra", writes.length === 1, JSON.stringify(writes));
    unmount();
  });

  await run("rating B does not touch A", async () => {
    const { container, writes, unmount } = mount("choice");
    await wait();
    choose(container, "Svar A");
    await wait();
    ratingButton(container, "yellow")?.click();
    await wait();
    navigate(container, "Neste →");
    await wait();
    choose(container, "B1");
    await wait();
    ratingButton(container, "green")?.click();
    await wait();
    check("second write goes to card B", writes.length === 2 && writes[1]?.op === "set" && writes[1].flashcardId === "card-b" && writes[1].level === "green", JSON.stringify(writes));
    check("B takes its own colour", level(container) === "green", String(level(container)));
    navigate(container, "← Forrige");
    await wait();
    check("going back shows A with its answer", cardText(container).includes("Spørsmål A") && cardText(container).includes("✓ Riktig"), cardText(container).slice(0, 120));
    check("going back keeps A's colour", level(container) === "yellow", String(level(container)));
    check("going back keeps A's choices disabled", [...(visibleCard(container)?.querySelectorAll<HTMLButtonElement>(".flashcard-choice") ?? [])].every((button) => button.disabled));
    unmount();
  });

  await run("pressing the chosen rating again clears it", async () => {
    const { container, writes, unmount } = mount("choice");
    await wait();
    choose(container, "Svar A");
    await wait();
    ratingButton(container, "yellow")?.click();
    await wait();
    ratingButton(container, "yellow")?.click();
    await wait();
    check("the second press clears card A", writes.length === 2 && writes[1]?.op === "clear" && writes[1].flashcardId === "card-a", JSON.stringify(writes));
    check("A has no colour after clearing", level(container) === null, String(level(container)));
    unmount();
  });

  await run("theory card is rated as its own card", async () => {
    const { container, writes, unmount } = mount("choice");
    await wait();
    navigate(container, "Neste →");
    await wait();
    navigate(container, "Neste →");
    await wait();
    check("theory card has no grouped header", visibleCard(container)?.querySelector(".drill-step-header") === null);
    choose(container, "Svar C");
    await wait();
    ratingButton(container, "red")?.click();
    await wait();
    check("theory card writes card C", writes.length === 1 && writes[0]?.op === "set" && writes[0].flashcardId === "card-c" && writes[0].level === "red", JSON.stringify(writes));
    unmount();
  });

  await run("flip mode: turning the sub-question makes it ratable and rates it", async () => {
    const { container, writes, unmount } = mount("flip");
    await wait();
    check("no separate reveal button in flip mode", buttonIn(container, "Vis fasit") === null);
    check("rating buttons are disabled before turning", ratingButton(container, "red")?.disabled === true);
    visibleCard(container)?.click();
    await wait();
    check("the card turns on click", visibleCard(container)?.getAttribute("aria-pressed") === "true");
    check("rating buttons are enabled after turning", ratingButton(container, "red")?.disabled === false);
    ratingButton(container, "red")?.click();
    await wait();
    check("flip write goes to card A", writes.length === 1 && writes[0]?.op === "set" && writes[0].flashcardId === "card-a" && writes[0].level === "red", JSON.stringify(writes));
    unmount();
  });

  await run("typed mode: a checked answer is not a rating; rating writes the visible card", async () => {
    const { container, writes, unmount } = mount("typed", [
      { kind: "runtime", key: "group-x", title: "Testalgoritme", items: [{ label: "Verste tilfelle", card: A }, { label: "Beste tilfelle", card: B }] },
    ]);
    await wait();
    const input = visibleCard(container)?.querySelector<HTMLInputElement>("input.drill-input");
    check("typed mode shows an input for the first sub-question", input !== null && input !== undefined);
    if (input) {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
      setter?.call(input, "Svar A");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
    await wait();
    buttonIn(container, "Sjekk svar", controls(container))?.click();
    await wait();
    check("checking is not a rating", writes.length === 0, JSON.stringify(writes));
    ratingButton(container, "green")?.click();
    await wait();
    check("typed write goes to card A", writes.length === 1 && writes[0]?.op === "set" && writes[0].flashcardId === "card-a" && writes[0].level === "green", JSON.stringify(writes));
    unmount();
  });

  const failed = results.filter((line) => line.startsWith("FAIL")).length;
  const output = [...results, "", `${results.length - failed} av ${results.length} tester bestått.`].join("\n");
  (window as unknown as { __drillRatingResults?: string }).__drillRatingResults = output;
  const pre = document.getElementById("results");
  if (pre) pre.textContent = output;
};

void main();
