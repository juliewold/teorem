import type { ComponentType } from "react";

import { tdt4160Figures } from "./tdt4160/flashcards/tdt4160FigureRegistry";
import { tma4240FlashcardFigures } from "./tma4240/flashcards/flashcardFigures";

// The figures that flashcards can show, by the key stored in flashcards.figure_key. Each subject owns its figures in
// its flashcards folder; this file only collects them, in the order the admin lists them.
export const flashcardFigures: Record<string, ComponentType> = {
  ...tdt4160Figures,
  ...tma4240FlashcardFigures,
};
