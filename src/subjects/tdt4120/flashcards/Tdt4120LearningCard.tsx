import { MathText } from "../../../components/common/MathText/MathText";
import { PracticeCardBody, type PracticeCardProps } from "../../../components/flashcards/FlashcardPractice/FlashcardPractice";
import type { FlashcardLearningAids } from "../../../components/flashcards/FlashcardLearningAids/FlashcardLearningAids";
import { runtimeCards } from "./tdt4120RuntimeCards";
import { runtimeLearningAids } from "./runtimeAids";
import "../../../data/tdt4120-forelesninger/forelesninger.css";
import "./Tdt4120LearningAids.css";

type DerivationStep = { lines: string; text: string; cost: string };

function RuntimeExplanation({ example, pivot = false, caption, steps, result }: {
  example: (string | number)[];
  pivot?: boolean;
  caption: string;
  steps: DerivationStep[];
  result: string;
}) {
  return (
    <section className="runtime-explanation" aria-label="Utregning av kjøretid">
      <h3>Slik finner du kjøretiden</h3>
      <figure>
        <div className="runtime-example">
          {example.map((value, index) => (
            <span key={`${index}-${value}`} className={pivot && index === example.length - 1 ? "runtime-pivot" : undefined}>
              {value}
            </span>
          ))}
        </div>
        <figcaption><MathText>{caption}</MathText></figcaption>
      </figure>
      <ol>
        {steps.map(({ lines, text, cost }) => (
          <li key={lines}>
            <span className="runtime-lines">{lines}</span>
            <span><MathText>{text}</MathText></span>
            <strong className="runtime-cost"><MathText>{cost}</MathText></strong>
          </li>
        ))}
      </ol>
      <p className="runtime-result"><MathText>{result}</MathText></p>
    </section>
  );
}

const detailedExplanations: Record<string, FlashcardLearningAids["explanation"]> = {
  "insertion-best": <RuntimeExplanation example={[1, 2, 3, 4]}
      caption="Sortert input. For eksempel er 2 allerede større enn 1."
      steps={[
        { lines: "Linje 1", text: "Tell rundene fra $i=2$ til $n$.", cost: "$n-1$ runder" },
        { lines: "Linje 4–6", text: "Hver nøkkel er minst like stor som naboen til venstre. Første while-test er usann, og løkka stopper.", cost: "$0$ flytt" },
        { lines: "Linje 2–3, 7", text: "Resten av hver runde gjør et fast antall operasjoner.", cost: String.raw`$\Theta(1)$ per runde` },
      ]}
      result={String.raw`$(n-1)\cdot\Theta(1)=\Theta(n)$`} />,
  "insertion-worst": <RuntimeExplanation example={[4, 3, 2, 1]}
      caption="Omvendt sortert input. 3 flytter forbi 4. Deretter må 2 flytte forbi begge."
      steps={[
        { lines: "Linje 1", text: "Ved runde $i$ har nøkkelen $i-1$ elementer foran seg.", cost: "$n-1$ runder" },
        { lines: "Linje 4–6", text: "Alle foran er større. Løkka flytter dem én etter én helt til $j=0$. Dette er flest mulige flytt i runden.", cost: "$i-1$ flytt" },
        { lines: "Linje 2–3, 7", text: "Hver flytting koster konstant tid. Oppsett og innsetting bidrar med lineær tid totalt.", cost: String.raw`$1+2+\cdots+(n-1)$` },
      ]}
      result={String.raw`$1+2+\cdots+(n-1)=\frac{n(n-1)}2\quad\Rightarrow\quad\Theta(n^2)$`} />,
  partition: <RuntimeExplanation example={[5, 2, 4, 3]} pivot
      caption="Pivot er 3. De tre rutene før pivot sjekkes én gang hver."
      steps={[
        { lines: "Linje 1–2", text: "Les pivot i siste rute og initialiser grensen $i$.", cost: String.raw`$\Theta(1)$` },
        { lines: "Linje 3–6", text: "Sammenlign hver rute før pivot med pivoten. En eventuell oppdatering og et bytte tar konstant tid. Rekkefølgen endrer bare hvilke bytter som skjer.", cost: String.raw`$(n-1)\cdot\Theta(1)$` },
        { lines: "Linje 7–8", text: "Gjør det avsluttende byttet og returner pivots plass.", cost: String.raw`$\Theta(1)$` },
      ]}
      result={String.raw`$\Theta(1)+(n-1)\cdot\Theta(1)+\Theta(1)=\Theta(n)$`} />,
};

const cards = new Map(runtimeCards.map(card => [card.id, card]));

function buildAids({ slug, answer, example, caption, steps, work }: (typeof runtimeCards)[number]): FlashcardLearningAids {
  const learningAids = runtimeLearningAids(slug);
  const [first, second] = steps;
  return {
    ...learningAids,
    explanation: detailedExplanations[slug.slice("runtime-".length)] ?? (
      <RuntimeExplanation
        example={example.split(" → ")}
        caption={caption}
        steps={[
          { lines: "Steg 1", text: first, cost: "" },
          { lines: learningAids?.analysisLabel ?? "Steg 2", text: second, cost: work },
        ]}
        result={answer}
      />
    ),
  };
}

export default function Tdt4120LearningCard(props: PracticeCardProps) {
  const { flashcard } = props;
  const content = cards.get(flashcard.id);

  // Supabase remains the source for the card. A changed question or answer
  // may describe a different case, so avoid showing an outdated derivation.
  if (!content || content.question !== flashcard.question || content.answer !== flashcard.answer) {
    return <PracticeCardBody {...props} />;
  }

  const aids = buildAids(content);
  const explanation = flashcard.explanation === content.originalExplanation ? aids.explanation : undefined;
  return <PracticeCardBody {...props} learningAids={{ ...aids, explanation }} />;
}
