import { useCallback, useContext, useMemo, useState } from "react";
import { AuthContext } from "../context/AuthContext/AuthContext";
import { getFlashcardProgress, type FlashcardProgress } from "../services/study/flashcardProgressService";
import { useLoadedData } from "./useLoadedData";

type Rated = { userId: string | undefined; cards: Map<string, FlashcardProgress | null> };

/** Saved ratings for the signed-in user. Ratings made on this page always win over a load that finishes later. */
export function useFlashcardProgress() {
  const { user } = useContext(AuthContext);
  const userId = user?.id;
  const { status, value, reload } = useLoadedData(userId ?? null, getFlashcardProgress);
  const [rated, setRated] = useState<Rated>({ userId, cards: new Map() });

  const progress = useMemo(() => {
    const merged = new Map(value);
    if (rated.userId !== userId) return merged;
    rated.cards.forEach((next, id) => { if (next) merged.set(id, next); else merged.delete(id); });
    return merged;
  }, [value, rated, userId]);

  const handleProgressChange = useCallback((flashcardId: string, next: FlashcardProgress | null) => {
    setRated(current => ({
      userId,
      cards: new Map(current.userId === userId ? current.cards : undefined).set(flashcardId, next),
    }));
  }, [userId]);

  return { progress, handleProgressChange, isLoadingProgress: status === "loading", progressFailed: status === "error", reloadProgress: reload };
}
