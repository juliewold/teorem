import { ProgressLoadError } from "../../../components/progress/ProgressLoadError/ProgressLoadError";
import { SubjectFeatureCard } from "../../../components/subjects/SubjectFeatureCard/SubjectFeatureCard";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { RatingStars } from "../../../components/common/RatingStars/RatingStars";
import { ExamProgressOverview } from "../../../components/exams/ExamProgressOverview/ExamProgressOverview";
import { useSubjectProgress } from "../../../hooks/useSubjectProgress";
import { getExamsBySubject, type DatabaseExam } from "../../../services/exams/examsService";
import { withSubjectOrigin } from "../../../services/subjects/subjectOrigin";

const INITIAL_VISIBLE_TOPICS = 4;

export function SubjectProgress({ subjectId }: { subjectId: string }) {
  const { search } = useLocation();
  const { subjectProgress, isLoading, errorMessage, reload } = useSubjectProgress(subjectId);
  const [visibleTopicCount, setVisibleTopicCount] = useState(INITIAL_VISIBLE_TOPICS);
  const [exams, setExams] = useState<DatabaseExam[]>();
  const [examError, setExamError] = useState(false);
  const visibleTopics = subjectProgress.topicProgress.slice(0, visibleTopicCount);
  const hasMoreTopics = visibleTopicCount < subjectProgress.topicProgress.length;
  const base = `/fag/${encodeURIComponent(subjectId)}`;

  useEffect(() => {
    let active = true;
    void getExamsBySubject(subjectId).then(result => {
      if (active) setExams(result);
    }).catch(() => {
      if (active) setExamError(true);
    });
    return () => { active = false; };
  }, [subjectId]);

  return <>
    <div className="subject-study-overview">
      <section className="ui-panel subject-progress-card">
        <div className="subject-progress-header">
          <div>
            <p className="subject-progress-label">Din progresjon</p>

            <h2>Hvordan du ligger an i faget</h2>
          </div>

          {!isLoading && !errorMessage && (
            <strong className="subject-progress-percentage">
              {subjectProgress.progress} %
            </strong>
          )}
        </div>

        {isLoading ? (
          <LoadingPlaceholder label="Laster progresjon..." />
        ) : errorMessage ? (
          <ProgressLoadError onRetry={reload}>{errorMessage}</ProgressLoadError>
        ) : (
          <>
            <div className="subject-progress-bar">
              <div
                className="subject-progress-fill"
                style={{
                  width: `${subjectProgress.progress}%`,
                }}
              />
            </div>

            <div className="subject-progress-summary">
              <p>
                <strong>{subjectProgress.completed}</strong> av{" "}
                <strong>{subjectProgress.total}</strong> ressurser fullført
              </p>

              {subjectProgress.averageRating > 0 && (
                <p>
                  Forståelse:{" "}
                  <span className="subject-progress-stars">
                    <RatingStars value={subjectProgress.averageRating} />
                  </span>
                </p>
              )}
            </div>

            <div className="subject-progress-categories">
              <div className="subject-progress-category">
                <span>Forelesningsnotater</span>

                <strong>
                  {subjectProgress.pdfCompleted} / {subjectProgress.pdfTotal}
                </strong>
              </div>

              <div className="subject-progress-category">
                <span>Notater</span>

                <strong>
                  {subjectProgress.noteCompleted} / {subjectProgress.noteTotal}
                </strong>
              </div>

              <div className="subject-progress-category">
                <span>Videoer</span>

                <strong>
                  {subjectProgress.videoCompleted} /{" "}
                  {subjectProgress.videoTotal}
                </strong>
              </div>
            </div>
          </>
        )}
      </section>
      <SubjectFeatureCard title="Studieplan og bøker"
        description="Se fagets studieplan, pensumlitteratur og tilhørende oppgaver."
        link={withSubjectOrigin(`${base}/studieplan`, search)} />
    </div>

      {!isLoading &&
        !errorMessage &&
        subjectProgress.topicProgress.length > 0 && (
          <section className="ui-panel subject-topic-progress">
            <div className="subject-topic-progress-header">
              <div>
                <p className="subject-progress-label">Temaoversikt</p>

                <h2>Progresjon per tema</h2>
              </div>

              <p>Basert på notater, videoer og forelesningsnotater</p>
            </div>

            <div className="subject-topic-progress-list">
              {visibleTopics.map((topic) => (
                <article
                  key={topic.topicId}
                  className="subject-topic-progress-item"
                >
                  <div className="subject-topic-progress-top">
                    <div>
                      <h3>{topic.topicName}</h3>

                      <p>
                        {topic.completed} av {topic.total} ressurser fullført
                      </p>
                    </div>

                    <strong>{topic.progress} %</strong>
                  </div>

                  <div className="subject-topic-progress-bar">
                    <div
                      className="subject-topic-progress-fill"
                      style={{
                        width: `${topic.progress}%`,
                      }}
                    />
                  </div>

                  {topic.averageRating > 0 && (
                    <p className="subject-topic-progress-rating">
                      Forståelse: <RatingStars value={topic.averageRating} />
                    </p>
                  )}
                </article>
              ))}
            </div>

            {subjectProgress.topicProgress.length > INITIAL_VISIBLE_TOPICS && (
              <div className="subject-topic-progress-more">
                <button
                  type="button"
                  className="subject-topic-progress-more-button"
                  aria-label={
                    hasMoreTopics ? "Vis flere temaer" : "Vis færre temaer"
                  }
                  onClick={() => {
                    if (hasMoreTopics) {
                      setVisibleTopicCount(
                        subjectProgress.topicProgress.length,
                      );

                      return;
                    }

                    setVisibleTopicCount(INITIAL_VISIBLE_TOPICS);
                  }}
                >
                  {hasMoreTopics ? (
                    <ChevronDown size={24} />
                  ) : (
                    <ChevronUp size={24} />
                  )}
                </button>
              </div>
            )}
          </section>
        )}

      <section className="ui-panel subject-topic-progress subject-exam-progress">
        <h2>Eksamensprogresjon</h2>
        {examError ? <p role="status">Kunne ikke hente eksamensprogresjonen.</p>
          : !exams ? <LoadingPlaceholder label="Laster eksamener…" />
          : exams.length ? <ExamProgressOverview exams={exams} />
          : <p>Ingen eksamener er lagt til ennå.</p>}
      </section>
  </>;
}
