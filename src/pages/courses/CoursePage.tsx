import { useContext, useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import { Alert } from "../../components/ui/Alert/Alert";
import { Button } from "../../components/ui/Button/Button";
import { LoadingPlaceholder } from "../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import {
  CourseError, hasCourseAccess, listCourseLessons, listCourses, startCourseCheckout,
  type Course, type CourseLesson,
} from "../../services/courses/courseService";
import { courseMessage, formatPrice } from "./courseFormat";
import "./courses.css";

type Loaded = { course: Course | null; lessons: CourseLesson[]; access: boolean };

export const CoursePage = () => {
  const { courseId = "" } = useParams();
  const { user } = useContext(AuthContext);
  const [searchParams] = useSearchParams();
  const [loaded, setLoaded] = useState<Loaded>();
  const [error, setError] = useState<string>();
  const [isStarting, setIsStarting] = useState(false);
  const cancelled = searchParams.get("avbrutt") === "1";

  useEffect(() => {
    let active = true;
    Promise.all([listCourses(), listCourseLessons()])
      .then(async ([courses, lessons]) => {
        const course = courses.find(item => item.id === courseId) ?? null;
        const ownLessons = lessons.filter(lesson => lesson.course_id === courseId);
        // Access is checked on the server. A signed-out reader has none, and the lesson route asks them to log in.
        const access = course && user ? await hasCourseAccess(courseId) : false;
        if (active) setLoaded({ course, lessons: ownLessons, access });
      })
      .catch((failure: unknown) => {
        if (active) setError(courseMessage(failure instanceof CourseError ? failure.code : "UNKNOWN"));
      });
    return () => { active = false; };
  }, [courseId, user]);

  async function buy() {
    setError(undefined);
    setIsStarting(true);
    try {
      const url = await startCourseCheckout(courseId);
      window.location.assign(url);
    } catch (failure) {
      setError(courseMessage(failure instanceof CourseError ? failure.code : "UNKNOWN"));
      setIsStarting(false);
    }
  }

  if (error && !loaded) return <main className="page-container courses-page"><Alert>{error}</Alert></main>;
  if (!loaded) return <main className="page-container courses-page"><LoadingPlaceholder label="Laster kurs…" height={320} /></main>;
  if (!loaded.course) {
    return <main className="page-container courses-page"><Alert>{courseMessage("COURSE_NOT_FOUND")}</Alert></main>;
  }

  const { course, lessons, access } = loaded;
  const isFree = course.price_ore === 0;

  return (
    <main className="page-container courses-page">
      <p className="page-label"><Link to="/kurs">Kurs</Link></p>
      <h1>{course.title}</h1>
      {course.description && <p className="page-description">{course.description}</p>}

      {cancelled && <Alert tone="info">Betalingen ble avbrutt. Ingen penger er trukket.</Alert>}
      {error && <Alert>{error}</Alert>}

      <section className="course-access" aria-label="Tilgang">
        <p className="course-price">{formatPrice(course.price_ore)}</p>
        {access || isFree ? (
          <p>Du har tilgang til kurset.</p>
        ) : user ? (
          <Button type="button" onClick={buy} disabled={isStarting}>
            {isStarting ? "Sender deg til betaling…" : "Kjøp kurset"}
          </Button>
        ) : (
          <Link className="ui-button is-primary" to="/logg-inn">Logg inn for å kjøpe</Link>
        )}
      </section>

      <h2>Leksjoner</h2>
      <ol className="lesson-list">
        {lessons.map(lesson => (
          <li key={lesson.id}>
            <Link to={`/kurs/${course.id}/leksjon/${lesson.id}`}>{lesson.title}</Link>
          </li>
        ))}
      </ol>
    </main>
  );
};
