import "./FlashcardTopicSelection.css";

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";
import { FlashcardSegmentBar } from "../FlashcardProgressSummary/FlashcardProgressSummary";
import { FlashcardStatusFilter } from "../FlashcardStatusFilter/FlashcardStatusFilter";
import type { DatabaseTopic } from "../../../services/subjects/subjectStructureService";
import type { FlashcardProgress } from "../../../services/study/flashcardProgressService";
import {
  countFlashcardLevels,
  type FlashcardStatusFilter as StatusFilter,
} from "../../../services/study/flashcardProgressStats";
import {
  groupBySubtopic,
  setUnitsSelected,
  type SelectionUnit,
} from "../../../services/study/flashcardSelection";
import { subjectConfig } from "../../../services/subjects/subjectConfig";
import type { DatabaseFlashcard } from "../../../services/study/flashcardsService";

type FlashcardTopicSelectionProps = {
  subjectId: string;
  topics: DatabaseTopic[];
  isLoading: boolean;
  errorMessage: string;
  /** Every card in the subject, with its tema resolved. */
  flashcards: DatabaseFlashcard[];
  progress: Map<string, FlashcardProgress>;
  /** Cards that pass the mestringsnivå filter. */
  eligibleCardIds: ReadonlySet<string>;
  /** Undertema that are unticked. Everything else is selected. */
  excludedUnits: ReadonlySet<string>;
  onExcludedUnitsChange: (next: Set<string>) => void;
  statusFilter: StatusFilter;
  onStatusFilterChange: (value: StatusFilter) => void;
};

type TopicRow = {
  key: string;
  title: string;
  /** Null for cards without a tema, which get a row of their own. */
  topicId: string | null;
  cards: DatabaseFlashcard[];
  units: SelectionUnit[];
};

/**
 * Temaer as compact rows. A row ticks all its undertemaer; the arrow shows the undertemaer, which
 * can be ticked one by one. The mestringsnivå filter sits above the list and changes the counts.
 */
