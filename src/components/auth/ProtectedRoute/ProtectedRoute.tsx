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
    const noteList = /^\/fag\/[^/]+\/notater\/[^/]+$/.test(location.pathname)
      ? location.pathname.slice(0, location.pathname.lastIndexOf("/")) + location.search
      : undefined;
    const backTo = location.state?.loginBackTo ?? noteList;
    return (
      <Navigate
        to="/logg-inn"
        replace
        state={{ from: destination, backTo, backWithHistory: Boolean(location.state?.loginBackTo), backLabel: noteList ? "Tilbake til notatlista" : "Tilbake til lista" }}
      />
    );
  }

  if (needsSubjectSetup && location.pathname !== "/semesterstart") {
    return <Navigate to="/semesterstart" replace state={{ from: destination }} />;
  }

  return children;
};