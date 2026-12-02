import { createContext } from "react";

/** Lecture defaults keep the full walkthrough. Flashcards can hide teaching panels independently. */
export const SimulationPresentation = createContext({
  showCode: true,
  showExplanation: true,
});
