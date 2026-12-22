import "./ExamProgressOverview.css";
import { useCallback, useContext, useMemo } from "react";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { useLoadedData } from "../../../hooks/useLoadedData";
import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";
import { ProgressLoadError } from "../../progress/ProgressLoadError/ProgressLoadError";
import type { DatabaseExam } from "../../../services/exams/examsService";
import { getProgressForExams } from "../../../services/exams/examTaskProgressService";

type Props = {
  exams: DatabaseExam[];
};

export const ExamProgressOverview = ({ exams }: Props) => {
  const { user } = useContext(AuthContext);
  const examIds = exams.map(exam => exam.id).join(",");
  const load = useCallback(() => getProgressForExams(examIds ? examIds.split(",") : []), [examIds]);
  const { status, value, reload } = useLoadedData(user ? `${user.id}|${examIds}` : null, load);

  const completedByExam = useMemo(() => Object.fromEntries(
    Object.entries(value ?? {}).map(([examId, tasks]) =>
      [examId, new Set(tasks.filter(task => task.completed).map(task => task.taskLabel))]),
  ), [value]);

  const stats = useMemo(() => {
    let totalTasks = 0;
    let completedTasks = 0;
    let completedExams = 0;

    for (const exam of exams) {
      const taskCount = exam.relevantTasks.length;
      const completedTaskLabels =
        completedByExam[exam.id] ?? new Set<string>();

      // Teller bare oppgaver som fortsatt finnes i relevantTasks
      const completedCount = exam.relevantTasks.filter((task) =>
        completedTaskLabels.has(task),
      ).length;

      totalTasks += taskCount;
      completedTasks += completedCount;

      if (taskCount > 0 && completedCount === taskCount) {
        completedExams++;
      }
    }

    return {
      totalTasks,
      completedTasks,
      completedExams,
      totalExams: exams.length,
      percentage:
        totalTasks === 0
          ? 0
          : Math.round((completedTasks / totalTasks) * 100),
    };
  }, [completedByExam, exams]);

  if (status === "loading") return <LoadingPlaceholder label="Laster eksamensprogresjon…" />;
  if (status === "error") return <ProgressLoadError onRetry={reload}>Kunne ikke hente eksamensprogresjonen.</ProgressLoadError>;

  return (
    <section className="exam-progress-overview">
      <div className="exam-progress-header">
        <div>
          <p className="exam-progress-label">
            Eksamensprogresjon
          </p>

          <h2>Øving på tidligere eksamener</h2>
        </div>

        <div className="exam-progress-percent">
          {stats.percentage}%
        </div>
      </div>

      <div className="exam-progress-bar">
        <div
          className="exam-progress-fill"
          style={{
            width: `${stats.percentage}%`,
          }}
        />
      </div>

      <div className="exam-progress-grid">
        <div className="exam-progress-card">
          <span className="exam-progress-title">
            Oppgaver
          </span>

          <strong>
            {stats.completedTasks} / {stats.totalTasks}
          </strong>

          <small>Fullførte oppgaver</small>
        </div>

        <div className="exam-progress-card">
          <span className="exam-progress-title">
            Eksamener
          </span>

          <strong>
            {stats.completedExams} / {stats.totalExams}
          </strong>

          <small>Fullførte eksamener</small>
        </div>
      </div>
    </section>
  );
};