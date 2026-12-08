import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { DatabaseFlashcard } from "../../../services/study/flashcardsService";
import { buildDrillUnits, type DrillCategory, type DrillMode } from "../../../services/study/flashcardDrill";
import type { PracticeLength, PracticeOrder } from "../../../services/study/flashcardPracticeOrder";
import { loadPracticeSettings, savePracticeSettings, type PracticeSettings } from "../../../services/study/practiceSettings";
import "../../notes/FolderCard/FolderCard.css";
import "./FlashcardSessionDialog.css";

const lengths = [[10, "10"], [20, "20"], [30, "30"], ["all", "Alle"]] as const;
const drillOrders = [
  ["random", "Tilfeldig"],
  ["curriculum", "Pensumrekkefølge"],
] as const;
const orders = [["practice", "Trenger mest øving"], ...drillOrders] as const;

const categories = [
  ["mixed", "Blandet"],
  ["runtime", "Kjøretider"],
  ["theory", "Teorispørsmål"],
] as const;
const modes = [
  ["flip", "Vis fasit"],
  ["choice", "Fire svaralternativer"],
  ["typed", "Skriv selv"],
] as const;

type ChoicesProps<Value> = {
  legend: string;
  options: readonly (readonly [Value, string])[];
  value: Value;
  onChange: (value: Value) => void;
};

const Choices = <Value extends string | number>({ legend, options, value, onChange }: ChoicesProps<Value>) => (
  <fieldset>
    <legend>{legend}</legend>
    <div className="flashcard-session-chips">
      {options.map(([option, label]) => (
        <label key={option} className="flashcard-session-chip">
          <input type="radio" name={legend} checked={value === option} onChange={() => onChange(option)} />
          <span>{label}</span>
        </label>
      ))}
    </div>
  </fieldset>
);

type Props = {
  title: string;
  cards: DatabaseFlashcard[];
  onClose: () => void;
  /** Adds category and answer method, with one unit per algorithm, and remembers the choices. */
  drill?: boolean;
  onStart: (
    cards: DatabaseFlashcard[],
    length: PracticeLength,
    order: PracticeOrder,
    category: DrillCategory,
    mode: DrillMode,
  ) => void;
};

export const FlashcardSessionDialog = ({ title, cards, drill, onClose, onStart }: Props) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [settings, setSettings] = useState<PracticeSettings>(() =>
    drill ? loadPracticeSettings() : { category: "mixed", mode: "typed", length: 20, order: "practice" },
  );
  const { category, mode, length, order } = settings;
  const change = (update: Partial<PracticeSettings>) => {
    const next = { ...settings, ...update };
    setSettings(next);
    if (drill) savePracticeSettings(next);
  };

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  const available = drill
    ? buildDrillUnits(cards, { category, order: "curriculum", length: "all", progress: new Map(), curriculumRank: () => 0 }).length
    : cards.length;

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
        if (available > 0) onStart(cards, length, order, category, mode);
      }}>
        {drill && (
          <>
            <Choices legend="Kategori" options={categories} value={category} onChange={(value) => change({ category: value })} />
            <Choices legend="Svarmåte" options={modes} value={mode} onChange={(value) => change({ mode: value })} />
          </>
        )}
        <Choices legend={drill ? "Antall oppgaver" : "Antall kort"} options={lengths} value={length}
          onChange={(value) => change({ length: value })} />
        <Choices<PracticeOrder> legend="Rekkefølge" options={drill ? drillOrders : orders} value={order}
          onChange={(value) => change({ order: value })} />

        {available === 0 && (
          <p role="status">
            {cards.length > 0
              ? "Ingen kort i denne kategorien. Velg en annen."
              : "Ingen kort matcher progresjonsfilteret. Lukk vinduet for å endre filteret."}
          </p>
        )}
        <div className="folder-modal-actions">
          <button type="submit" className="folder-modal-submit" disabled={available === 0}>Start øving</button>
        </div>
      </form>
    </dialog>
  );
};
