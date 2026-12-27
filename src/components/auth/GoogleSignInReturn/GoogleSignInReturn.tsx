import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { takeGoogleSignInReturn } from "../../../services/auth/googleSignInReturn";

/**
 * After a Google sign-in, sends the user to the address stored before the redirect: the course they came from,
 * or Min side. Ordinary visits to the site root keep showing the front page, because nothing is stored for them.
 */
export const GoogleSignInReturn = () => {
  const { user, isLoading } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoading || !user) return;
    const target = takeGoogleSignInReturn();
    if (target) navigate(target, { replace: true });
  }, [isLoading, user, navigate]);

  return null;
};
