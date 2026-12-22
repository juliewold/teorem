import { Alert } from "../../../components/ui/Alert/Alert";
import { Button } from "../../../components/ui/Button/Button";
import { useState, type SyntheticEvent } from "react";
import { Link } from "react-router-dom";
import { AuthLayout } from "../../../components/auth/AuthLayout/AuthLayout";
import { supabase } from "../../../lib/supabase";
import "./ForgotPasswordPage.css";

export const ForgotPasswordPage = ({ onLogin }: { onLogin?: () => void }) => {
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");
    setIsLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/#/oppdater-passord`,
    });

    if (error) {
      setErrorMessage("Kunne ikke sende e-post.");
      setIsLoading(false);
      return;
    }

    setSuccessMessage(
      "Hvis det finnes en konto med denne e-postadressen, har vi sendt deg en e-post med instruksjoner.",
    );

    setEmail("");
    setIsLoading(false);
  };

  return (
    <AuthLayout label="Tilbakestill passord" title="Glemt passord?">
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

        {errorMessage && (
          <Alert>{errorMessage}</Alert>
        )}

        {successMessage && (
          <Alert tone="success">{successMessage}</Alert>
        )}

        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Sender e-post..." : "Send tilbakestillingslenke"}
        </Button>
      </form>

      <p className="auth-switch">
        {onLogin ? <button className="auth-link-button" type="button" onClick={onLogin}>← Tilbake til innlogging</button> : <Link to="/logg-inn">← Tilbake til innlogging</Link>}
      </p>
    </AuthLayout>
  );
};
