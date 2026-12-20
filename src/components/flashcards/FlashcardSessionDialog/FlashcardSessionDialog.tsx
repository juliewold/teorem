import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { DatabaseFlashcard } from "../../../services/study/flashcardsService";
import type { DrillCategory, DrillMode } from "../../../services/study/flashcardDrill";
import type { FlashcardProgress } from "../../../services/study/flashcardProgressService";
import {
  filterFlashcardsByStatus,
  flashcardStatusFilterLabels,
  flashcardStatusFilterOrder,
  type FlashcardStatusFilter,
} from "../../../services/study/flashcardProgressStats";
import type { PracticeLength, PracticeOrder } from "../../../services/study/flashcardPracticeOrder";
import { practiceSessionSize } from "../../../services/study/practiceSessionSize";
import { loadPracticeSettings, savePracticeSettings, type PracticeSettings } from "../../../services/study/practiceSettings";
import type { TopicGroup } from "../../../services/study/flashcardTopicGroups";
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
const scopes = [
  ["all", "Hele faget"],
  ["topics", "Velg tema"],
] as const;

type Scope = (typeof scopes)[number][0];

/** What the learner picked: the cards to practise, and the title shown during the session. */
export type PracticeSelection = {
  title: string;
  cards: DatabaseFlashcard[];
};

type ChoicesProps<Value> = {
  legend: string;
  options: readonly (readonly [Value, string])[];
  value: Value;
  onChange: (value: Value) => void;
  /** Three equal columns, for choices with many short labels. */
  grid?: boolean;
};

const Choices = <Value extends string | number>({ legend, options, value, onChange, grid }: ChoicesProps<Value>) => (
  <fieldset>
    <legend>{legend}</legend>
    <div className={grid ? "flashcard-session-options flashcard-session-options-grid" : "flashcard-session-options"}>
      {options.map(([option, label]) => (
        <label key={option} className="flashcard-session-option">
          <input type="radio" name={legend} checked={value === option} onChange={() => onChange(option)} />
          <span>{label}</span>
        </label>
      ))}
    </div>
  </fieldset>
);

type TopicChoicesProps = {
  groups: TopicGroup[];
  selected: ReadonlySet<string>;
  onToggle: (key: string) => void;
};

/** Temaer the learner can add to the practice. A tema without cards cannot be chosen. */
const TopicChoices = ({ groups, selected, onToggle }: TopicChoicesProps) => (
  <fieldset>
    <legend>Temaer</legend>
    <div className="flashcard-session-options flashcard-session-options-topics">
      {groups.map(({ key, title, cards }) => (
        <label key={key} className="flashcard-session-option flashcard-session-topic">
          <input
            type="checkbox"
            checked={selected.has(key)}
            disabled={cards.length === 0}
            onChange={() => onToggle(key)}
          />
          <span>
            <span className="flashcard-session-topic-name">{title}</span>
            <span className="flashcard-session-count">{cards.length}</span>
          </span>
        </label>
      ))}
    </div>
  </fieldset>
);

type Props = {
  title: string;
  /** Every card in the subject. The dialog narrows them by tema and mestring. */
  cards: DatabaseFlashcard[];
  topicGroups: TopicGroup[];
  progress: Map<string, FlashcardProgress>;
  onClose: () => void;
  /** Adds category and answer method, with one unit per algorithm, and remembers the choices. */
  drill?: boolean;
  onStart: (
    selection: PracticeSelection,
    length: PracticeLength,
    order: PracticeOrder,
    category: DrillCategory,
    mode: DrillMode,
  ) => void;
};

export const FlashcardSessionDialog = ({ title, cards, topicGroups, progress, drill, onClose, onStart }: Props) => {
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

  // The choices below are not remembered between visits; only the drill settings are.
  const [scope, setScope] = useState<Scope>("all");
  const [selectedTopics, setSelectedTopics] = useState<ReadonlySet<string>>(() => new Set());
  const [status, setStatus] = useState<FlashcardStatusFilter>("all");

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  const chosenGroups = topicGroups.filter(({ key }) => selectedTopics.has(key));
  const scopeCards = scope === "all" ? cards : chosenGroups.flatMap(({ cards: groupCards }) => groupCards);
  const selectedCards = filterFlashcardsByStatus(scopeCards, progress, status);
  const hasTopicChoice = scope === "topics" && chosenGroups.length === 0;

  // Same count as the session gets: drill subjects count units, and the chosen length applies to them.
  const { items: sessionItems, selectedCards: selectedCount } = practiceSessionSize(selectedCards, {
    drill: drill === true,
    category,
    length,
  });
  const available = sessionItems;

  const sessionTitle =
    scope === "all" ? title : chosenGroups.length === 1 ? chosenGroups[0].title : `${chosenGroups.length} temaer`;

  const toggleTopic = (key: string) => {
    const next = new Set(selectedTopics);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    setSelectedTopics(next);
  };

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

      <form className="flashcard-session-form" onSubmit={(event) => {
        event.preventDefault();
        if (available > 0) onStart({ title: sessionTitle, cards: selectedCards }, length, order, category, mode);
      }}>
        <div className="flashcard-session-body">
          <section className="flashcard-session-section">
            <Choices<Scope> legend="Tema" options={scopes} value={scope} onChange={setScope} />
            {scope === "topics" && (
              <TopicChoices groups={topicGroups} selected={selectedTopics} onToggle={toggleTopic} />
            )}
          </section>

          <section className="flashcard-session-section">
            <Choices<FlashcardStatusFilter>
              legend="Mestringsnivå"
              options={flashcardStatusFilterOrder.map((option) => [option, flashcardStatusFilterLabels[option]] as const)}
              value={status}
              onChange={setStatus}
              grid
            />
          </section>

          <section className="flashcard-session-section flashcard-session-pair">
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
          </section>
        </div>

        <footer className="flashcard-session-footer">
          <p className="flashcard-session-status" role="status">
            {hasTopicChoice && "Velg minst ett tema."}
            {!hasTopicChoice && available === 0 && selectedCards.length > 0 && "Ingen oppgaver i denne kategorien. Velg en annen."}
            {!hasTopicChoice && available === 0 && selectedCards.length === 0 && "Ingen kort matcher valget. Endre tema eller mestringsnivå."}
            {!hasTopicChoice && available > 0 && (drill
              ? `Økten har ${sessionItems} oppgaver (${selectedCount} kort i valget).`
              : `Økten har ${sessionItems} kort${sessionItems < selectedCount ? ` (av ${selectedCount} i valget)` : ""}.`)}
          </p>
          <button type="submit" className="folder-modal-submit flashcard-session-start" disabled={available === 0}>Start øving</button>
        </footer>
      </form>
    </dialog>
  );
};
