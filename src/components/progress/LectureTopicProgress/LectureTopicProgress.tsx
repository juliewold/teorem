import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { StarIcon } from "../../common/RatingStars/RatingStars";
import type { Progress } from "../../../services/progress/progressService";
import "../ResourceProgress/ResourceProgress.css";
import "./LectureTopicProgress.css";

const prompt = "Hvor godt skjønte du dette?";

type Props = {
  progress: Progress;
  ready: boolean;
  savingCompleted: boolean;
  savingRating: boolean;
  error: string;
  onChange: (change: Pick<Progress, "completed"> | Pick<Progress, "rating">) => void;
};

export function LectureTopicProgress({ progress, ready, savingCompleted, savingRating, error, onChange }: Props) {
  return (
    <section className="lecture-topic-progress" aria-label="Temaprogresjon">
      <label className="resource-completed">
        <input type="checkbox" checked={progress.completed} disabled={!ready}
          aria-disabled={savingCompleted} onChange={event => onChange({ completed: event.target.checked })} />
        Marker som lest
      </label>
      <div className="lecture-topic-rating">
        <span>{prompt}</span>
        <div className="stars" role="group" aria-label={prompt}>
          {[1, 2, 3, 4, 5].map(star => (
            <button key={star} type="button" disabled={!ready} aria-disabled={savingRating}
              aria-pressed={progress.rating === star}
              aria-label={progress.rating === star ? `Fjern vurdering (${star} av 5)` : `Vurder forståelse ${star} av 5`}
              className={star <= progress.rating ? `rating-stars-${progress.rating}` : ""}
              onClick={() => onChange({ rating: star === progress.rating ? 0 : star })}>
              <StarIcon />
            </button>
          ))}
        </div>
      </div>
      {error && <span className="lecture-progress-error" role="alert">{error}</span>}
    </section>
  );
}

export function LectureTopicLink({ href, className, active, progress, children }: {
  href: string;
  className: string;
  active?: boolean;
  progress: Progress;
  children: ReactNode;
}) {
  return (
    <a href={href} className={`${className} lecture-topic-link${progress.rating ? ` rating-stars-${progress.rating}` : ""}`}
      data-rated={progress.rating > 0 ? "" : undefined} aria-current={active ? "page" : undefined}>
      {children}
      {progress.completed && <Check size={15} role="img" aria-label="Lest" />}
    </a>
  );
}
