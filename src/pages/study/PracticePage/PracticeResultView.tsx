import { Button } from "../../../components/ui/Button/Button";
import { ChevronRight, RotateCcw, CheckCircle2, XCircle, ChevronDown } from "lucide-react";
import { MathText } from "../../../components/common/MathText/MathText";
import type { PracticeQuestion } from "../../../subjects/practiceQuestions";
import { describeCorrectAnswer } from "../../../services/practice/practiceAnswerRules";
import type { StoredPracticeAnswer } from "../../../services/practice/practiceStorage";
import type { ReactNode, SetStateAction } from "react";

export type PracticeResultViewProps = {
  /** Tells the reader if something could not be saved. */
  saveStatus: ReactNode;
  sessionQuestions: PracticeQuestion[];
  correctAnswers: number;
  completedAnswers: StoredPracticeAnswer[];
  setExpandedResultQuestions: (value: SetStateAction<Set<string>>) => void;
  expandedResultQuestions: Set<string>;
  toggleResultQuestion: (questionId: string) => void;
  handleRestart: () => void;
};

export function PracticeResultView({
  saveStatus,
  sessionQuestions,
  correctAnswers,
  completedAnswers,
  setExpandedResultQuestions,
  expandedResultQuestions,
  toggleResultQuestion,
  handleRestart,
}: PracticeResultViewProps) {
  const percentage =
    sessionQuestions.length === 0
      ? 0
      : Math.round((correctAnswers / sessionQuestions.length) * 100);

  const topicResults = sessionQuestions.reduce<
    Record<
      string,
      {
        total: number;
        correct: number;
      }
    >
  >((results, question) => {
    const storedAnswer = completedAnswers.find(
      (answer) => answer.questionId === question.id,
    );

    if (!results[question.topic]) {
      results[question.topic] = {
        total: 0,
        correct: 0,
      };
    }

    results[question.topic].total += 1;

    if (storedAnswer?.correct) {
      results[question.topic].correct += 1;
    }

    return results;
  }, {});

  const sortedTopicResults = Object.entries(topicResults).sort(
    ([topicA], [topicB]) => topicA.localeCompare(topicB, "nb"),
  );

  const resultTitle =
    percentage === 100
      ? "Perfekt resultat!"
      : percentage >= 80
        ? "Veldig bra jobbet!"
        : percentage >= 60
          ? "Bra jobbet!"
          : "God øving!";

  const resultMessage =
    percentage === 100
      ? "Du svarte riktig på alle oppgavene."
      : percentage >= 80
        ? "Du har svært god kontroll på dette stoffet."
        : percentage >= 60
          ? "Du er på god vei. Se gjennom oppgavene du bommet på."
          : "Se gjennom forklaringene under og prøv gjerne en ny økt.";

  return (
    <main className="practice-page page-container">
      {saveStatus}

      <section className="ui-panel result-section">
        <div className="result-heading">
          <p className="page-label">Resultat</p>

          <h1>{resultTitle}</h1>

          <p>{resultMessage}</p>
        </div>

        <div className="result-summary-grid">
          <div className="result-summary-card">
            <span>Riktige svar</span>

            <strong>
              {correctAnswers} av {sessionQuestions.length}
            </strong>
          </div>

          <div className="result-summary-card">
            <span>Treffprosent</span>
            <strong>{percentage}%</strong>
          </div>

          <div className="result-summary-card">
            <span>Feil svar</span>

            <strong>{sessionQuestions.length - correctAnswers}</strong>
          </div>
        </div>
        <div className="result-topic-section">
          <div className="result-topic-heading">
            <div>
              <p className="page-label">Temaresultater</p>
              <h2>Resultat per tema</h2>
            </div>

            <span>{sortedTopicResults.length} temaer</span>
          </div>

          <div className="ui-rows result-topic-list">
            {sortedTopicResults.map(([topic, topicResult]) => {
              const topicPercentage = Math.round(
                (topicResult.correct / topicResult.total) * 100,
              );

              return (
                <div key={topic} className="result-topic-card">
                  <div className="result-topic-card-header">
                    <div>
                      <strong>{topic}</strong>

                      <span>
                        {topicResult.correct} av {topicResult.total} riktige
                      </span>
                    </div>

                    <strong>{topicPercentage}%</strong>
                  </div>

                  <div className="result-topic-progress">
                    <div
                      className="result-topic-progress-fill"
                      style={{
                        width: `${topicPercentage}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="result-review">
          <div className="result-review-heading">
            <div>
              <p className="page-label">Gjennomgang</p>

              <h2>Se gjennom oppgavene</h2>
            </div>

            <div className="result-review-actions">
              <span>{sessionQuestions.length} oppgaver</span>

              <Button variant="quiet" size="small" className="secondary-button"
                onClick={() =>
                  setExpandedResultQuestions(
                    new Set(sessionQuestions.map((question) => question.id)),
                  )
                }
              >
                Åpne alle
              </Button>

              <Button variant="quiet" size="small" className="secondary-button"
                onClick={() => setExpandedResultQuestions(new Set())}
              >
                Lukk alle
              </Button>
            </div>
          </div>

          <div className="result-question-list">
            {sessionQuestions.map((question, index) => {
              const storedAnswer = completedAnswers.find(
                (answer) => answer.questionId === question.id,
              );

              const answerWasCorrect = storedAnswer?.correct ?? false;

              const isExpanded = expandedResultQuestions.has(question.id);

              return (
                <article
                  key={question.id}
                  className={`result-question-card ${
                    answerWasCorrect
                      ? "result-question-correct"
                      : "result-question-wrong"
                  } ${isExpanded ? "result-question-expanded" : ""}`}
                >
                  <button
                    type="button"
                    className="result-question-toggle"
                    aria-expanded={isExpanded}
                    onClick={() => toggleResultQuestion(question.id)}
                  >
                    <div className="result-question-header">
                      <div>
                        {answerWasCorrect ? (
                          <CheckCircle2 size={21} />
                        ) : (
                          <XCircle size={21} />
                        )}

                        <strong>Oppgave {index + 1}</strong>
                      </div>

                      <div className="result-question-meta">
                        <span>{question.topic}</span>

                        {isExpanded ? (
                          <ChevronDown size={19} />
                        ) : (
                          <ChevronRight size={19} />
                        )}
                      </div>
                    </div>

                    <h3>
                      <MathText>{question.question}</MathText>
                    </h3>
                  </button>

                  {isExpanded && (
                    <div className="result-question-content">
                      <div className="result-answer-grid">
                        <div
                          className={
                            answerWasCorrect
                              ? "result-user-answer-correct"
                              : "result-user-answer-wrong"
                          }
                        >
                          <span>Ditt svar</span>

                          <strong>
                            <MathText>
                              {storedAnswer?.userAnswer || "Ikke besvart"}
                            </MathText>
                          </strong>
                        </div>

                        <div className="result-correct-answer">
                          <span>Riktig svar</span>

                          <strong>
                            <MathText>
                              {describeCorrectAnswer(question)}
                            </MathText>
                          </strong>
                        </div>
                      </div>

                      <div className="result-explanation">
                        <strong>Forklaring</strong>

                        <p>
                          <MathText>{question.explanation}</MathText>
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        <Button className="start-practice-button result-restart-button"
          onClick={handleRestart}
        >
          <RotateCcw size={18} />
          Start ny økt
        </Button>
      </section>
    </main>
  );
}
