import { COURSE_LECTURES } from "../../../data/tdt4120-forelesninger/lectureIndex";
import { useRememberLearning } from "../../../hooks/useRecentLearning";
import { Navigate, useLocation, useParams } from "react-router-dom";
import { ForelesningerApp } from "../../../data/tdt4120-forelesninger/forside-oppstart";
import "../../../data/tdt4120-forelesninger/forelesninger.css";
import { ExamBankProgressProvider } from "../../../data/tdt4120-forelesninger/eksamen/examBankProgress";

// The lecture material is written for TDT4120 only. Its internal links use the same base path (see routes.ts).
const LECTURE_BASE = "/fag/tdt4120/forelesninger";

export const ForelesningerPage = () => {
  const { subjectId } = useParams();
  const { pathname } = useLocation();

  const path = pathname.startsWith(LECTURE_BASE) ? pathname.slice(LECTURE_BASE.length) : "";
  const lecture = COURSE_LECTURES.find(item => item.ready && `f${item.no}` === path.split("/")[1]);
  useRememberLearning(subjectId, lecture?.title);
  if (subjectId !== "tdt4120") return <Navigate to={`/fag/${subjectId}`} replace />;

  return (
    <div className="page-container">

      <div className={lecture ? `fl-root fl-lec-${lecture.no}` : "fl-root"}>
        <ExamBankProgressProvider><ForelesningerApp path={path} /></ExamBankProgressProvider>
      </div>
    </div>
  );
};
