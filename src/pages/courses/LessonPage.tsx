import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert } from "../../components/ui/Alert/Alert";
import { LoadingPlaceholder } from "../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { CourseError, readCourseLesson, type LessonContent } from "../../services/courses/courseService";
import { courseMessage } from "./courseFormat";
import "./courses.css";

type State =
  | { status: "loading" }
  | { status: "ready"; lesson: LessonContent }
  | { status: "missing" }
  | { status: "denied" }
  | { status: "error"; message: string };

// The body is read through the database function only. A reader without access gets a message, never the text.
export const LessonPage = () => {
  const { courseId = "", lessonId = "" } = useParams();
  const key = `${courseId}/${lessonId}`;
  const [result, setResult] = useState<{ key: string; state: State }>();
  // A result belongs to one lesson. Until the lesson for this URL has loaded, the page shows the loading state.
  const state: State = result?.key === key ? result.state : { status: "loading" };

  useEffect(() => {
    let active = true;
    const finish = (next: State) => {
      if (active) setResult({ key, state: next });
    };
    readCourseLesson(courseId, lessonId).then(
      lesson => finish(lesson ? { status: "ready", lesson } : { status: "missing" }),
      (failure: unknown) => {
        const code = failure instanceof CourseError ? failure.code : "UNKNOWN";
        finish(code === "COURSE_ACCESS_DENIED" ? { status: "denied" } : { status: "error", message: courseMessage(code) });
      },
    );
    return () => { active = false; };
  }, [key, courseId, lessonId]);

  return (
    <main className="page-container courses-page lesson-page">
      <p className="page-label"><Link to={`/kurs/${courseId}`}>Tilbake til kurset</Link></p>

      {state.status === "loading" && <LoadingPlaceholder label="Laster leksjon…" height={320} />}
      {state.status === "missing" && <Alert>Fant ikke leksjonen.</Alert>}
      {state.status === "error" && <Alert>{state.message}</Alert>}
      {state.status === "denied" && (
        <section className="course-access" aria-label="Tilgang">
          <p>{courseMessage("COURSE_ACCESS_DENIED")}</p>
          <Link className="ui-button is-primary" to={`/kurs/${courseId}`}>Gå til kurset</Link>
        </section>
      )}
      {state.status === "ready" && (
        <article className="lesson-body">
          <h1>{state.lesson.title}</h1>
          {state.lesson.body.split(/\n\s*\n/).map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </article>
      )}
    </main>
  );
};
