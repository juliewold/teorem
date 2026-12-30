
import { useSubjectBackOverride } from "../../../components/subjects/SubjectNavigation/subjectBackRegistry";
import "./PracticePage.css";
import "./styles/PracticeSetup.css";
import "./styles/PracticeSession.css";
import "./styles/PracticeResult.css";
import "./styles/PracticeProgress.css";
import { useParams } from "react-router-dom";
import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { AuthContext } from "../../../context/AuthContext/AuthContext";

import { subjectConfig } from "../../../services/subjects/subjectConfig";
import { practiceQuestions, practiceSections, type PracticeQuestion } from "../../../subjects/practiceQuestions";
import { EMPTY_ANSWER, describeUserAnswer, isAnswerComplete, isAnswerCorrect, type AnswerState, type CodeRun } from "../../../services/practice/practiceAnswerRules";

import { getPracticeStatistics, getPracticeTopicStatistics } from "../../../services/practice/practiceStatistics";
import { getTopicMasteryStatistics } from "../../../services/practice/practiceQuestionProgress";
import { clearPracticeSessions, loadPracticeSessions, clearPracticeSessionsForSubject, clearPracticeSessionsForTopic, savePracticeSession, type StoredPracticeAnswer } from "../../../services/practice/practiceStorage";
import { clearActivePracticeSession, flushActivePracticeSessions, clearAllActivePracticeSessions, getActivePracticeSession, loadActivePracticeSessions, saveActivePracticeSession, type ActivePracticeMode, type StoredActivePracticeSession } from "../../../services/practice/practiceActiveSession";
import { getIncorrectQuestionIds } from "../../../services/practice/practiceMistakes";
import { selectPracticeQuestions, type PracticeSelectionMode } from "../../../services/practice/practiceQuestionSelection";
import { QUESTION_TYPE_LABEL, type QuestionType, type Difficulty, type QuestionAmount, type PracticeStage } from "./practiceTypes";
import { PracticeSessionView } from "./PracticeSessionView";
import { PracticeResultView } from "./PracticeResultView";
import { PracticeSetupView } from "./PracticeSetupView";
import { PracticeSaveStatus } from "./PracticeSaveStatus";
import { useLoadedData } from "../../../hooks/useLoadedData";
import { ProgressLoadError } from "../../../components/progress/ProgressLoadError/ProgressLoadError";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { SubjectPageHeader } from "../../../components/subjects/SubjectPageHeader/SubjectPageHeader";

/** Practice history comes from the account. Practice starts when it has loaded, so nothing stored is overwritten. */
export const PracticePage = () => {
  const { subjectId } = useParams();
  const { user } = useContext(AuthContext);
  const userId = user?.id ?? null;
  const load = useCallback(() => Promise.all([
    loadPracticeSessions(userId),
    loadActivePracticeSessions(userId),
  ]), [userId]);
  const { status, reload } = useLoadedData(userId ?? "anonymous", load);

  if (status !== "ready") {
    return (
      <main className="practice-page page-container">
        <SubjectPageHeader subjectId={subjectId} title="Oppgaver" />
        {status === "error"
          ? <ProgressLoadError onRetry={reload}>Kunne ikke hente øvingshistorikken din. Den er ikke endret.</ProgressLoadError>
          : <LoadingPlaceholder label="Laster oppgaver…" height={320} />}
      </main>
    );
  }

  return <SubjectPractice key={`${userId}|${subjectId}`} subjectId={subjectId} />;
};

