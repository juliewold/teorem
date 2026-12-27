import { Alert } from "../../ui/Alert/Alert";
import { Button } from "../../ui/Button/Button";
import { RESEND_COOLDOWN_SECONDS, confirmationRedirectUrl, resendSentMessage, signInErrorMessage } from "../../../services/auth/authMessages";
import { registrationDestination } from "../../../services/auth/registrationDestination";
import { clearOAuthErrorFlash, peekOAuthErrorFlash } from "../../../services/auth/oauthErrorRedirect";
import { useEffect, useState, type SyntheticEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthLayout } from "../AuthLayout/AuthLayout";
import { GoogleSignInButton } from "../GoogleSignInButton/GoogleSignInButton";
import { supabase } from "../../../lib/supabase";
import { clearGoogleSignInReturn } from "../../../services/auth/googleSignInReturn";

export const LoginForm = ({ onSuccess, onRegister, onReset, destination }: { onSuccess?: () => void; onRegister?: () => void; onReset?: () => void; destination?: string }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // Message left by a refused Google sign-in that redirected back here.
  const [errorMessage, setErrorMessage] = useState(() => peekOAuthErrorFlash() ?? "");
  const [isLoading, setIsLoading] = useState(false);
  // Set when sign-in fails because the address is not confirmed yet; enables the resend action.
  const [unconfirmedEmail, setUnconfirmedEmail] = useState<string | null>(null);
  const [resendNotice, setResendNotice] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    clearOAuthErrorFlash();
  }, []);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setTimeout(() => setResendCooldown((seconds) => seconds - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [resendCooldown]);

  const handleResend = async () => {
    if (!unconfirmedEmail || resendCooldown > 0) return;
    setResendNotice("");
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: unconfirmedEmail,
      options: { emailRedirectTo: confirmationRedirectUrl(window.location.origin) },
    });
    // Same answer whether or not the address has an account, except for the rate limit.
    const rateLimited = error?.message.toLowerCase().match(/rate limit|too many|seconds/);
    setResendNotice(rateLimited ? "For mange forsøk. Vent litt og prøv igjen." : resendSentMessage);
    setResendCooldown(RESEND_COOLDOWN_SECONDS);
  };

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    setErrorMessage("");
    setIsLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorMessage(signInErrorMessage(error.message, error.code));
      setUnconfirmedEmail(error.code === "email_not_confirmed" ? email.trim() : null);
      setResendNotice("");
      setIsLoading(false);
      return;
    }

    clearGoogleSignInReturn();
    const from = location.state?.from ?? registrationDestination(data.user?.user_metadata) ?? "/min-side";

    if (onSuccess) onSuccess();
    else navigate(from, { replace: true });
  };

  return (
    <AuthLayout label="Velkommen tilbake" title="Logg inn">
      {!onSuccess && new URLSearchParams(location.search).get("accountDeleted") === "1" && <p role="status">Kontoen er slettet. Takk for at du brukte Teorem.</p>}
      <form className="auth-form" onSubmit={handleSubmit}>
        <label htmlFor="email">E-post</label>
        <input
          id="email"
          type="email"
          placeholder="navn@eksempel.no"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
        />

        <label htmlFor="password">Passord</label>
        <input
          id="password"
          type="password"
          placeholder="Skriv inn passordet ditt"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          required
        />

        {onReset ? <button className="auth-link-button forgot-password-link" type="button" onClick={onReset}>Glemt passord?</button> : <Link to="/glemt-passord" className="forgot-password-link">
          Glemt passord?
        </Link>}

        {errorMessage && (
          <Alert>{errorMessage}</Alert>
        )}

        {unconfirmedEmail && (
          <button type="button" onClick={handleResend} disabled={resendCooldown > 0}>
            {resendCooldown > 0 ? `Send på nytt om ${resendCooldown} s` : "Send bekreftelsen på nytt"}
          </button>
        )}
        {resendNotice && <Alert tone="info">{resendNotice}</Alert>}

        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Logger inn..." : "Logg inn"}
        </Button>
      </form>
      <GoogleSignInButton onError={setErrorMessage} returnTo={destination ?? location.state?.from} />
      <p className="auth-switch">
        Har du ikke en konto? {onRegister ? <button className="auth-link-button" type="button" onClick={onRegister}>Registrer deg</button> : <Link to="/registrer" state={location.state}>Registrer deg</Link>}
      </p>
    </AuthLayout>
  );
};
