import "./FlashcardPlot.css";

import { flashcardFigures } from "../../../subjects/flashcardFigures";

/** Every figure key the admin can choose from, in the order the registry lists them. */
// The key list is a constant, not a component, so it can share this file. Fast refresh is not affected.
// eslint-disable-next-line react-refresh/only-export-components
export const FIGURE_KEYS: readonly string[] = Object.keys(flashcardFigures);

/** Shows the figure a card is linked to. Renders nothing for cards without a known figure. */
export function FlashcardPlot({ figureKey }: { figureKey: string | null }) {
  if (!figureKey) {
    return null;
  }

  const Figure = flashcardFigures[figureKey];

  if (!Figure) {
    return null;
  }

  return (
    <div className="flashcard-plot">
      <Figure />
    </div>
  );
}
