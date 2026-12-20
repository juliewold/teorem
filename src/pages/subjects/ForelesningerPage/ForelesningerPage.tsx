import { COURSE_LECTURES } from "../../../data/tdt4120-forelesninger/lectureIndex";
import { useRememberLearning } from "../../../hooks/useRecentLearning";
import { Navigate, useLocation, useParams } from "react-router-dom";
import { ForelesningerApp } from "../../../data/tdt4120-forelesninger/forside-oppstart";
import "../../../data/tdt4120-forelesninger/forelesninger.css";
import { ExamBankProgressProvider } from "../../../data/tdt4120-forelesninger/eksamen/examBankProgress";
import { ForelesningerApp as TDT4160ForelesningerApp } from "../../../data/tdt4160-forelesninger/forside-oppstart";
import { COURSE_LECTURES as TDT4160_LECTURES } from "../../../data/tdt4160-forelesninger/lectureIndex";
import { LECTURE_BASE as TDT4160_BASE } from "../../../data/tdt4160-forelesninger/routes";
import { subjectConfig } from "../../../services/subjects/subjectConfig";

// Each lecture app has its own base path (see routes.ts in each module), chosen by the subject config.
// The TDT4120 material keeps its own page setup (exam bank provider, stylesheet). TDT4160 has its own module.
const LECTURE_BASE = "/fag/tdt4120/forelesninger";

export const ForelesningerPage = () => {
  const { subjectId } = useParams();
  const { pathname, search } = useLocation();
  const lectureApp = subjectConfig(subjectId).lectureApp;
  const isTdt4160 = lectureApp === "tdt4160";

  const base = isTdt4160 ? TDT4160_BASE : LECTURE_BASE;
  const path = pathname.startsWith(base) ? pathname.slice(base.length) : "";
  const segment = path.split("/")[1];
  const lectureTitle = isTdt4160
    ? TDT4160_LECTURES.find(item => item.ready && !item.hidden && item.key === segment)?.title
    : COURSE_LECTURES.find(item => item.ready && `f${item.no}` === segment)?.title;
  useRememberLearning(subjectId, lectureTitle);

  // The subject page lists every lecture and its themes, so the old lecture overview address leads there.
  // Lectures, themes, the banks and the other pages below it keep their addresses.
  if (!segment && (isTdt4160 || lectureApp === "tdt4120")) return <Navigate to={`/fag/${subjectId}${search}`} replace />;

  if (isTdt4160) {
    return (
      <div className="page-container">
        <div className={segment ? `fl-root fl-lec-${segment}` : "fl-root"}>
          <ExamBankProgressProvider><TDT4160ForelesningerApp path={path} /></ExamBankProgressProvider>
        </div>
      </div>
    );
  }
  if (lectureApp !== "tdt4120") return <Navigate to={`/fag/${subjectId}`} replace />;

  return (
    <div className="page-container">
      <div className={lectureTitle ? `fl-root fl-lec-${segment.slice(1)}` : "fl-root"}>
        <ExamBankProgressProvider><ForelesningerApp path={path} /></ExamBankProgressProvider>
      </div>
    </div>
  );
};
