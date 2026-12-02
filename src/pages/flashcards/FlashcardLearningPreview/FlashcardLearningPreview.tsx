import { useContext, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FlashcardPractice } from "../../../components/flashcards/FlashcardPractice/FlashcardPractice";
import type { FlashcardLearningAids } from "../../../components/flashcards/FlashcardLearningAids/FlashcardLearningAids";
import { MathText } from "../../../components/common/MathText/MathText";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { COURSE_LECTURES } from "../../../data/tdt4120-forelesninger/lectureIndex";
import { runtimeCards } from "./runtimeCards";
import { runtimeLearningAids } from "./runtimeAids";
import type { FlashcardProgress } from "../../../services/study/flashcardProgressService";
import type { DatabaseFlashcard } from "../../../services/study/flashcardsService";
import "../../../data/tdt4120-forelesninger/forelesninger.css";
import "./FlashcardLearningPreview.css";

const cards = runtimeCards.map<DatabaseFlashcard>(({ id, slug, question, answer, distractors }) => ({
  id, slug, question, answer, distractors: [...distractors], subjectId: "tdt4120", multipleChoice: true,
  topicId: "", topicName: "", subtopicId: "", subtopicName: "",
  questionImagePath: null, answerImagePath: null, examTask: null,
  explanation: null, figureKey: null, createdAt: "",
}));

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

const prototypeExplanations: Record<string, FlashcardLearningAids["explanation"]> = {
  "insertion-best": <RuntimeExplanation example={[1, 2, 3, 4]}
      caption="Sortert input. For eksempel er 2 allerede større enn 1."
      steps={[
        { lines: "Linje 1", text: "Tell rundene fra $i=2$ til $n$.", cost: "$n-1$ runder" },
        { lines: "Linje 4–6", text: "Hver nøkkel er minst like stor som naboen til venstre. Første sjekk stopper løkka.", cost: "$0$ flytt" },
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

const aids = Object.fromEntries(runtimeCards.map(({ id, slug, answer, example, caption, steps, work }) => {
  const learningAids = runtimeLearningAids(slug);
  const [first, second] = steps;
  return [
    id,
    {
      ...learningAids,
      explanation: prototypeExplanations[slug.slice("runtime-".length)] ?? (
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
    },
  ];
}));

const lectures = COURSE_LECTURES.map(({ no, title }) => ({
  no, title, cards: cards.filter((_, index) => runtimeCards[index].lecture === no),
}));

export default function FlashcardLearningPreview() {
  const { user } = useContext(AuthContext);
  const [search, setSearch] = useSearchParams();
  const selected = search.get("ov");
  const cardMatch = cards.find(card => card.slug === selected);
  const selection = selected === "alle" ? cards
    : cardMatch ? [cardMatch] : lectures.find(lecture => lecture.no === selected)?.cards;
  const storageKey = `teorem-learning-preview:${user?.id}`;
  const [progress, setProgress] = useState(() => {
    try {
      return new Map<string, FlashcardProgress>(JSON.parse(localStorage.getItem(storageKey) ?? "[]"));
    } catch {
      return new Map<string, FlashcardProgress>();
    }
  });

  function select(id: string | null) {
    const next = new URLSearchParams(search);
    if (id) next.set("ov", id);
    else next.delete("ov");
    setSearch(next);
  }

  if (!selection) {
    return (
      <main className="page-container">
        <p className="page-label">Flashcards · lokal forhåndsvisning</p>
        <h1>Kjøretider i TDT4120</h1>
        <p className="page-description">Vurderinger i denne forhåndsvisningen lagres i nettleseren.</p>
        <button type="button" className="flashcard-primary-button" onClick={() => select("alle")}>Øv på alle {cards.length} kort</button>
        <div className="runtime-lecture-list">
          {lectures.map(({ no, title, cards: lectureCards }) => (
            <details key={no}>
              <summary>{no}. {title} · {lectureCards.length} kort</summary>
              <button type="button" className="flashcard-secondary-button" onClick={() => select(no)}>Øv på forelesning {no}</button>
              <ul>
                {lectureCards.map(card => (
                  <li key={card.id}>
                    <button type="button" className="flashcard-secondary-button" onClick={() => select(card.slug)}>
                      <MathText>{card.question}</MathText>
                    </button>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
        <p><Link to="/fag/tdt4120/flashcards">Til fagets vanlige flashcards</Link></p>
      </main>
    );
  }

  return (
    <div className="flashcard-learning-preview">
      <FlashcardPractice
        key={selected}
        title="Kjøretider · lokal forhåndsvisning"
        flashcards={selection}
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
        onExit={() => select(null)}
      />
    </div>
  );
}
