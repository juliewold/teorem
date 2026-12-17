import { useState } from "react";
import { signInWithGoogle } from "../../../services/auth/googleSignInService";
import "./GoogleSignInButton.css";

export const GoogleSignInButton = ({ onError }: { onError: (message: string) => void }) => {
  const [busy, setBusy] = useState(false);

  const handleClick = async () => {
    setBusy(true);
    const problem = await signInWithGoogle(window.location.origin);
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
        {busy ? "Sender deg til Google…" : "Fortsett med Google"}
      </button>
    </>
  );
};
