import { signInErrorMessage } from "../../../services/auth/authMessages";
import { registrationDestination } from "../../../services/auth/registrationDestination";
import { useState, type SyntheticEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthLayout } from "../../../components/auth/AuthLayout/AuthLayout";
import { GoogleSignInButton } from "../../../components/auth/GoogleSignInButton/GoogleSignInButton";
import { supabase } from "../../../lib/supabase";
import "./LoginPage.css";

export const LoginPage = ({ onSuccess, onRegister, onReset }: { onSuccess?: () => void; onRegister?: () => void; onReset?: () => void }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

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
      setIsLoading(false);
      return;
    }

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
          <p className="auth-message auth-message-error">{errorMessage}</p>
        )}

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Logger inn..." : "Logg inn"}
        </button>
      </form>
      <GoogleSignInButton onError={setErrorMessage} />
      <p className="auth-switch">
        Har du ikke en konto? {onRegister ? <button className="auth-link-button" type="button" onClick={onRegister}>Registrer deg</button> : <Link to="/registrer" state={location.state}>Registrer deg</Link>}
      </p>
    </AuthLayout>
  );
};
