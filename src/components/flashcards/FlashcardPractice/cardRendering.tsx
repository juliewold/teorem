import { MathText } from "../../common/MathText/MathText";
import { FlashcardExplanation } from "../FlashcardExplanation/FlashcardExplanation";

/** Shuffles a copy of the list. Used for the order of answer options. */
export function shuffle<T>(items: T[]): T[] {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
}

/** Options that start with three backticks are code. They keep their line breaks and indentation. */
export const renderChoice = (option: string) => {
  if (!option.trimStart().startsWith("```")) {
    return <MathText>{option}</MathText>;
  }

  const code = option
    .trim()
    .replace(/^```[^\n]*\n?/, "")
    .replace(/\n?```$/, "");

  return <pre className="flashcard-choice-code"><code>{code}</code></pre>;
};

/** Card text is a formula line, or contains code between three backticks. Code keeps its line breaks. */
export const renderCardText = (text: string) => {
  if (text.includes("```")) {
    return (
      <div className="flashcard-card-title">
        <FlashcardExplanation text={text} />
      </div>
    );
  }

  return (
    <h2>
      <MathText>{text}</MathText>
    </h2>
  );
};
