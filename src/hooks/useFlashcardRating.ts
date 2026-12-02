import { useState } from "react";

import {
  clearFlashcardLevel,
  setFlashcardLevel,
  type FlashcardLevel,
  type FlashcardProgress,
} from "../services/study/flashcardProgressService";

export type PersistFlashcardRating = (flashcardId: string, next: FlashcardProgress | null) => Promise<void>;

const persistFlashcardRating: PersistFlashcardRating = (id, next) =>
  next ? setFlashcardLevel(id, next.level, next.previousLevel === "none" ? null : next.previousLevel)
    : clearFlashcardLevel(id);

/**
 * Saves a rating for one card. Pressing the chosen rating again removes the choice,
 * so the card is not rated. The caller keeps the progress map up to date.
 */
export const useFlashcardRating = (
  progress: Map<string, FlashcardProgress>,
  onProgressChange: (flashcardId: string, next: FlashcardProgress | null) => void,
  persist = persistFlashcardRating,
) => {
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const rate = async (flashcardId: string, level: FlashcardLevel) => {
    const currentLevel = progress.get(flashcardId)?.level ?? null;

    setIsSaving(true);
    setErrorMessage("");

    try {
      const next: FlashcardProgress | null = currentLevel === level
        ? null
        : { level, previousLevel: currentLevel ?? "none" };
      await persist(flashcardId, next);
      onProgressChange(flashcardId, next);
    } catch (error) {
      console.error("Kunne ikke lagre vurderingen:", error);
      setErrorMessage("Kunne ikke lagre. Prøv igjen.");
    } finally {
      setIsSaving(false);
    }
  };

  return { rate, isSaving, errorMessage };
};
