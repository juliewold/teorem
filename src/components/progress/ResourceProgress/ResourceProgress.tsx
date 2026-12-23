import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";
import { StarIcon } from "../../common/RatingStars/RatingStars";
import "./ResourceProgress.css";
import { useCallback, useContext } from "react";

import { AuthContext } from "../../../context/AuthContext/AuthContext";

import {
  getProgress,
  saveProgressField,
} from "../../../services/progress/progressService";
import { useSavedData } from "../../../hooks/useSavedData";
import { Alert } from "../../ui/Alert/Alert";
import { ProgressLoadError } from "../ProgressLoadError/ProgressLoadError";

type ResourceProgressProps = {
  resourceId: string;
  resourceType?: "lest" | "sett";
  variant?: "default" | "floating" | "compact";
};

export const ResourceProgress = ({
  resourceId,
  resourceType = "lest",
  variant = "default",
}: ResourceProgressProps) => {
  const { user } = useContext(AuthContext);

  const userId = user?.id;
  const load = useCallback(() => getProgress(userId ?? "", resourceId, "resource"), [userId, resourceId]);
  const { status, value, reload, save, saveFailed } = useSavedData(userId ? `${userId}|${resourceId}` : null, load);
  const { completed, rating } = value ?? { completed: false, rating: 0 };

  // Each field is saved on its own, so changing one never resets the other.
  const handleCompletedChange = (checked: boolean) => {
    if (!userId) return;
    void save({
      field: "completed",
      value: checked,
      previous: completed,
      apply: (progress, next) => ({ ...progress, completed: next }),
      save: next => saveProgressField(userId, resourceId, "resource", { completed: next }),
    });
  };

  const handleRatingChange = (star: number) => {
    if (!userId) return;
    void save({
      field: "rating",
      value: rating === star ? 0 : star,
      previous: rating,
      apply: (progress, next) => ({ ...progress, rating: next }),
      save: next => saveProgressField(userId, resourceId, "resource", { rating: next }),
    });
  };

  if (status === "loading") {
    return (
      <section className={`${variant === "default" ? "ui-panel " : ""}resource-progress resource-progress--${variant}`}>
        <LoadingPlaceholder label="Laster fremdrift..." />
      </section>
    );
  }

  if (status === "error") {
    return (
      <section className={`${variant === "default" ? "ui-panel " : ""}resource-progress resource-progress--${variant}`}>
        <ProgressLoadError onRetry={reload} />
      </section>
    );
  }

  const isFloating = variant !== "default";

  return (
    <section className={`${variant === "default" ? "ui-panel " : ""}resource-progress resource-progress--${variant}`}>
      <label className="resource-completed">
        <input
          type="checkbox"
          checked={completed}
          onChange={(event) => handleCompletedChange(event.target.checked)}
        />

        <span>
          {isFloating
            ? completed
              ? resourceType === "sett"
                ? "Sett"
                : "Lest"
              : resourceType === "sett"
                ? "Marker som sett"
                : "Marker som lest"
            : `Marker som ${resourceType === "sett" ? "sett" : "lest"}`}
        </span>
      </label>

      <div className="resource-rating">
        <p>{isFloating ? "Forståelse" : "Hvor godt skjønte du dette?"}</p>

        <div className="stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => handleRatingChange(star)}
              className={star <= rating ? `star-${rating}` : ""}
              aria-label={`Vurder forståelse ${star} av 5`}
            >
              <StarIcon />
            </button>
          ))}
        </div>
      </div>

      {saveFailed && <Alert>Kunne ikke lagre endringen. Prøv igjen.</Alert>}
    </section>
  );
};
