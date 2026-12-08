import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { DatabaseFlashcard } from "../../../services/study/flashcardsService";
import { buildDrillUnits, type DrillCategory, type DrillMode } from "../../../services/study/flashcardDrill";
import {
  flashcardPriorityLabels,
  type FlashcardPriority,
  type PracticeLength,
  type PracticeOrder,
} from "../../../services/study/flashcardPracticeOrder";
import "../../notes/FolderCard/FolderCard.css";
import "./FlashcardSessionDialog.css";

const priorities = [
  ["core", flashcardPriorityLabels.core, "Sentrale kjøretider å lære først."],
  ["extended", flashcardPriorityLabels.extended, "Andre vanlige tilfeller og implementasjoner."],
  ["advanced", flashcardPriorityLabels.advanced, "Spesifikke tilfeller og hjelpeoperasjoner."],
  ["all", "Alle", "Alle kort innenfor det valgte progresjonsfilteret."],
] as const;

const lengths = [10, 20, 30, "all"] as const;
const orders = [
  ["practice", "Trenger mest øving"],
  ["random", "Tilfeldig"],
  ["curriculum", "Pensumrekkefølge"],
] as const;

const categories = [
  ["mixed", "Blandet"],
  ["runtime", "Kjøretider"],
  ["theory", "Teorispørsmål"],
] as const;
const modes = [
  ["flip", "Vis fasit"],
  ["choice", "Fire svaralternativer"],
  ["typed", "Skriv inn selv"],
] as const;

type Props = {
  title: string;
  cards: DatabaseFlashcard[];
  getPriority?: (card: DatabaseFlashcard) => FlashcardPriority | undefined;
  onClose: () => void;
  /** Adds category and answer method, with one unit per algorithm. */
  drill?: boolean;
  onStart: (
    cards: DatabaseFlashcard[],
    length: PracticeLength,
    order: PracticeOrder,
    category: DrillCategory,
    mode: DrillMode,
  ) => void;
};

export const FlashcardSessionDialog = ({ title, cards, getPriority, drill, onClose, onStart }: Props) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [priority, setPriority] = useState<FlashcardPriority | "all">(
    // Grouped practice starts with everything, so an algorithm shows all its running times.
    getPriority && !drill ? "core" : "all",
  );
  const [category, setCategory] = useState<DrillCategory>("mixed");
  const [mode, setMode] = useState<DrillMode>("typed");
  const [length, setLength] = useState<PracticeLength>(20);
  const [order, setOrder] = useState<PracticeOrder>("practice");

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  const cardsFor = (level: FlashcardPriority | "all") =>
    level === "all" ? cards : cards.filter((card) => getPriority?.(card) === level);
  const matching = cardsFor(priority);
  const available = drill
    ? buildDrillUnits(matching, { category, order: "curriculum", length: "all", progress: new Map(), curriculumRank: () => 0 }).length
    : matching.length;
  const count = length === "all" ? available : Math.min(length, available);

  return (
    <dialog
      ref={dialog}
      className="folder-modal flashcard-session-dialog"
      aria-labelledby="flashcard-session-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
          if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) onClose();
        }
      }}
    >
      <div className="folder-modal-header">
        <div>
          <p className="folder-modal-label">{title}</p>
          <h2 id="flashcard-session-title">Tilpass øving</h2>
        </div>
        <button type="button" className="folder-modal-close" aria-label="Lukk" onClick={onClose}>
          <X size={20} />
        </button>
      </div>

      <form onSubmit={(event) => {
        event.preventDefault();
        if (count > 0) onStart(matching, length, order, category, mode);
      }}>
        {drill && (
          <>
            <fieldset>
              <legend>Kategori</legend>
              <div className="flashcard-session-chips">
                {categories.map(([value, label]) => (
                  <label key={value} className="flashcard-session-chip">
                    <input type="radio" name="category" checked={category === value} onChange={() => setCategory(value)} />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>Svarmåte</legend>
              <div className="flashcard-session-chips">
                {modes.map(([value, label]) => (
                  <label key={value} className="flashcard-session-chip">
                    <input type="radio" name="mode" checked={mode === value} onChange={() => setMode(value)} />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </>
        )}

        {getPriority && (
          <fieldset>
            <legend>Prioritet</legend>
            <div className="flashcard-session-priorities">
              {priorities.map(([value, label, description]) => (
                <label key={value} className="flashcard-session-option">
                  <input type="radio" name="priority" checked={priority === value} onChange={() => setPriority(value)} />
                  <span>
                    <strong>{label} ({cardsFor(value).length})</strong>
                    <small>{description}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <fieldset>
          <legend>{drill ? "Antall oppgaver" : "Antall kort"}</legend>
          <div className="flashcard-session-chips">
            {lengths.map((value) => (
              <label key={value} className="flashcard-session-chip">
                <input type="radio" name="length" checked={length === value} onChange={() => setLength(value)} />
                <span>{value === "all" ? "Alle" : value}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Rekkefølge</legend>
          <div className="flashcard-session-chips">
            {orders.map(([value, label]) => (
              <label key={value} className="flashcard-session-chip">
                <input type="radio" name="order" checked={order === value} onChange={() => setOrder(value)} />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <p role="status">
          {count > 0
            ? drill
              ? `${count} av ${available} oppgaver i økten. En algoritme med alle kjøretidene teller som én.`
              : `${count} av ${matching.length} tilgjengelige kort i økten.`
            : cards.length > 0
              ? "Ingen kort matcher valgene. Velg en annen kategori eller prioritet."
              : "Ingen kort matcher progresjonsfilteret. Lukk vinduet for å endre filteret."}
        </p>
        <div className="folder-modal-actions">
          <button type="submit" className="folder-modal-submit" disabled={count === 0}>Start øving</button>
        </div>
      </form>
    </dialog>
  );
};
