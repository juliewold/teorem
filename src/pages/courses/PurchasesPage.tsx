import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Alert } from "../../components/ui/Alert/Alert";
import { LoadingPlaceholder } from "../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import {
  CourseError, listCourses, listMyCourseGrants, listMyPurchases,
  type Course, type CourseGrant, type Purchase,
} from "../../services/courses/courseService";
import { courseMessage, formatPrice } from "./courseFormat";
import "./courses.css";

const statusLabel: Record<Purchase["status"], string> = {
  pending: "Venter på betaling",
  paid: "Betalt",
  failed: "Mislyktes",
  expired: "Utløpt",
  refunded: "Refundert",
  review: "Til gjennomgang",
};

type Loaded = { courses: Course[]; grants: CourseGrant[]; purchases: Purchase[] };

// Lists what the signed-in user has access to. Purchases are shown with their status, so a pending payment is visible.
export const PurchasesPage = () => {
  const [searchParams] = useSearchParams();
  const [loaded, setLoaded] = useState<Loaded>();
  const [error, setError] = useState<string>();
  const justPaid = searchParams.get("bekreftet") === "1";

  useEffect(() => {
    let active = true;
    Promise.all([listCourses(), listMyCourseGrants(), listMyPurchases()])
      .then(([courses, grants, purchases]) => {
        if (active) setLoaded({ courses, grants, purchases });
      })
      .catch((failure: unknown) => {
        if (active) setError(courseMessage(failure instanceof CourseError ? failure.code : "UNKNOWN"));
      });
    return () => { active = false; };
  }, []);

  if (error) return <main className="page-container courses-page"><Alert>{error}</Alert></main>;
  if (!loaded) return <main className="page-container courses-page"><LoadingPlaceholder label="Laster dine kurs…" height={320} /></main>;

  const titleOf = (courseId: string) => loaded.courses.find(course => course.id === courseId)?.title ?? courseId;
  const activeCourses = [...new Set(loaded.grants.filter(grant => grant.status === "active").map(grant => grant.course_id))];
  const pending = loaded.purchases.some(purchase => purchase.status === "pending");

  return (
    <main className="page-container courses-page">
      <p className="page-label">Konto</p>
      <h1>Mine kurs</h1>

      {justPaid && (
        <Alert tone="success">
          {pending ? "Takk for kjøpet. Betalingen behandles, og kurset låses opp når den er bekreftet." : "Takk for kjøpet. Kurset er klart."}
        </Alert>
      )}

      <section aria-labelledby="my-courses">
        <h2 id="my-courses">Kurs med tilgang</h2>
        {activeCourses.length === 0 && <p className="courses-empty">Du har ingen kurs ennå.</p>}
        <ul className="course-list">
          {activeCourses.map(courseId => (
            <li key={courseId} className="course-card">
              <h3><Link to={`/kurs/${courseId}`}>{titleOf(courseId)}</Link></h3>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="orders">
        <h2 id="orders">Bestillinger</h2>
        {loaded.purchases.length === 0 && <p className="courses-empty">Ingen bestillinger.</p>}
        {loaded.purchases.length > 0 && (
          <ul className="purchase-list">
            {loaded.purchases.map(purchase => (
              <li key={purchase.id} className="purchase-row">
                <span>{titleOf(purchase.course_id)}</span>
                <span>{formatPrice(purchase.amount_ore)}</span>
                <span>{statusLabel[purchase.status]}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
};
