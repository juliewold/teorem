import { registrationDestination } from "../../../services/auth/registrationDestination";
import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";
import { useContext, type ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext/AuthContext";

type PublicOnlyRouteProps = {
  children: ReactNode;
};

export const PublicOnlyRoute = ({ children }: PublicOnlyRouteProps) => {
  const { user, isLoading } = useContext(AuthContext);

  const { state } = useLocation();

  if (isLoading) {
    return (
      <main className="page-container">
        <LoadingPlaceholder label="Laster..." />
      </main>
    );
  }

  if (user) {
    return <Navigate to={state?.from ?? registrationDestination(user.user_metadata) ?? "/min-side"} replace />;
  }

  return children;
};