const SubjectPractice = ({ subjectId }: { subjectId?: string }) => {

  const topicGroups = subjectConfig(subjectId).practiceTopicGroups ?? [];
  const topics = topicGroups.flatMap(group => group.topics);

  const [statisticsVersion, setStatisticsVersion] = useState(0);

  useEffect(() => {
    const saveWhenHidden = () => { if (document.visibilityState === "hidden") flushActivePracticeSessions(); };
    document.addEventListener("visibilitychange", saveWhenHidden);
    return () => document.removeEventListener("visibilitychange", saveWhenHidden);
  }, []);

  const statistics = useMemo(
    () =>
      subjectId
        ? getPracticeStatistics(subjectId)
        : {
            totalSessions: 0,
            totalQuestions: 0,
            correctAnswers: 0,
            accuracy: 0,
            bestSession: 0,
          },
    // Begrunnelse: statisticsVersion endrer seg når statistikken oppdateres i localStorage, og memoen må beregnes på nytt. Verdien leses ikke i kroppen, så den må stå i listen som utløser.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [subjectId, statisticsVersion],
  );

  const topicStatistics = useMemo(() => {
    const storedStatistics = subjectId
      ? getPracticeTopicStatistics(subjectId)
      : [];

    return topics.map((topic) => {
      const storedTopic = storedStatistics.find(
        (statistic) => statistic.topic === topic,
      );

      return (
        storedTopic ?? {
          topic,
          totalQuestions: 0,
          correctAnswers: 0,
          accuracy: 0,
        }
      );
    });
  // Begrunnelse: statisticsVersion endrer seg når statistikken oppdateres i localStorage, og memoen må beregnes på nytt. Verdien leses ikke i kroppen, så den må stå i listen som utløser.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjectId, topics, statisticsVersion]);

  const groupedTopicStatistics = topicGroups.map((group) => ({
    ...group,
    statistics: group.topics
      .map((topic) =>
        topicStatistics.find((statistic) => statistic.topic === topic),
      )
      .filter(
        (statistic): statistic is (typeof topicStatistics)[number] =>
          statistic !== undefined,
      ),
  }));

  const groupedMasteryStatistics = useMemo(() => {
    if (!subjectId) {
      return [];
    }

    return topicGroups.map((group) => ({
      ...group,
      statistics: group.topics.map((topic) => {
        const questionIds = practiceQuestions
          .filter(
            (question) =>
              question.subjectId === subjectId && question.topic === topic,
          )
          .map((question) => question.id);

        return getTopicMasteryStatistics(subjectId, topic, questionIds);
      }),
    }));
  // Begrunnelse: statisticsVersion endrer seg når statistikken oppdateres i localStorage. Memoen leser den nye statistikken, så den må beregnes på nytt.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjectId, statisticsVersion, topicGroups]);

  const incorrectQuestionIds = useMemo(
    () => (subjectId ? getIncorrectQuestionIds(subjectId) : []),
    // Begrunnelse: statisticsVersion endrer seg når statistikken oppdateres i localStorage, og memoen må beregnes på nytt. Verdien leses ikke i kroppen, så den må stå i listen som utløser.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [subjectId, statisticsVersion],
  );

  const incorrectQuestions = useMemo(
    () =>
      practiceQuestions.filter(
        (question) =>
          question.subjectId === subjectId &&
          incorrectQuestionIds.includes(question.id),
      ),
    [incorrectQuestionIds, subjectId],
  );

  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);

  const [selectionMode, setSelectionMode] =
    useState<PracticeSelectionMode>("recommended");

  const [questionType, setQuestionType] = useState<QuestionType>("mixed");

  const [difficulty, setDifficulty] = useState<Difficulty>("mixed");

  const [questionAmount, setQuestionAmount] = useState<QuestionAmount>(10);

  const [stage, setStage] = useState<PracticeStage>("setup");

  const [sessionQuestions, setSessionQuestions] = useState<PracticeQuestion[]>(
    [],
  );

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const [selectedOption, setSelectedOption] = useState("");

  const [numberAnswer, setNumberAnswer] = useState("");

  const [fillAnswer, setFillAnswer] = useState("");

  // The last run of the current code task. Null until the student has run it.
  const [codeRun, setCodeRun] = useState<CodeRun | null>(null);

  const [isAnswerChecked, setIsAnswerChecked] = useState(false);

  const [correctAnswers, setCorrectAnswers] = useState(0);

  const [sessionStartedAt, setSessionStartedAt] = useState("");

  const [sessionAnswers, setSessionAnswers] = useState<StoredPracticeAnswer[]>(
    [],
  );

  const [completedAnswers, setCompletedAnswers] = useState<
    StoredPracticeAnswer[]
  >([]);

  const [expandedResultQuestions, setExpandedResultQuestions] = useState<
    Set<string>
  >(new Set());

  const [activeSession, setActiveSession] =
    useState<StoredActivePracticeSession | null>(() => subjectId ? getActivePracticeSession(subjectId) : null);

  const [practiceMode, setPracticeMode] =
    useState<ActivePracticeMode>("standard");

  const [resetTopic, setResetTopic] = useState("");

  useEffect(() => {
    // Begrunnelse: Valgt tema for nullstilling settes til første tema når faget endres.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setResetTopic(topics[0] ?? "");
  // Begrunnelse: Valgt tema for nullstilling settes bare når faget endres. Topics endrer seg ikke uten at faget gjør det, og med dem i listen ville valget bli overskrevet ved hver render.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjectId]);

  const currentQuestion = sessionQuestions[currentQuestionIndex];

  useEffect(() => {
    if (
      stage !== "session" ||
      !subjectId ||
      sessionQuestions.length === 0
    ) {
      return;
    }

    const updatedActiveSession: StoredActivePracticeSession = {
      subjectId,
      questionIds: sessionQuestions.map((question) => question.id),
      currentQuestionIndex,
      selectedOption,
      numberAnswer,
      fillAnswer,
      isAnswerChecked,
      correctAnswers,
      answers: sessionAnswers,
      startedAt: sessionStartedAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      mode: practiceMode,
    };

    saveActivePracticeSession(updatedActiveSession);

    // Begrunnelse: Aktiv økt lagres i localStorage etter hver endring, og state speiler det som ble lagret. Synkronisering mot ekstern lagring.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActiveSession(updatedActiveSession);
  }, [
    stage,
    subjectId,
    sessionQuestions,
    currentQuestionIndex,
    selectedOption,
    numberAnswer,
    fillAnswer,
    isAnswerChecked,
    correctAnswers,
    sessionAnswers,
    sessionStartedAt,
    practiceMode,
  ]);

  const availableQuestions = useMemo(() => {
    return practiceQuestions.filter((question) => {
      const belongsToSubject = question.subjectId === subjectId;

      const hasSelectedTopic = selectedTopics.includes(question.topic);

      const hasSelectedType =
        questionType === "mixed" || question.type === questionType;

      const hasSelectedDifficulty =
        difficulty === "mixed" || question.difficulty === difficulty;

      return (
        belongsToSubject &&
        hasSelectedTopic &&
        hasSelectedType &&
        hasSelectedDifficulty
      );
    });
  }, [difficulty, questionType, selectedTopics, subjectId]);

  const modeAvailableQuestions = useMemo(() => {
    if (!subjectId) {
      return [];
    }

    return selectPracticeQuestions({
      subjectId,
      questions: availableQuestions,
      amount: availableQuestions.length,
      mode: selectionMode,
    });
  // Begrunnelse: statisticsVersion endrer seg når statistikken oppdateres i localStorage, og memoen må beregnes på nytt. Verdien leses ikke i kroppen, så den må stå i listen som utløser.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [availableQuestions, selectionMode, subjectId, statisticsVersion]);

  const actualQuestionAmount =
    questionAmount === "all"
      ? modeAvailableQuestions.length
      : Math.min(questionAmount, modeAvailableQuestions.length);

  const estimatedMinutes = Math.max(1, Math.round(actualQuestionAmount * 1.5));

  const selectedQuestionTypeLabel = questionType === "mixed"
    ? "Blandet"
    : QUESTION_TYPE_LABEL[questionType];

  const selectedDifficultyLabel = {
    mixed: "Blandet",
    easy: "Lett",
    medium: "Middels",
    hard: "Vanskelig",
  }[difficulty];

  const selectedModeLabel = {
    recommended: "Anbefalt",
    new: "Nye oppgaver",
    review: "Repetisjon",
    random: "Tilfeldig",
  }[selectionMode];

  const toggleTopic = (topic: string) => {
    setSelectedTopics((currentTopics) =>
      currentTopics.includes(topic)
        ? currentTopics.filter((currentTopic) => currentTopic !== topic)
        : [...currentTopics, topic],
    );
  };

  const selectAllTopics = () => {
    setSelectedTopics(topics);
  };

  const clearAllTopics = () => {
    setSelectedTopics([]);
  };

  const handleStartPractice = () => {
    if (
      !subjectId ||
      selectedTopics.length === 0 ||
      modeAvailableQuestions.length === 0
    ) {
      return;
    }

    const amount =
      questionAmount === "all"
        ? modeAvailableQuestions.length
        : Math.min(questionAmount, modeAvailableQuestions.length);

    const selectedQuestions = selectPracticeQuestions({
      subjectId,
      questions: availableQuestions,
      amount,
      mode: selectionMode,
    });

    setSessionQuestions(selectedQuestions);
    setCurrentQuestionIndex(0);
    setCorrectAnswers(0);
    setSessionAnswers([]);
    setCompletedAnswers([]);
    setSessionStartedAt(new Date().toISOString());
    setSelectedOption("");
    setNumberAnswer("");
    setFillAnswer("");
    setCodeRun(null);
    setIsAnswerChecked(false);
    setPracticeMode("standard");
    setStage("session");
    setExpandedResultQuestions(new Set());
  };

  const handleStartMistakePractice = () => {
    if (incorrectQuestions.length === 0) {
      return;
    }

    const selectedQuestions = [...incorrectQuestions].sort(
      () => Math.random() - 0.5,
    );

    setSessionQuestions(selectedQuestions);
    setCurrentQuestionIndex(0);
    setCorrectAnswers(0);
    setSessionAnswers([]);
    setCompletedAnswers([]);
    setSessionStartedAt(new Date().toISOString());
    setSelectedOption("");
    setNumberAnswer("");
    setFillAnswer("");
    setCodeRun(null);
    setIsAnswerChecked(false);
    setPracticeMode("mistakes");
    setStage("session");
    setExpandedResultQuestions(new Set());
  };

  const answerState: AnswerState = { ...EMPTY_ANSWER, choice: selectedOption, number: numberAnswer, fill: fillAnswer, codeRun };

  const isCurrentAnswerCorrect = () =>
    currentQuestion ? isAnswerCorrect(currentQuestion, answerState) : false;

  const currentSection = currentQuestion?.sectionId
    ? practiceSections.find(section => section.id === currentQuestion.sectionId && section.subjectId === subjectId)
    : undefined;

  const handleCheckAnswer = () => {
    if (!currentQuestion || isAnswerChecked || !subjectId || !isAnswerComplete(currentQuestion, answerState)) {
      return;
    }

    const answerIsCorrect = isCurrentAnswerCorrect();

    if (answerIsCorrect) {
      setCorrectAnswers((currentCorrectAnswers) => currentCorrectAnswers + 1);
    }

    const storedAnswer: StoredPracticeAnswer = {
      questionId: currentQuestion.id,
      subjectId,
      topic: currentQuestion.topic,
      difficulty: currentQuestion.difficulty,
      questionType: currentQuestion.type,
      userAnswer: describeUserAnswer(currentQuestion, answerState),
      correct: answerIsCorrect,
      answeredAt: new Date().toISOString(),
    };

    setSessionAnswers((currentAnswers) => [...currentAnswers, storedAnswer]);

    setIsAnswerChecked(true);
  };

  const handleNextQuestion = () => {
    const isLastQuestion = currentQuestionIndex === sessionQuestions.length - 1;

    if (isLastQuestion) {
      const finalAnswers = [...sessionAnswers];

      const finalCorrectAnswers = finalAnswers.filter(
        (answer) => answer.correct,
      ).length;

      setCompletedAnswers(finalAnswers);

      if (subjectId && sessionQuestions.length > 0) {
        const startedAt = sessionStartedAt || new Date().toISOString();
        savePracticeSession({
          // The same session always gets the same id, so finishing it again after a failed save replaces it.
          id: `${Date.parse(startedAt)}-${subjectId}`,
          subjectId,
          startedAt,
          completedAt: new Date().toISOString(),
          totalQuestions: sessionQuestions.length,
          correctAnswers: finalCorrectAnswers,
          answers: finalAnswers,
        });

        setStatisticsVersion((currentVersion) => currentVersion + 1);
      }

      if (subjectId) {
        clearActivePracticeSession(subjectId);
        setActiveSession(null);
      }

      setCorrectAnswers(finalCorrectAnswers);
      setStage("result");
      return;
    }

    setCurrentQuestionIndex((currentIndex) => currentIndex + 1);

    setSelectedOption("");
    setNumberAnswer("");
    setFillAnswer("");
    setCodeRun(null);
    setIsAnswerChecked(false);
  };

  const handleRestart = useCallback(() => {
    setStage("setup");
    setSessionQuestions([]);
    setSessionAnswers([]);
    setCompletedAnswers([]);
    setSessionStartedAt("");
    setCurrentQuestionIndex(0);
    setSelectedOption("");
    setNumberAnswer("");
    setFillAnswer("");
    setCodeRun(null);
    setIsAnswerChecked(false);
    setCorrectAnswers(0);
    setExpandedResultQuestions(new Set());
  }, []);
  useSubjectBackOverride(stage !== "setup" && subjectId ? `/fag/${subjectId}/oppgaver` : undefined, "Oppgaver", handleRestart);

  const toggleResultQuestion = (questionId: string) => {
    setExpandedResultQuestions((currentExpandedQuestions) => {
      const updatedExpandedQuestions = new Set(currentExpandedQuestions);

      if (updatedExpandedQuestions.has(questionId)) {
        updatedExpandedQuestions.delete(questionId);
      } else {
        updatedExpandedQuestions.add(questionId);
      }

      return updatedExpandedQuestions;
    });
  };

  const handleContinueActiveSession = () => {
    if (!activeSession || !subjectId) {
      return;
    }

    const restoredQuestions = activeSession.questionIds
      .map((questionId) =>
        practiceQuestions.find(
          (question) =>
            question.id === questionId && question.subjectId === subjectId,
        ),
      )
      .filter(
        (question): question is PracticeQuestion => question !== undefined,
      );

    if (restoredQuestions.length === 0) {
      clearActivePracticeSession(subjectId);
      setActiveSession(null);
      return;
    }

    const safeQuestionIndex = Math.min(
      activeSession.currentQuestionIndex,
      restoredQuestions.length - 1,
    );

    setSessionQuestions(restoredQuestions);
    setCurrentQuestionIndex(safeQuestionIndex);
    setSelectedOption(activeSession.selectedOption);
    setNumberAnswer(activeSession.numberAnswer);
    setFillAnswer(activeSession.fillAnswer ?? "");
    setCodeRun(null);
    setIsAnswerChecked(activeSession.isAnswerChecked);
    setCorrectAnswers(activeSession.correctAnswers);
    setSessionAnswers(activeSession.answers);
    setCompletedAnswers([]);
    setSessionStartedAt(activeSession.startedAt);
    setPracticeMode(activeSession.mode);
    setExpandedResultQuestions(new Set());
    setStage("session");
  };

  const handleDeleteActiveSession = () => {
    if (!subjectId) {
      return;
    }

    const shouldDelete = window.confirm(
      "Vil du slette den påbegynte økten? Svarene i denne økten vil ikke bli lagret i statistikken.",
    );

    if (!shouldDelete) {
      return;
    }

    clearActivePracticeSession(subjectId);
    setActiveSession(null);
  };

  const handleResetTopic = () => {
    if (!subjectId || !resetTopic) {
      return;
    }

    const shouldReset = window.confirm(
      `Vil du nullstille all statistikk for temaet «${resetTopic}»?`,
    );

    if (!shouldReset) {
      return;
    }

    clearPracticeSessionsForTopic(subjectId, resetTopic);

    setStatisticsVersion((currentVersion) => currentVersion + 1);
  };

  const handleResetSubject = () => {
    if (!subjectId) {
      return;
    }

    const shouldReset = window.confirm(
      "Vil du nullstille all oppgavestatistikk og den påbegynte økten for dette faget?",
    );

    if (!shouldReset) {
      return;
    }

    clearPracticeSessionsForSubject(subjectId);
    clearActivePracticeSession(subjectId);

    setActiveSession(null);

    setStatisticsVersion((currentVersion) => currentVersion + 1);
  };

  const handleResetEverything = () => {
    const shouldReset = window.confirm(
      "Vil du slette all oppgavehistorikk og alle påbegynte økter i alle fag? Dette kan ikke angres.",
    );

    if (!shouldReset) {
      return;
    }

    clearPracticeSessions();
    clearAllActivePracticeSessions();

    setActiveSession(null);

    setStatisticsVersion((currentVersion) => currentVersion + 1);
  };

  if (stage === "session" && currentQuestion) {
    return (
      <PracticeSessionView
        saveStatus={<PracticeSaveStatus />}
        currentQuestion={currentQuestion}
        section={currentSection}
        isCurrentAnswerCorrect={isCurrentAnswerCorrect}
        canCheck={currentQuestion ? isAnswerComplete(currentQuestion, answerState) : false}
        selectedOption={selectedOption}
        numberAnswer={numberAnswer}
        fillAnswer={fillAnswer}
        codeRun={codeRun}
        currentQuestionIndex={currentQuestionIndex}
        sessionQuestions={sessionQuestions}
        isAnswerChecked={isAnswerChecked}
        setSelectedOption={setSelectedOption}
        setNumberAnswer={setNumberAnswer}
        setFillAnswer={setFillAnswer}
        onCodeRun={setCodeRun}
        handleCheckAnswer={handleCheckAnswer}
        handleNextQuestion={handleNextQuestion}
      />
    );
  }

  if (stage === "result") {
    return (
      <PracticeResultView
        saveStatus={<PracticeSaveStatus />}
        sessionQuestions={sessionQuestions}
        correctAnswers={correctAnswers}
        completedAnswers={completedAnswers}
        setExpandedResultQuestions={setExpandedResultQuestions}
        expandedResultQuestions={expandedResultQuestions}
        toggleResultQuestion={toggleResultQuestion}
        handleRestart={handleRestart}
      />
    );
  }

  return (
    <PracticeSetupView
      saveStatus={<PracticeSaveStatus />}
      subjectId={subjectId}
      activeSession={activeSession}
      handleContinueActiveSession={handleContinueActiveSession}
      handleDeleteActiveSession={handleDeleteActiveSession}
      selectedTopics={selectedTopics}
      topics={topics}
      selectAllTopics={selectAllTopics}
      clearAllTopics={clearAllTopics}
      topicGroups={topicGroups}
      toggleTopic={toggleTopic}
      selectionMode={selectionMode}
      setSelectionMode={setSelectionMode}
      questionType={questionType}
      setQuestionType={setQuestionType}
      difficulty={difficulty}
      setDifficulty={setDifficulty}
      questionAmount={questionAmount}
      setQuestionAmount={setQuestionAmount}
      modeAvailableQuestions={modeAvailableQuestions}
      selectedModeLabel={selectedModeLabel}
      selectedQuestionTypeLabel={selectedQuestionTypeLabel}
      selectedDifficultyLabel={selectedDifficultyLabel}
      actualQuestionAmount={actualQuestionAmount}
      estimatedMinutes={estimatedMinutes}
      incorrectQuestions={incorrectQuestions}
      handleStartMistakePractice={handleStartMistakePractice}
      statistics={statistics}
      resetTopic={resetTopic}
      setResetTopic={setResetTopic}
      handleResetTopic={handleResetTopic}
      handleResetSubject={handleResetSubject}
      handleResetEverything={handleResetEverything}
      handleStartPractice={handleStartPractice}
      topicStatistics={topicStatistics}
      groupedTopicStatistics={groupedTopicStatistics}
      groupedMasteryStatistics={groupedMasteryStatistics}
    />
  );
};
