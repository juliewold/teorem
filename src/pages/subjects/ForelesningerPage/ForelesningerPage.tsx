import { useEffect, useState } from "react";
import { useRememberLearning } from "../../../hooks/useRecentLearning";
import { Navigate, useLocation, useParams } from "react-router-dom";
import "../../../data/tdt4120-forelesninger/forelesninger.css";
import { ExamBankProgressProvider } from "../../../data/tdt4120-forelesninger/eksamen/examBankProgress";
import type { LectureAppDefinition } from "../../../components/lecture/LectureTopicPage/lectureApp";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { loadLectureApp } from "../../../services/subjects/lectureApps";
import { hasLectureModule } from "../../../services/subjects/subjectContent";

// Every subject with lectures has its own lecture module, found by its folder (see services/subjects/lectureApps.ts).
// The module is loaded when a lecture page is opened, so a subject's lectures are not downloaded for another subject.
// This page is the same for all subjects: the module owns the address rules, the root class and the content.
export const ForelesningerPage = () => {
  const { subjectId } = useParams();
  const { pathname, search } = useLocation();
  const available = subjectId !== undefined && hasLectureModule(subjectId);
  const [loaded, setLoaded] = useState<{ subjectId: string; app: LectureAppDefinition }>();

  useEffect(() => {
    if (!subjectId || !available) return;
    let cancelled = false;
    loadLectureApp(subjectId).then(app => { if (app && !cancelled) setLoaded({ subjectId, app }); });
    return () => { cancelled = true; };
  }, [available, subjectId]);

  const app = loaded && loaded.subjectId === subjectId ? loaded.app : undefined;
  const base = `/fag/${subjectId}/forelesninger`;
  const path = pathname.startsWith(base) ? pathname.slice(base.length) : "";
  const segment = path.split("/")[1];
  useRememberLearning(subjectId, app?.lectureTitle(segment));

  if (!available || !subjectId) return <Navigate to={`/fag/${subjectId}`} replace />;
  // The subject page lists every lecture and its themes, so the old lecture overview address leads there.
  // Lectures, themes, the banks and the other pages below it keep their addresses.
  if (!segment) return <Navigate to={`/fag/${subjectId}${search}`} replace />;
  if (!app) return <LoadingPlaceholder label="Laster forelesningen" />;

  return (
    <div className="page-container">
      <div className={app.rootClassName(segment, app.lectureTitle(segment))}>
        <ExamBankProgressProvider><app.Page path={path} /></ExamBankProgressProvider>
      </div>
    </div>
  );
};
