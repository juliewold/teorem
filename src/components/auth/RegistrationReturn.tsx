import { useContext, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import { registrationDestination } from "../../services/auth/registrationDestination";

export function RegistrationReturn({ children }: { children: ReactNode }) {
  const { user } = useContext(AuthContext);
  const target = registrationDestination(user?.user_metadata);
  return target ? <Navigate to={target} replace /> : children;
}
