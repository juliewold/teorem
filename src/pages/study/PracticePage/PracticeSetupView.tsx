import { Alert } from "../../../components/ui/Alert/Alert";
import { Button } from "../../../components/ui/Button/Button";
import { SubjectPageHeader } from "../../../components/subjects/SubjectPageHeader/SubjectPageHeader";
import { Braces, Terminal, BookOpen, Check, ChevronRight, Clock3, Layers3, ListChecks, Play, RotateCcw, SlidersHorizontal, Sparkles, Target, Brain, ChevronDown, History, Trash2 } from "lucide-react";
import type { StoredActivePracticeSession } from "../../../services/practice/practiceActiveSession";
import type { PracticeSelectionMode } from "../../../services/practice/practiceQuestionSelection";
import type { ReactNode, SetStateAction } from "react";
import type { QuestionType, Difficulty, QuestionAmount } from "./practiceTypes";
import type { PracticeQuestion } from "../../../subjects/practiceQuestions";
import type { PracticeTopicStatistic } from "../../../services/practice/practiceStatistics";
import type { TopicMasteryStatistics } from "../../../services/practice/practiceQuestionProgress";

export type PracticeSetupViewProps = {
  /** Tells the reader if something could not be saved. */
  saveStatus: ReactNode;
  /** The subject's reference material, when it has one. */
  aids?: ReactNode;
  subjectId: string | undefined;
  activeSession: StoredActivePracticeSession | null;
  handleContinueActiveSession: () => void;
  handleDeleteActiveSession: () => void;
  selectedTopics: string[];
  topics: string[];
  selectAllTopics: () => void;
  clearAllTopics: () => void;
  topicGroups: readonly { title: string; topics: readonly string[] }[];
  toggleTopic: (topic: string) => void;
  selectionMode: PracticeSelectionMode;
  setSelectionMode: (value: SetStateAction<PracticeSelectionMode>) => void;
  questionType: QuestionType;
  setQuestionType: (value: SetStateAction<QuestionType>) => void;
  difficulty: Difficulty;
  setDifficulty: (value: SetStateAction<Difficulty>) => void;
  questionAmount: QuestionAmount;
  setQuestionAmount: (value: SetStateAction<QuestionAmount>) => void;
  modeAvailableQuestions: PracticeQuestion[];
  selectedModeLabel: string;
  selectedQuestionTypeLabel: string;
  selectedDifficultyLabel: string;
  actualQuestionAmount: number;
  estimatedMinutes: number;
  incorrectQuestions: PracticeQuestion[];
  handleStartMistakePractice: () => void;
  statistics: { totalSessions: number; totalQuestions: number; correctAnswers: number; accuracy: number; bestSession: number };
  resetTopic: string;
  setResetTopic: (value: SetStateAction<string>) => void;
  handleResetTopic: () => void;
  handleResetSubject: () => void;
  handleResetEverything: () => void;
  handleStartPractice: () => void;
  topicStatistics: PracticeTopicStatistic[];
  groupedTopicStatistics: { statistics: PracticeTopicStatistic[]; title: string; topics: readonly string[] }[];
  groupedMasteryStatistics: { statistics: TopicMasteryStatistics[]; title: string; topics: readonly string[] }[];
};

