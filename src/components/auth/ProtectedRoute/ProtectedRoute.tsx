import { contentAccessFallback } from "../../../services/subjects/contentAccessFallback";
import { useContext, type ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";

import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";

type ProtectedRouteProps = {
  children: ReactNode;
};

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { user, isLoading } = useContext(AuthContext);
  const location = useLocation();

  const { isLoadingSemesterSubjects, needsSubjectSetup } = useSemesterSubjects();
  const destination = location.pathname + location.search + location.hash;

  if (isLoading || (user && isLoadingSemesterSubjects)) {
    return (
      <main className="page-container">
        <LoadingPlaceholder label="Sjekker innlogging…" height={320} />
      </main>
    );
  }

  if (!user) {
    const backTo = contentAccessFallback(location.pathname, location.search);
    return <Navigate to={backTo} replace state={{ contentAccess: destination }} />;
  }

  if (needsSubjectSetup && location.pathname !== "/semesterstart") {
    return <Navigate to="/semesterstart" replace state={{ from: destination }} />;
  }

  return children;
};