import "./FlashcardPracticePanel.css";

import { Play, SlidersHorizontal } from "lucide-react";

type FlashcardPracticePanelProps = {
  /** Cards in the current selection: the ticked temaer and undertemaer, after the status filter. */
  selectedCount: number;
  /** All cards in the subject. */
  totalCount: number;
  onStart: () => void;
  onCustomize: () => void;
};

/** Shows how many cards the practice will use, and the two ways to start it. */
export const FlashcardPracticePanel = ({ selectedCount, totalCount, onStart, onCustomize }: FlashcardPracticePanelProps) => {
  const isEmpty = selectedCount === 0;

  return (
    <section className="flashcard-practice-panel" aria-label="Øving">
      <div>
        <p className="flashcard-practice-panel-label">I utvalget</p>
        <p className="flashcard-practice-panel-count">
          <strong>{selectedCount}</strong> kort
        </p>
        <p className="flashcard-practice-panel-note">
          {isEmpty
            ? "Velg minst ett tema for å øve."
            : selectedCount === totalCount
              ? "Alle kort i faget."
              : `av ${totalCount} kort i faget.`}
        </p>
      </div>

      <div className="flashcard-practice-panel-actions">
        <button type="button" className="flashcard-panel-start" onClick={onStart} disabled={isEmpty}>
          <Play size={16} aria-hidden="true" />
          Start øving
        </button>
        <button type="button" className="flashcard-panel-customize" onClick={onCustomize} disabled={isEmpty}>
          <SlidersHorizontal size={16} aria-hidden="true" />
          Tilpass øving
        </button>
      </div>
    </section>
  );
};
