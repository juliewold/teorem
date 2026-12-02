import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { FlashcardPractice } from "../../../components/flashcards/FlashcardPractice/FlashcardPractice";
import type { FlashcardLearningAids } from "../../../components/flashcards/FlashcardLearningAids/FlashcardLearningAids";
import { MathText } from "../../../components/common/MathText/MathText";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { InsertionCode, SimInsertion } from "../../../data/tdt4120-forelesninger/forelesning-01/lec1-insertion-sim";
import { PartitionCode, SimPartition } from "../../../data/tdt4120-forelesninger/forelesning-03/lec3-qsort";
import type { FlashcardProgress } from "../../../services/study/flashcardProgressService";
import type { DatabaseFlashcard } from "../../../services/study/flashcardsService";
import "../../../data/tdt4120-forelesninger/forelesninger.css";
import "./FlashcardLearningPreview.css";

const cards = [
  {
    id: "insertion-best",
    question: "Hva er kjøretiden til Insertion-Sort i beste tilfelle?",
    answer: String.raw`$\Theta(n)$`,
    distractors: [String.raw`$\Theta(1)$`, String.raw`$\Theta(n\lg n)$`, String.raw`$\Theta(n^2)$`],
  },
  {
    id: "insertion-worst",
    question: "Hva er kjøretiden til Insertion-Sort i verste tilfelle?",
    answer: String.raw`$\Theta(n^2)$`,
    distractors: [String.raw`$\Theta(n)$`, String.raw`$\Theta(n\lg n)$`, String.raw`$\Theta(\lg n)$`],
  },
  {
    id: "partition",
    question: "Hva er kjøretiden til Partition på en deltabell med $n$ elementer?",
    answer: String.raw`$\Theta(n)$`,
    distractors: [String.raw`$\Theta(1)$`, String.raw`$\Theta(\lg n)$`, String.raw`$\Theta(n\lg n)$`],
  },
].map<DatabaseFlashcard>((card) => ({
  ...card, slug: card.id, subjectId: "tdt4120", multipleChoice: true,
  topicId: "", topicName: "", subtopicId: "", subtopicName: "",
  questionImagePath: null, answerImagePath: null, examTask: null,
  explanation: null, figureKey: null, createdAt: "",
}));

function SortedInsertion({ showCode }: { showCode: boolean }) {
  return <div className="fl-root"><SimInsertion order="ascending" showCode={showCode} /></div>;
}
function PartitionSimulation({ showCode }: { showCode: boolean }) {
  return <div className="fl-root"><SimPartition showCode={showCode} /></div>;
}
function ReverseInsertion({ showCode }: { showCode: boolean }) {
  return <div className="fl-root"><SimInsertion order="descending" showCode={showCode} /></div>;
}

type DerivationStep = { lines: string; text: string; cost: string };

function RuntimeExplanation({ example, pivot = false, caption, steps, result }: {
  example: number[];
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
            <span key={value} className={pivot && index === example.length - 1 ? "runtime-pivot" : undefined}>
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

const aids: Readonly<Record<string, FlashcardLearningAids>> = {
  "insertion-best": {
    Pseudocode: InsertionCode,
    Simulation: SortedInsertion,
    analysisLines: ["1", "4"],
    explanation: <RuntimeExplanation example={[1, 2, 3, 4]}
      caption="Sortert input. For eksempel er 2 allerede større enn 1."
      steps={[
        { lines: "Linje 1", text: "Tell rundene fra $i=2$ til $n$.", cost: "$n-1$ runder" },
        { lines: "Linje 4–6", text: "Hver nøkkel er minst like stor som naboen til venstre. Første sjekk stopper løkka.", cost: "$0$ flytt" },
        { lines: "Linje 2–3, 7", text: "Resten av hver runde gjør et fast antall operasjoner.", cost: String.raw`$\Theta(1)$ per runde` },
      ]}
      result={String.raw`$(n-1)\cdot\Theta(1)=\Theta(n)$`} />,
  },
  "insertion-worst": {
    Pseudocode: InsertionCode,
    Simulation: ReverseInsertion,
    analysisLines: ["4", "5", "6"],
    explanation: <RuntimeExplanation example={[4, 3, 2, 1]}
      caption="Omvendt sortert input. 3 flytter forbi 4. Deretter må 2 flytte forbi begge."
      steps={[
        { lines: "Linje 1", text: "Ved runde $i$ har nøkkelen $i-1$ elementer foran seg.", cost: "$n-1$ runder" },
        { lines: "Linje 4–6", text: "Alle foran er større. Løkka flytter dem én etter én helt til $j=0$. Dette er flest mulige flytt i runden.", cost: "$i-1$ flytt" },
        { lines: "Linje 2–3, 7", text: "Hver flytting koster konstant tid. Oppsett og innsetting bidrar med lineær tid totalt.", cost: String.raw`$1+2+\cdots+(n-1)$` },
      ]}
      result={String.raw`$1+2+\cdots+(n-1)=\frac{n(n-1)}2\quad\Rightarrow\quad\Theta(n^2)$`} />,
  },
  partition: {
    Pseudocode: PartitionCode,
    Simulation: PartitionSimulation,
    analysisLines: ["P3", "P4", "P7"],
    explanation: <RuntimeExplanation example={[5, 2, 4, 3]} pivot
      caption="Pivot er 3. De tre rutene før pivot sjekkes én gang hver."
      steps={[
        { lines: "Linje 1–2", text: "Les pivot i siste rute og initialiser grensen $i$.", cost: String.raw`$\Theta(1)$` },
        { lines: "Linje 3–6", text: "Sammenlign hver rute før pivot med pivoten. En eventuell oppdatering og et bytte tar konstant tid. Rekkefølgen endrer bare hvilke bytter som skjer.", cost: String.raw`$(n-1)\cdot\Theta(1)$` },
        { lines: "Linje 7–8", text: "Gjør det avsluttende byttet og returner pivots plass.", cost: String.raw`$\Theta(1)$` },
      ]}
      result={String.raw`$\Theta(1)+(n-1)\cdot\Theta(1)+\Theta(1)=\Theta(n)$`} />,
  },
};

export default function FlashcardLearningPreview() {
  const { user } = useContext(AuthContext);
  const storageKey = `teorem-learning-preview:${user?.id}`;
  const [practising, setPractising] = useState(true);
  const [progress, setProgress] = useState(() => {
    try {
      return new Map<string, FlashcardProgress>(JSON.parse(localStorage.getItem(storageKey) ?? "[]"));
    } catch {
      return new Map<string, FlashcardProgress>();
    }
  });

  if (!practising) {
    return (
      <main className="page-container">
        <h1>Kjøretider · lokal prototype</h1>
        <button type="button" className="flashcard-primary-button" onClick={() => setPractising(true)}>Start øving</button>
        <p><Link to="/fag/tdt4120/flashcards">Til fagets flashcards</Link></p>
      </main>
    );
  }

  return (
    <div className="flashcard-learning-preview">
      <FlashcardPractice
        title="Kjøretider · lokal prototype"
        flashcards={cards}
        learningAids={aids}
        progress={progress}
        persistRating={async (id, rating) => {
          const next = new Map(progress);
          if (rating) next.set(id, rating);
          else next.delete(id);
          localStorage.setItem(storageKey, JSON.stringify([...next]));
        }}
        onProgressChange={(id, rating) => setProgress((current) => {
          const next = new Map(current);
          if (rating) next.set(id, rating);
          else next.delete(id);
          return next;
        })}
        onExit={() => setPractising(false)}
      />
    </div>
  );
}
