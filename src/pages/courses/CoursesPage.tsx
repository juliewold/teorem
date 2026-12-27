import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Alert } from "../../components/ui/Alert/Alert";
import { LoadingPlaceholder } from "../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { listCourses, type Course, CourseError } from "../../services/courses/courseService";
import { courseMessage, formatPrice } from "./courseFormat";
import "./courses.css";

export const CoursesPage = () => {
  const [courses, setCourses] = useState<Course[]>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    listCourses().then(setCourses, (failure: unknown) => {
      setError(courseMessage(failure instanceof CourseError ? failure.code : "UNKNOWN"));
    });
  }, []);

  return (
    <main className="page-container courses-page">
      <p className="page-label">Kurs</p>
      <h1>Kurs</h1>
      <p className="page-description">Gratis og betalte kurs. Betalte kurs låses opp etter et engangskjøp.</p>

      {error && <Alert>{error}</Alert>}
      {!courses && !error && <LoadingPlaceholder label="Laster kurs…" height={220} />}
      {courses && !courses.length && <p className="courses-empty">Ingen kurs er publisert ennå.</p>}

      {courses && courses.length > 0 && (
        <ul className="course-list">
          {courses.map(course => (
            <li key={course.id} className="course-card">
              <h2><Link to={`/kurs/${course.id}`}>{course.title}</Link></h2>
              {course.description && <p>{course.description}</p>}
              <p className="course-price">{formatPrice(course.price_ore)}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
};
