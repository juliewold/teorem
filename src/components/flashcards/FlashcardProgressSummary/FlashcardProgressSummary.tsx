import type { ReactNode } from "react";
import "./FlashcardProgressSummary.css";

import type { FlashcardLevelCounts } from "../../../services/study/flashcardProgressStats";

const RING_RADIUS = 50;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

/** The rating colours, shared by the segmented bar and the legend. Unrated cards use the track colour. */
const levels = [
  { key: "green", label: "Kan godt" },
  { key: "yellow", label: "Usikker" },
  { key: "red", label: "Kan dårlig" },
  { key: "unrated", label: "Ikke vurdert" },
] as const;

/** One segmented line: green, yellow and red cards, with the unrated part as the track. */
export const FlashcardSegmentBar = ({ counts, inline = false }: { counts: FlashcardLevelCounts; inline?: boolean }) => {
  const percent = (value: number) => (counts.total === 0 ? 0 : (value / counts.total) * 100);
  // A span inside a button keeps the markup valid; the bar is laid out the same way either way.
  const Tag = inline ? "span" : "div";

  return (
    <Tag className="flashcard-segment-bar" aria-hidden="true">
      <span className="flashcard-segment-green" style={{ width: `${percent(counts.green)}%` }} />
      <span className="flashcard-segment-yellow" style={{ width: `${percent(counts.yellow)}%` }} />
      <span className="flashcard-segment-red" style={{ width: `${percent(counts.red)}%` }} />
    </Tag>
  );
};

/**
 * Progress for the whole subject: a percentage ring, the segmented line and a legend with card counts.
 * The page's start button sits on the right, inside the same panel.
 */
export const FlashcardProgressSummary = ({ counts, action }: { counts: FlashcardLevelCounts; action?: ReactNode }) => {
  const percent = counts.total === 0 ? 0 : Math.round((counts.green / counts.total) * 100);

  return (
    <section className="flashcard-progress-summary" aria-label="Fremdrift">
      <div className="flashcard-progress-ring" role="img" aria-label={`${percent} % av kortene kan godt`}>
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle className="flashcard-progress-ring-track" cx="60" cy="60" r={RING_RADIUS} />
          {/* No arc at 0 %: the round line cap would otherwise draw a dot at the top. */}
          {percent > 0 && (
            <circle
              className="flashcard-progress-ring-arc"
              cx="60"
              cy="60"
              r={RING_RADIUS}
              strokeDasharray={`${(percent / 100) * RING_LENGTH} ${RING_LENGTH}`}
            />
          )}
        </svg>
        <span className="flashcard-progress-ring-label" aria-hidden="true">
          <strong>{percent} %</strong>
          <small>progresjon</small>
        </span>
      </div>

      <div className="flashcard-progress-body">
        <p className="flashcard-progress-headline">
          {counts.green} av {counts.total} kort kan godt
        </p>

        <FlashcardSegmentBar counts={counts} />

        <ul className="flashcard-progress-legend">
          {levels.map(({ key, label }) => (
            <li key={key}>
              <span className={`flashcard-legend-dot flashcard-legend-${key}`} aria-hidden="true" />
              {label} <strong>{counts[key]}</strong>
            </li>
          ))}
        </ul>
      </div>

      {action && <div className="flashcard-progress-action">{action}</div>}
    </section>
  );
};
