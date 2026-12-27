import { useState } from "react";
import { signInWithGoogle } from "../../../services/auth/googleSignInService";
import "./GoogleSignInButton.css";

// Official Google "G" (Sign in with Google assets), stored unchanged in public/google/.
const GoogleLogo = () => (
  <img className="google-sign-in-logo" src="/google/google-g-logo.svg" width={18} height={18} alt="" aria-hidden="true" />
);

export const GoogleSignInButton = ({ onError, returnTo }: { onError: (message: string) => void; returnTo?: string }) => {
  const [busy, setBusy] = useState(false);

  const handleClick = async () => {
    setBusy(true);
    const problem = await signInWithGoogle(window.location.origin, returnTo);
    // On success the browser leaves the page for Google, so only failures reach this line.
    if (problem) {
      onError(problem);
      setBusy(false);
    }
  };

  return (
    <>
      <p className="auth-divider" aria-hidden="true">eller</p>
      <button type="button" className="google-sign-in-button" onClick={handleClick} disabled={busy}>
        <GoogleLogo />
        <span>{busy ? "Sender deg til Google…" : "Fortsett med Google"}</span>
      </button>
    </>
  );
};
