import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { flashcardStatusFilterLabels as labels, type FlashcardLevelCounts } from "../../../services/study/flashcardProgressStats";
import type { PracticeOrder } from "../../../services/study/flashcardPracticeOrder";
import { levels, type ExamLevel } from "../../../components/exams/examBank/examBankData";
import "../../../components/notes/FolderCard/FolderCard.css";
import "../../../components/flashcards/FlashcardSessionDialog/FlashcardSessionDialog.css";

const orders = [
  ["practice", "Prioritert etter mestring"],
  ["curriculum", "Opprinnelig rekkefølge"],
  ["random", "Tilfeldig rekkefølge"],
] as const;

type Props = {
  title: string;
  counts: FlashcardLevelCounts;
  onClose: () => void;
  onStart: (levels: ExamLevel[], order: PracticeOrder) => void;
};

export function ExamBankDialog({ title, counts, onClose, onStart }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<ExamLevel[]>(["unrated", "red", "yellow"]);
  const [order, setOrder] = useState<PracticeOrder>("practice");
  const count = selected.reduce((total, level) => total + counts[level], 0);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog ref={dialog} className="folder-modal flashcard-session-dialog exam-bank-dialog" aria-labelledby="exam-bank-dialog-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) onClose();
      }}>
      <div className="folder-modal-header">
        <div>
          <p className="folder-modal-label">{title}</p>
          <h2 id="exam-bank-dialog-title">Tilpass øving</h2>
        </div>
        <button type="button" className="folder-modal-close" aria-label="Lukk" onClick={onClose}><X size={20} /></button>
      </div>
      <form onSubmit={event => { event.preventDefault(); if (count) onStart(selected, order); }}>
        <fieldset>
          <legend>Mestringsnivå</legend>
          <div className="flashcard-session-chips">
            {levels.map(level => (
              <label key={level} className="flashcard-session-chip">
                <input type="checkbox" checked={selected.includes(level)}
                  onChange={event => setSelected(previous => event.target.checked ? [...previous, level] : previous.filter(item => item !== level))} />
                <span>{labels[level]} ({counts[level]})</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Rekkefølge</legend>
          <div className="flashcard-session-chips">
            {orders.map(([value, label]) => (
              <label key={value} className="flashcard-session-chip">
                <input type="radio" name="exam-order" checked={order === value} onChange={() => setOrder(value)} />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="folder-modal-actions">
          <button className="folder-modal-submit" type="submit" disabled={!count}>
            Start øving med {count} {count === 1 ? "oppgave" : "oppgaver"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
