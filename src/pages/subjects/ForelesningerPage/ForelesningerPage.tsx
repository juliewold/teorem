import { useEffect, useState } from "react";
import { useRememberLearning } from "../../../hooks/useRecentLearning";
import { Navigate, useLocation, useParams } from "react-router-dom";
import "../../../components/lecture/forelesninger.css";
import { ExamBankProgressProvider } from "../../../components/exams/examBank/examBankProgress";
import type { LectureAppDefinition } from "../../../components/lecture/LectureTopicPage/lectureApp";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { LectureLoadError } from "../../../components/lecture/LectureLoadError/LectureLoadError";
import { loadLectureApp } from "../../../services/subjects/lectureApps";
import { hasLectureModule } from "../../../services/subjects/subjectContent";

// Every subject with lectures has its own lecture module, found in its subject module (see services/subjects/lectureApps.ts).
// The module is loaded when a lecture page is opened, so a subject's lectures are not downloaded for another subject.
// This page is the same for all subjects: the module owns the address rules, the root class and the content.
export const ForelesningerPage = () => {
  const { subjectId } = useParams();
  const { pathname, search } = useLocation();
  const available = subjectId !== undefined && hasLectureModule(subjectId);
  const [loaded, setLoaded] = useState<{ subjectId: string; app?: LectureAppDefinition }>();

  useEffect(() => {
    if (!subjectId || !available) return;
    let cancelled = false;
    loadLectureApp(subjectId)
      .then(app => { if (app && !cancelled) setLoaded({ subjectId, app }); })
      .catch(error => {
        console.error("Kunne ikke laste forelesningen:", error);
        if (!cancelled) setLoaded({ subjectId });
      });
    return () => { cancelled = true; };
  }, [available, subjectId]);

  // Loaded without an app means that the download failed.
  const current = loaded?.subjectId === subjectId ? loaded : undefined;
  const app = current?.app;
  const base = `/fag/${subjectId}/forelesninger`;
  const path = pathname.startsWith(base) ? pathname.slice(base.length) : "";
  const segment = path.split("/")[1];
  useRememberLearning(subjectId, app?.lectureTitle(segment));

  if (!available || !subjectId) return <Navigate to={`/fag/${subjectId}`} replace />;
  // The subject page lists every lecture and its themes, so the old lecture overview address leads there.
  // Lectures, themes, the banks and the other pages below it keep their addresses.
  if (!segment) return <Navigate to={`/fag/${subjectId}${search}`} replace />;
  if (current && !app) return <LectureLoadError />;
  if (!app) return <LoadingPlaceholder label="Laster forelesningen" />;

  return (
    <div className="page-container">
      <div className={app.rootClassName(segment, app.lectureTitle(segment))}>
        <ExamBankProgressProvider><app.Page path={path} /></ExamBankProgressProvider>
      </div>
    </div>
  );
};
