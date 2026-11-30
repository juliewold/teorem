import { Navigate, useParams } from "react-router-dom";

import { hasStaticLectures } from "../../../services/subjects/subjectContent";

// The old tema pages are replaced by the lecture module for subjects that have one.
// The tema content and its routes stay in place; only the links are forwarded.
export const LegacyTemaRedirect = ({ children }: { children: React.ReactNode }) => {
  const { subjectId = "" } = useParams();

  if (hasStaticLectures(subjectId)) {
    return <Navigate to={`/fag/${subjectId}/forelesninger`} replace />;
  }

  return children;
};
