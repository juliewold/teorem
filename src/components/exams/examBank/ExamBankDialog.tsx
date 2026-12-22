import { useState } from "react";
import { flashcardStatusFilterLabels as labels, type FlashcardLevelCounts } from "../../../services/study/flashcardProgressStats";
import type { PracticeOrder } from "../../../services/study/flashcardPracticeOrder";
import { levels, type ExamLevel } from "../../../services/exams/examBank/examBankModel";
import { Button } from "../../ui/Button/Button";
import { Dialog, DialogActions } from "../../ui/Dialog/Dialog";
import { Choice, ChoiceGroup } from "../../ui/Choice/Choice";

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
  const [selected, setSelected] = useState<ExamLevel[]>(["unrated", "red", "yellow"]);
  const [order, setOrder] = useState<PracticeOrder>("practice");
  const count = selected.reduce((total, level) => total + counts[level], 0);

  return (
    <Dialog label={title} title="Tilpass øving" size="medium" onClose={onClose}>
      <form className="ui-form" onSubmit={event => { event.preventDefault(); if (count) onStart(selected, order); }}>
        <ChoiceGroup legend="Mestringsnivå">
          {levels.map(level => (
            <Choice key={level} checked={selected.includes(level)}
              onChange={checked => setSelected(previous => checked ? [...previous, level] : previous.filter(item => item !== level))}>
              {labels[level]} ({counts[level]})
            </Choice>
          ))}
        </ChoiceGroup>
        <ChoiceGroup legend="Rekkefølge">
          {orders.map(([value, label]) => (
            <Choice key={value} name="exam-order" checked={order === value} onChange={() => setOrder(value)}>{label}</Choice>
          ))}
        </ChoiceGroup>
        <DialogActions>
          <Button type="submit" disabled={!count}>Start øving med {count} {count === 1 ? "oppgave" : "oppgaver"}</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
