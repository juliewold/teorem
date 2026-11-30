import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { ForelesningerApp } from "../../../data/tdt4120-forelesninger/forside-oppstart";
import "../../../data/tdt4120-forelesninger/forelesninger.css";

// The lecture material is written for TDT4120 only. Its internal links use the same base path (see routes.ts).
const LECTURE_BASE = "/fag/tdt4120/forelesninger";

export const ForelesningerPage = () => {
  const { subjectId } = useParams();
  const { pathname } = useLocation();

  if (subjectId !== "tdt4120") return <Navigate to={`/fag/${subjectId}`} replace />;

  const path = pathname.startsWith(LECTURE_BASE) ? pathname.slice(LECTURE_BASE.length) : "";
  return (
    <div className="page-container">
      <Link to={`/fag/${subjectId}`} className="back-link">
        ← Tilbake til fagsiden
      </Link>

      <div className="fl-root">
        <ForelesningerApp path={path} />
      </div>
    </div>
  );
};
