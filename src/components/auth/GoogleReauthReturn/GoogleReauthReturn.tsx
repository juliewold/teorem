import { useContext, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { ACCOUNT_SETTINGS_PATH } from "../../../services/auth/googleSignInRules";
import { readGoogleReauth, reviewPendingGoogleReauth } from "../../../services/auth/googleSignInService";

/**
 * After the Google return, checks the pending re-authentication for the signed-in account. Only a
 * confirmed re-authentication opens the account deletion dialog on the settings page. Ordinary
 * Google sign-ins, another account or a cancelled step leave the user where they were.
 */
export const GoogleReauthReturn = () => {
  const { user, isLoading } = useContext(AuthContext);
  const navigate = useNavigate();
  const reviewing = useRef(false);

  useEffect(() => {
    if (isLoading || !user || reviewing.current) return;
    if (readGoogleReauth()?.state !== "pending") return;
    reviewing.current = true;
    void reviewPendingGoogleReauth(user.id).then(outcome => {
      reviewing.current = false;
      if (outcome === "confirmed") navigate(ACCOUNT_SETTINGS_PATH, { replace: true });
    });
  }, [isLoading, user, navigate]);

  return null;
};
