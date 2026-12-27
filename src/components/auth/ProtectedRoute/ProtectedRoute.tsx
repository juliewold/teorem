import { contentAccessFallback } from "../../../services/subjects/contentAccessFallback";
import { useContext, type ReactNode } from "react";
import { Navigate, useLocation, useMatch } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";

import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";

type ProtectedRouteProps = {
  children: ReactNode;
  // Purchased courses are not tied to the subjects chosen on My page, so their routes skip the semester setup.
  skipSemesterSetup?: boolean;
};

export const ProtectedRoute = ({ children, skipSemesterSetup = false }: ProtectedRouteProps) => {
  const { user, isAdmin, isLoading } = useContext(AuthContext);
  const location = useLocation();

  const { isLoadingSemesterSubjects, needsSubjectSetup } = useSemesterSubjects();
  const subjectPreview = useMatch("/fag/:subjectId/*");
  const bypassSetup = skipSemesterSetup || (isAdmin && Boolean(subjectPreview));
  const destination = location.pathname + location.search + location.hash;

  if (isLoading || (user && !bypassSetup && isLoadingSemesterSubjects)) {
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

  if (!bypassSetup && needsSubjectSetup && location.pathname !== "/semesterstart") {
    return <Navigate to="/semesterstart" replace state={{ from: destination }} />;
  }

  return children;
};