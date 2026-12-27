import { useEffect, useState, type FormEvent } from "react";
import { Alert } from "../../components/ui/Alert/Alert";
import { Button } from "../../components/ui/Button/Button";
import { Field } from "../../components/ui/Field/Field";
import { LoadingPlaceholder } from "../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import {
  adminGrantCourseAccess, adminListCourseGrants, adminRevokeCourseAccess, CourseError, listCourses,
  type AdminCourseGrant, type Course,
} from "../../services/courses/courseService";
import { courseMessage } from "./courseFormat";
import "./courses.css";

const sourceLabel: Record<AdminCourseGrant["source_type"], string> = {
  purchase: "Kjøp",
  manual: "Tildelt",
  package: "Pakke",
};

// Gives and removes course access by hand. Only manual grants can be removed here; a refund ends a purchase.
export const AdminCoursesPage = () => {
  const [courses, setCourses] = useState<Course[]>();
  const [courseId, setCourseId] = useState("");
  const [grantsByCourse, setGrantsByCourse] = useState<{ courseId: string; rows: AdminCourseGrant[] }>();
  // The list belongs to one course. It is hidden until the list for the selected course has loaded.
  const grants = grantsByCourse?.courseId === courseId ? grantsByCourse.rows : undefined;
  const [username, setUsername] = useState("");
  const [note, setNote] = useState("");
  const [message, setMessage] = useState<{ tone: "success" | "danger"; text: string }>();
  const [isBusy, setIsBusy] = useState(false);

  useEffect(() => {
    listCourses().then(list => {
      setCourses(list);
      setCourseId(current => current || list[0]?.id || "");
    }, (failure: unknown) => {
      setMessage({ tone: "danger", text: courseMessage(failure instanceof CourseError ? failure.code : "UNKNOWN") });
    });
  }, []);

  useEffect(() => {
    if (!courseId) return;
    let active = true;
    adminListCourseGrants(courseId).then(rows => {
      if (active) setGrantsByCourse({ courseId, rows });
    }, (failure: unknown) => {
      if (active) setMessage({ tone: "danger", text: courseMessage(failure instanceof CourseError ? failure.code : "UNKNOWN") });
    });
    return () => { active = false; };
  }, [courseId]);

  async function refresh() {
    if (courseId) setGrantsByCourse({ courseId, rows: await adminListCourseGrants(courseId) });
  }

  async function grant(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsBusy(true);
    setMessage(undefined);
    try {
      await adminGrantCourseAccess(username.trim(), courseId, note);
      setUsername("");
      setNote("");
      setMessage({ tone: "success", text: "Tilgangen er gitt." });
      await refresh();
    } catch (failure) {
      setMessage({ tone: "danger", text: courseMessage(failure instanceof CourseError ? failure.code : "UNKNOWN") });
    } finally {
      setIsBusy(false);
    }
  }

  async function revoke(grantId: string) {
    setIsBusy(true);
    setMessage(undefined);
    try {
      await adminRevokeCourseAccess(grantId);
      setMessage({ tone: "success", text: "Tilgangen er fjernet." });
      await refresh();
    } catch (failure) {
      setMessage({ tone: "danger", text: courseMessage(failure instanceof CourseError ? failure.code : "UNKNOWN") });
    } finally {
      setIsBusy(false);
    }
  }

  if (!courses) return <main className="page-container courses-page"><LoadingPlaceholder label="Laster kurs…" height={260} /></main>;

  return (
    <main className="page-container courses-page admin-courses-page">
      <p className="page-label">Administrator</p>
      <h1>Kurstilgang</h1>

      {message && <Alert tone={message.tone}>{message.text}</Alert>}

      <Field label="Kurs">
        <select value={courseId} onChange={event => setCourseId(event.target.value)}>
          {courses.map(course => <option key={course.id} value={course.id}>{course.title}</option>)}
        </select>
      </Field>

      <form className="admin-grant-form" onSubmit={grant}>
        <Field label="Brukernavn" hint="Brukernavnet til kontoen som skal få tilgang.">
          <input value={username} onChange={event => setUsername(event.target.value)} required maxLength={60} autoComplete="off" />
        </Field>
        <Field label="Notat" hint="Valgfritt. Vises bare for administratorer.">
          <input value={note} onChange={event => setNote(event.target.value)} maxLength={300} />
        </Field>
        <Button type="submit" disabled={isBusy || !courseId}>Gi tilgang</Button>
      </form>

      <h2>Tilganger</h2>
      {!grants && <LoadingPlaceholder label="Laster tilganger…" height={160} />}
      {grants && !grants.length && <p className="courses-empty">Ingen har tilgang til dette kurset ennå.</p>}
      {grants && grants.length > 0 && (
        <ul className="purchase-list">
          {grants.map(row => (
            <li key={row.id} className="purchase-row">
              <span>{row.username ?? "Ukjent bruker"}</span>
              <span>{sourceLabel[row.source_type]}</span>
              <span>{row.status === "active" ? "Aktiv" : "Fjernet"}</span>
              {row.note && <span className="grant-note">{row.note}</span>}
              {row.source_type === "manual" && row.status === "active" && (
                <Button variant="dangerSoft" size="small" disabled={isBusy} onClick={() => revoke(row.id)}>
                  Fjern tilgang
                </Button>
              )}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
};