export function PracticeSetupView({
  saveStatus,
  aids,
  subjectId,
  activeSession,
  handleContinueActiveSession,
  handleDeleteActiveSession,
  selectedTopics,
  topics,
  selectAllTopics,
  clearAllTopics,
  topicGroups,
  toggleTopic,
  selectionMode,
  setSelectionMode,
  questionType,
  setQuestionType,
  difficulty,
  setDifficulty,
  questionAmount,
  setQuestionAmount,
  modeAvailableQuestions,
  selectedModeLabel,
  selectedQuestionTypeLabel,
  selectedDifficultyLabel,
  actualQuestionAmount,
  estimatedMinutes,
  incorrectQuestions,
  handleStartMistakePractice,
  statistics,
  resetTopic,
  setResetTopic,
  handleResetTopic,
  handleResetSubject,
  handleResetEverything,
  handleStartPractice,
  topicStatistics,
  groupedTopicStatistics,
  groupedMasteryStatistics,
}: PracticeSetupViewProps) {
  return (
    <main className="practice-page page-container">
      {saveStatus}

      <SubjectPageHeader subjectId={subjectId} title="Oppgaver"
        description="Sett sammen en øvingsøkt. Velg tema, oppgavetype og nivå, så lager vi en variert økt tilpasset valgene dine." />

      {aids}

      {activeSession && (
        <section className="ui-card active-session-card">
          <div className="active-session-information">
            <div className="active-session-icon">
              <History size={22} />
            </div>

            <div>
              <p className="page-label">Påbegynt økt</p>

              <h2>Fortsett der du slapp</h2>

              <p>
                Du har fullført {activeSession.answers.length} av{" "}
                {activeSession.questionIds.length} oppgaver.
              </p>

              <span>
                Sist lagret{" "}
                {new Date(activeSession.updatedAt).toLocaleString("nb-NO", {
                  dateStyle: "short",
                  timeStyle: "short",
                })}
              </span>
            </div>
          </div>

          <div className="active-session-actions">
            <Button className="start-practice-button active-session-continue"
              onClick={handleContinueActiveSession}
            >
              <Play size={18} />
              Fortsett økten
            </Button>

            <Button variant="quiet" size="small" className="secondary-button active-session-delete"
              onClick={handleDeleteActiveSession}
            >
              <Trash2 size={17} />
              Slett økten
            </Button>
          </div>
        </section>
      )}

      <div className="practice-setup-layout">
        <div className="practice-settings">
          <section className="ui-panel practice-section">
            <div className="practice-section-title">
              <div className="practice-step-number">1</div>

              <div>
                <h2>Velg tema</h2>

                <p>Velg ett eller flere temaer du vil øve på.</p>
              </div>
            </div>

            <div className="practice-section-header">
              <p className="selection-count">
                {selectedTopics.length} av {topics.length} temaer valgt
              </p>

              <div className="topic-actions">
                <Button variant="quiet" size="small" className="secondary-button"
                  onClick={selectAllTopics}
                >
                  Velg alle
                </Button>

                <Button variant="quiet" size="small" className="secondary-button"
                  onClick={clearAllTopics}
                >
                  Fjern alle
                </Button>
              </div>
            </div>

            {topicGroups.map((group) => (
              <div key={group.title} className="topic-group">
                <div className="topic-group-header">
                  <h3>{group.title}</h3>

                  <span>{group.topics.length} tema</span>
                </div>

                <div className="topics-grid">
                  {group.topics.map((topic) => {
                    const isSelected = selectedTopics.includes(topic);

                    return (
                      <label
                        key={topic}
                        className={`topic-card ${
                          isSelected ? "topic-card-selected" : ""
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleTopic(topic)}
                        />

                        <span className="topic-check">
                          {isSelected && <Check size={15} />}
                        </span>

                        <span>{topic}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </section>

          <section className="ui-panel practice-section">
            <div className="practice-section-title">
              <div className="practice-step-number">2</div>

              <div>
                <h2>Velg øvingsmodus</h2>
                <p>Bestem hvordan oppgavene skal velges ut.</p>
              </div>
            </div>

            <div className="option-grid practice-mode-grid">
              <label
                className={`option-card ${
                  selectionMode === "recommended" ? "option-card-selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="selection-mode"
                  checked={selectionMode === "recommended"}
                  onChange={() => setSelectionMode("recommended")}
                />

                <div className="option-card-icon">
                  <Sparkles size={21} />
                </div>

                <div>
                  <strong>Anbefalt</strong>
                  <span>Prioriterer nye oppgaver og det du bør repetere</span>
                </div>
              </label>

              <label
                className={`option-card ${
                  selectionMode === "new" ? "option-card-selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="selection-mode"
                  checked={selectionMode === "new"}
                  onChange={() => setSelectionMode("new")}
                />

                <div className="option-card-icon">
                  <BookOpen size={21} />
                </div>

                <div>
                  <strong>Nye oppgaver</strong>
                  <span>Viser bare oppgaver du ikke har besvart før</span>
                </div>
              </label>

              <label
                className={`option-card ${
                  selectionMode === "review" ? "option-card-selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="selection-mode"
                  checked={selectionMode === "review"}
                  onChange={() => setSelectionMode("review")}
                />

                <div className="option-card-icon">
                  <Brain size={21} />
                </div>

                <div>
                  <strong>Repetisjon</strong>
                  <span>Viser oppgaver der det siste svaret var feil</span>
                </div>
              </label>

              <label
                className={`option-card ${
                  selectionMode === "random" ? "option-card-selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="selection-mode"
                  checked={selectionMode === "random"}
                  onChange={() => setSelectionMode("random")}
                />

                <div className="option-card-icon">
                  <RotateCcw size={21} />
                </div>

                <div>
                  <strong>Tilfeldig</strong>
                  <span>Alle passende oppgaver har lik sjanse</span>
                </div>
              </label>
            </div>
          </section>

          <section className="ui-panel practice-section">
            <div className="practice-section-title">
              <div className="practice-step-number">3</div>

              <div>
                <h2>Velg oppgavetype</h2>

                <p>Bland oppgavetyper eller fokuser på én type.</p>
              </div>
            </div>

            <div className="option-grid">
              <label
                className={`option-card ${
                  questionType === "mixed" ? "option-card-selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="question-type"
                  checked={questionType === "mixed"}
                  onChange={() => setQuestionType("mixed")}
                />

                <div className="option-card-icon">
                  <Layers3 size={21} />
                </div>

                <div>
                  <strong>Blandet</strong>
                  <span>Alle oppgavetyper</span>
                </div>
              </label>

              <label
                className={`option-card ${
                  questionType === "multiple-choice"
                    ? "option-card-selected"
                    : ""
                }`}
              >
                <input
                  type="radio"
                  name="question-type"
                  checked={questionType === "multiple-choice"}
                  onChange={() => setQuestionType("multiple-choice")}
                />

                <div className="option-card-icon">
                  <ListChecks size={21} />
                </div>

                <div>
                  <strong>Flervalg</strong>
                  <span>Velg mellom flere alternativer</span>
                </div>
              </label>

              <label
                className={`option-card ${
                  questionType === "number-answer" ? "option-card-selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="question-type"
                  checked={questionType === "number-answer"}
                  onChange={() => setQuestionType("number-answer")}
                />

                <div className="option-card-icon">
                  <BookOpen size={21} />
                </div>

                <div>
                  <strong>Tallsvar</strong>
                  <span>Skriv inn svaret selv</span>
                </div>
              </label>
              <label
                className={`option-card ${
                  questionType === "true-false-error" ? "option-card-selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="question-type"
                  checked={questionType === "true-false-error"}
                  onChange={() => setQuestionType("true-false-error")}
                />

                <div className="option-card-icon">
                  <Brain size={21} />
                </div>

                <div>
                  <strong>True, False eller Error</strong>
                  <span>Hva gir uttrykket i koden?</span>
                </div>
              </label>
              <label
                className={`option-card ${
                  questionType === "fill-in" ? "option-card-selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="question-type"
                  checked={questionType === "fill-in"}
                  onChange={() => setQuestionType("fill-in")}
                />

                <div className="option-card-icon">
                  <Braces size={21} />
                </div>

                <div>
                  <strong>Utfylling</strong>
                  <span>Fyll inn det som mangler i koden</span>
                </div>
              </label>
              <label
                className={`option-card ${
                  questionType === "code" ? "option-card-selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="question-type"
                  checked={questionType === "code"}
                  onChange={() => setQuestionType("code")}
                />

                <div className="option-card-icon">
                  <Terminal size={21} />
                </div>

                <div>
                  <strong>Programmering</strong>
                  <span>Skriv kode som tester sjekker</span>
                </div>
              </label>
            </div>
          </section>

          <section className="ui-panel practice-section">
            <div className="practice-section-title">
              <div className="practice-step-number">4</div>

              <div>
                <h2>Velg vanskelighetsgrad</h2>

                <p>Tilpass nivået til det du ønsker å trene på.</p>
              </div>
            </div>

            <div className="option-grid difficulty-grid">
              <label
                className={`option-card ${
                  difficulty === "mixed" ? "option-card-selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="difficulty"
                  checked={difficulty === "mixed"}
                  onChange={() => setDifficulty("mixed")}
                />

                <div>
                  <strong>Blandet</strong>
                  <span>Alle nivåer</span>
                </div>
              </label>

              <label
                className={`option-card ${
                  difficulty === "easy" ? "option-card-selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="difficulty"
                  checked={difficulty === "easy"}
                  onChange={() => setDifficulty("easy")}
                />

                <div>
                  <strong>Lett</strong>
                  <span>Grunnleggende</span>
                </div>
              </label>

              <label
                className={`option-card ${
                  difficulty === "medium" ? "option-card-selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="difficulty"
                  checked={difficulty === "medium"}
                  onChange={() => setDifficulty("medium")}
                />

                <div>
                  <strong>Middels</strong>
                  <span>Eksamensnivå</span>
                </div>
              </label>

              <label
                className={`option-card ${
                  difficulty === "hard" ? "option-card-selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="difficulty"
                  checked={difficulty === "hard"}
                  onChange={() => setDifficulty("hard")}
                />

                <div>
                  <strong>Vanskelig</strong>
                  <span>Mer krevende</span>
                </div>
              </label>
            </div>
          </section>

          <section className="ui-panel practice-section">
            <div className="practice-section-title">
              <div className="practice-step-number">5</div>

              <div>
                <h2>Velg lengde på økten</h2>

                <p>Ta en kort økt eller jobb deg gjennom alle oppgavene.</p>
              </div>
            </div>

            <div className="amount-options">
              {[5, 10, 20].map((amount) => (
                <label
                  key={amount}
                  className={`amount-card ${
                    questionAmount === amount ? "amount-card-selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="question-amount"
                    checked={questionAmount === amount}
                    onChange={() => setQuestionAmount(amount as QuestionAmount)}
                  />

                  <strong>{amount}</strong>
                  <span>oppgaver</span>
                </label>
              ))}

              <label
                className={`amount-card ${
                  questionAmount === "all" ? "amount-card-selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="question-amount"
                  checked={questionAmount === "all"}
                  onChange={() => setQuestionAmount("all")}
                />

                <strong>Alle</strong>
                <span>
                  {modeAvailableQuestions.length > 0
                    ? `${modeAvailableQuestions.length} oppgaver`
                    : "ingen tilgjengelige"}
                </span>
              </label>
            </div>
          </section>
        </div>

        <aside className="ui-panel practice-summary-card">
          <div className="practice-summary-heading">
            <div className="practice-summary-icon">
              <Target size={22} />
            </div>

            <div>
              <p>Økten din</p>
              <h2>Oppsummering</h2>
            </div>
          </div>

          <div className="practice-summary-list">
            <div className="practice-summary-row">
              <div>
                <Sparkles size={18} />
                <span>Øvingsmodus</span>
              </div>

              <strong>{selectedModeLabel}</strong>
            </div>

            <div className="practice-summary-row">
              <div>
                <SlidersHorizontal size={18} />
                <span>Temaer</span>
              </div>

              <strong>{selectedTopics.length}</strong>
            </div>

            <div className="practice-summary-row">
              <div>
                <Layers3 size={18} />
                <span>Oppgavetype</span>
              </div>

              <strong>{selectedQuestionTypeLabel}</strong>
            </div>

            <div className="practice-summary-row">
              <div>
                <Target size={18} />
                <span>Nivå</span>
              </div>

              <strong>{selectedDifficultyLabel}</strong>
            </div>

            <div className="practice-summary-row">
              <div>
                <ListChecks size={18} />
                <span>Oppgaver</span>
              </div>

              <strong>{actualQuestionAmount}</strong>
            </div>

            <div className="practice-summary-row">
              <div>
                <Clock3 size={18} />
                <span>Estimert tid</span>
              </div>

              <strong>ca. {estimatedMinutes} min</strong>
            </div>
          </div>

          {selectedTopics.length === 0 && (
            <Alert tone="warning">
              Velg minst ett tema for å starte.
            </Alert>
          )}

          {selectedTopics.length > 0 && modeAvailableQuestions.length === 0 && (
            <Alert tone="warning">
              Det finnes ingen oppgaver som passer til temaene, filtrene og
              øvingsmodusen du har valgt.
            </Alert>
          )}

          {selectedTopics.length > 0 && modeAvailableQuestions.length > 0 && (
            <div className="available-question-count">
              <Check size={17} />

              <span>
                {modeAvailableQuestions.length} oppgaver passer til valgene
                dine.
              </span>
            </div>
          )}

          {questionAmount !== "all" &&
            modeAvailableQuestions.length > 0 &&
            modeAvailableQuestions.length < questionAmount && (
              <p className="practice-info">
                Du har valgt {questionAmount} oppgaver, men bare{" "}
                {modeAvailableQuestions.length} passer. Økten vil derfor
                inneholde {modeAvailableQuestions.length}.
              </p>
            )}

          <div className="mistake-practice-card">
            <div className="mistake-practice-heading">
              <div className="mistake-practice-icon">
                <Brain size={20} />
              </div>

              <div>
                <strong>Feiløving</strong>

                <span>
                  {incorrectQuestions.length === 0
                    ? "Ingen oppgaver trenger repetisjon"
                    : `${incorrectQuestions.length} ${
                        incorrectQuestions.length === 1
                          ? "oppgave trenger"
                          : "oppgaver trenger"
                      } repetisjon`}
                </span>
              </div>
            </div>

            <Button variant="quiet" size="small" className="secondary-button mistake-practice-button"
              disabled={incorrectQuestions.length === 0}
              onClick={handleStartMistakePractice}
            >
              Start feiløving
              <ChevronRight size={17} />
            </Button>
          </div>

          <hr className="practice-divider" />

          <div className="practice-stats">
            <div className="practice-stats-header">
              <div>
                <p className="practice-stats-label">Progresjon</p>
                <h3>Din statistikk</h3>
              </div>
            </div>

            <div className="practice-stats-grid">
              <article className="practice-stat-card">
                <strong>{statistics.totalSessions}</strong>
                <span>Økter</span>
              </article>

              <article className="practice-stat-card">
                <strong>{statistics.totalQuestions}</strong>
                <span>Besvarte oppgaver</span>
              </article>

              <article className="practice-stat-card">
                <strong>{statistics.accuracy}%</strong>
                <span>Treffprosent</span>
              </article>

              <article className="practice-stat-card">
                <strong>{statistics.bestSession}%</strong>
                <span>Beste økt</span>
              </article>
            </div>
          </div>
          <details className="practice-data-management">
            <summary>
              <span>Administrer statistikk</span>
              <ChevronDown size={17} />
            </summary>

            <div className="practice-data-management-content">
              <div className="practice-reset-topic">
                <label htmlFor="reset-practice-topic">Nullstill ett tema</label>

                <select
                  id="reset-practice-topic"
                  value={resetTopic}
                  onChange={(event) => setResetTopic(event.target.value)}
                >
                  {topics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>

                <Button variant="quiet" size="small" className="secondary-button reset-data-button"
                  disabled={!resetTopic}
                  onClick={handleResetTopic}
                >
                  Nullstill valgt tema
                </Button>
              </div>

              <Button variant="quiet" size="small" className="secondary-button reset-data-button"
                onClick={handleResetSubject}
              >
                Nullstill hele faget
              </Button>

              <Button variant="dangerSoft" size="small" className="secondary-button reset-data-button"
                onClick={handleResetEverything}
              >
                <Trash2 size={16} />
                Slett all oppgavehistorikk
              </Button>
            </div>
          </details>

          <Button className="start-practice-button practice-summary-start"
            disabled={
              selectedTopics.length === 0 || modeAvailableQuestions.length === 0
            }
            onClick={handleStartPractice}
          >
            <Play size={19} />
            Start øving
            <ChevronRight size={19} />
          </Button>
        </aside>
      </div>
      <section className="ui-panel topic-progress-section">
        <div className="topic-progress-heading">
          <div>
            <p className="page-label">Fremgang</p>

            <h2>Hvordan du ligger an i temaene</h2>

            <p>Oversikten er basert på alle lagrede øvingsøkter.</p>
          </div>

          <span>
            {topicStatistics.filter((topic) => topic.totalQuestions > 0).length}{" "}
            av {topicStatistics.length} temaer øvd på
          </span>
        </div>

        <div className="topic-progress-groups">
          {groupedTopicStatistics.map((group) => (
            <div key={group.title} className="topic-progress-group">
              <div className="topic-progress-group-header">
                <h3>{group.title}</h3>

                <span>
                  {
                    group.statistics.filter((topic) => topic.totalQuestions > 0)
                      .length
                  }{" "}
                  av {group.statistics.length} øvd på
                </span>
              </div>

              <div className="topic-progress-grid">
                {groupedMasteryStatistics
                  .find((g) => g.title === group.title)!
                  .statistics.map((topicStatistic) => (
                    <article
                      key={topicStatistic.topic}
                      className="topic-progress-card"
                    >
                      {(() => {
                        const progressPercentage =
                          topicStatistic.totalQuestions === 0
                            ? 0
                            : Math.round(
                                ((topicStatistic.masteredQuestions +
                                  topicStatistic.learningQuestions * 0.5) /
                                  topicStatistic.totalQuestions) *
                                  100,
                              );

                        return (
                          <>
                            <div className="topic-progress-card-header">
                              <div>
                                <strong>{topicStatistic.topic}</strong>
                                <span>
                                  {topicStatistic.totalQuestions} oppgaver
                                </span>
                              </div>

                              <strong>{progressPercentage}%</strong>
                            </div>

                            <div className="topic-progress-bar">
                              <div
                                className="topic-progress-bar-fill"
                                style={{
                                  width: `${progressPercentage}%`,
                                }}
                              />
                            </div>

                            <div className="topic-mastery-list">
                              <div>
                                <span>🆕 Nye</span>
                                <strong>{topicStatistic.newQuestions}</strong>
                              </div>

                              <div>
                                <span>📚 Læring</span>
                                <strong>
                                  {topicStatistic.learningQuestions}
                                </strong>
                              </div>

                              <div>
                                <span>🔁 Repetisjon</span>
                                <strong>
                                  {topicStatistic.reviewQuestions}
                                </strong>
                              </div>

                              <div>
                                <span>🏆 Mestret</span>
                                <strong>
                                  {topicStatistic.masteredQuestions}
                                </strong>
                              </div>
                            </div>
                          </>
                        );
                      })()}
                    </article>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
