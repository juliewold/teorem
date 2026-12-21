import { useRememberLearning } from "../../../hooks/useRecentLearning";
import { Navigate, useLocation, useParams } from "react-router-dom";
import "../../../data/tdt4120-forelesninger/forelesninger.css";
import { ExamBankProgressProvider } from "../../../data/tdt4120-forelesninger/eksamen/examBankProgress";
import { lectureApp as tdt4120LectureApp } from "../../../data/tdt4120-forelesninger/lectureApp";
import { lectureApp as tdt4160LectureApp } from "../../../data/tdt4160-forelesninger/lectureApp";
import type { LectureAppDefinition } from "../../../components/lecture/LectureTopicPage/lectureApp";
import { subjectConfig } from "../../../services/subjects/subjectConfig";

// Hvert fag med forelesninger leverer sin forelesningsmodul her. Fagets lectureApp i konfigurasjonen velger modulen.
// Modulen eier adressen, rotklassen og innholdet. Denne siden bruker det samme for alle fag.
const LECTURE_APPS: Record<string, LectureAppDefinition> = {
  tdt4120: tdt4120LectureApp,
  tdt4160: tdt4160LectureApp,
};

export const ForelesningerPage = () => {
  const { subjectId } = useParams();
  const { pathname, search } = useLocation();
  const appId = subjectConfig(subjectId).lectureApp;
  const app = appId ? LECTURE_APPS[appId] : undefined;

  const path = app && pathname.startsWith(app.base) ? pathname.slice(app.base.length) : "";
  const segment = path.split("/")[1];
  useRememberLearning(subjectId, app?.lectureTitle(segment));

  if (!app) return <Navigate to={`/fag/${subjectId}`} replace />;
  // The subject page lists every lecture and its themes, so the old lecture overview address leads there.
  // Lectures, themes, the banks and the other pages below it keep their addresses.
  if (!segment) return <Navigate to={`/fag/${subjectId}${search}`} replace />;

  return (
    <div className="page-container">
      <div className={app.rootClassName(segment, app.lectureTitle(segment))}>
        <ExamBankProgressProvider><app.Page path={path} /></ExamBankProgressProvider>
      </div>
    </div>
  );
};