export const FlashcardTopicSelection = ({
  subjectId,
  topics,
  isLoading,
  errorMessage,
  flashcards,
  progress,
  eligibleCardIds,
  excludedUnits,
  onExcludedUnitsChange,
  statusFilter,
  onStatusFilterChange,
}: FlashcardTopicSelectionProps) => {
  const [expandedRows, setExpandedRows] = useState<ReadonlySet<string>>(() => new Set());

  // Some courses hide temaer without cards (the support lectures). Cards without a known tema are
  // never hidden: they get a «Uten tema» row, or all cards get one while the temaer are missing.
  const hidesEmptyTopics = subjectConfig(subjectId).hideEmptyTopics === true;
  const withoutTopic = flashcards.filter(({ topicId }) => !topics.some(({ id }) => id === topicId));
  const rows: TopicRow[] = [
    ...topics
      .map((topic) => ({
        key: topic.id,
        title: topic.name,
        topicId: topic.id as string | null,
        cards: flashcards.filter(({ topicId }) => topicId === topic.id),
      }))
      .filter(({ cards }) => !hidesEmptyTopics || cards.length > 0),
    ...(withoutTopic.length > 0
      ? [{ key: "without-topic", title: "Uten tema", topicId: null, cards: withoutTopic }]
      : []),
  ].map((row) => ({ ...row, units: groupBySubtopic(row.cards) }));

  if (isLoading && topics.length === 0) {
    return <LoadingPlaceholder label="Laster temaer..." />;
  }

  const allKeys = rows.flatMap(({ units }) => units.map(({ key }) => key));
  const allSelected = allKeys.length > 0 && allKeys.every((key) => !excludedUnits.has(key));

  const toggleExpanded = (key: string) =>
    setExpandedRows((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  return (
    <section className="flashcard-selection" aria-labelledby="flashcard-selection-title">
      <div className="flashcard-selection-header">
        <h2 id="flashcard-selection-title">Velg temaer</h2>

        <button
          type="button"
          className="flashcard-selection-all"
          disabled={allKeys.length === 0}
          onClick={() => onExcludedUnitsChange(allSelected ? new Set(allKeys) : new Set())}
        >
          {allSelected ? "Fjern alle" : "Velg alle"}
        </button>
      </div>

      <div className="flashcard-selection-filter">
        <span className="flashcard-selection-filter-label">Mestringsnivå</span>
        <FlashcardStatusFilter
          flashcards={flashcards}
          progress={progress}
          value={statusFilter}
          onChange={onStatusFilterChange}
        />
      </div>

      {errorMessage && <p className="flashcards-error">{errorMessage}</p>}

      {rows.length > 0 && (
        <ul className="flashcard-topic-list">
          {rows.map((row) => {
            const includedUnits = row.units.filter(({ key }) => !excludedUnits.has(key)).length;
            const checked = row.units.length > 0 && includedUnits === row.units.length;
            const indeterminate = includedUnits > 0 && !checked;
            const eligible = row.cards.filter(({ id }) => eligibleCardIds.has(id));
            const expandable = row.units.some(({ subtopicId }) => subtopicId !== "");
            const isExpanded = expandable && expandedRows.has(row.key);

            return (
              <li key={row.key} className="flashcard-topic-item">
                <div className="flashcard-select-row">
                  {expandable ? (
                    <button
                      type="button"
                      className="flashcard-expand-button"
                      aria-expanded={isExpanded}
                      aria-controls={`flashcard-subtopics-${row.key}`}
                      aria-label={`${isExpanded ? "Skjul" : "Vis"} undertemaer i ${row.title}`}
                      onClick={() => toggleExpanded(row.key)}
                    >
                      <ChevronRight size={18} aria-hidden="true" className={isExpanded ? "flashcard-expand-open" : ""} />
                    </button>
                  ) : (
                    <span className="flashcard-expand-spacer" aria-hidden="true" />
                  )}

                  <SelectBox
                    label={`Velg ${row.title}`}
                    checked={checked}
                    indeterminate={indeterminate}
                    disabled={row.units.length === 0}
                    onChange={() =>
                      onExcludedUnitsChange(
                        setUnitsSelected(excludedUnits, row.units.map(({ key }) => key), !checked),
                      )
                    }
                  />

                  <span className="flashcard-select-title">{row.title}</span>

                  <span className="flashcard-select-count">
                    {row.cards.length === 0
                      ? "Flashcards kommer"
                      : formatCount(eligible.length, row.cards.length)}
                  </span>

                  {row.cards.length > 0 && (
                    <div className="flashcard-select-bar">
                      <FlashcardSegmentBar counts={countFlashcardLevels(row.cards, progress)} />
                    </div>
                  )}
                </div>

                {isExpanded && (
                  <ul id={`flashcard-subtopics-${row.key}`} className="flashcard-subtopic-list">
                    {row.units.map((unit) => {
                      const unitEligible = unit.cards.filter(({ id }) => eligibleCardIds.has(id));

                      return (
                        <li key={unit.key} className="flashcard-select-row flashcard-select-row-nested">
                          <SelectBox
                            label={`Velg ${unit.subtopicName || "uten undertema"} i ${row.title}`}
                            checked={!excludedUnits.has(unit.key)}
                            onChange={() =>
                              onExcludedUnitsChange(setUnitsSelected(excludedUnits, [unit.key], excludedUnits.has(unit.key)))
                            }
                          />

                          <span className="flashcard-select-title">{unit.subtopicName || "Uten undertema"}</span>

                          <span className="flashcard-select-count">{formatCount(unitEligible.length, unit.cards.length)}</span>

                          <div className="flashcard-select-bar">
                            <FlashcardSegmentBar counts={countFlashcardLevels(unit.cards, progress)} />
                          </div>
                        </li>
                      );
                    })}

                    {row.topicId && row.cards.length > 0 && (
                      <li className="flashcard-subtopic-link-row">
                        <Link to={`/fag/${subjectId}/flashcards/${row.topicId}`} className="flashcard-topic-open-link">
                          Åpne temaet
                        </Link>
                      </li>
                    )}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

/** «12 av 45 kort» while a mestringsnivå filter is active, otherwise «45 kort». */
function formatCount(eligible: number, total: number): string {
  return eligible === total ? `${total} kort` : `${eligible} av ${total} kort`;
}

/** A checkbox that can show the «some selected» state, which HTML only sets through the DOM. */
function SelectBox({
  label,
  checked,
  indeterminate = false,
  disabled = false,
  onChange,
}: {
  label: string;
  checked: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  onChange: () => void;
}) {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <input
      ref={ref}
      type="checkbox"
      className="flashcard-select-box"
      aria-label={label}
      checked={checked}
      disabled={disabled}
      onChange={onChange}
    />
  );
}
