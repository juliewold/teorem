import { useContext, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import {
  ACCOUNT_SETTINGS_PATH,
  GOOGLE_REAUTH_KEY,
  shouldReturnToDeletionSettings,
} from "../../../services/auth/googleSignInRules";

/**
 * Takes the user from the Google return to the account deletion dialog. The dialog itself,
 * its final "SLETT" confirmation and the server checks stay unchanged. Navigates only once per
 * page load, so the user can still move on within the re-authentication window.
 */
export const GoogleReauthReturn = () => {
  const { user, isLoading } = useContext(AuthContext);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const handled = useRef(false);

  useEffect(() => {
    if (handled.current) return;
    const shouldReturn = shouldReturnToDeletionSettings({
      isLoading,
      signedIn: Boolean(user),
      pathname,
      reauthStartedAt: sessionStorage.getItem(GOOGLE_REAUTH_KEY),
      now: Date.now(),
    });
    if (!shouldReturn) return;
    handled.current = true;
    navigate(ACCOUNT_SETTINGS_PATH, { replace: true });
  }, [isLoading, user, pathname, navigate]);

  return null;
};
