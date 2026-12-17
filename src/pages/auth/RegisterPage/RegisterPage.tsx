import { useEffect, useState, type SyntheticEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthLayout } from "../../../components/auth/AuthLayout/AuthLayout";
import { GoogleSignInButton } from "../../../components/auth/GoogleSignInButton/GoogleSignInButton";
import { supabase } from "../../../lib/supabase";
import {
  RESEND_COOLDOWN_SECONDS,
  confirmationRedirectUrl,
  confirmationSentMessage,
  resendSentMessage,
  signUpErrorMessage,
} from "../../../services/auth/authMessages";
import { passwordIsBreached } from "../../../services/auth/breachedPasswordCheck";
import { registrationDestination } from "../../../services/auth/registrationDestination";
import { isUsernameAvailable } from "../../../services/auth/usernameAvailabilityService";
import {
  maxPasswordLength,
  maxUsernameLength,
  minPasswordLength,
  minUsernameLength,
  passwordRules,
  usernameIsValid,
  usernameRules,
} from "./registerValidation";
import "./RegisterPage.css";

type UsernameStatus = "idle" | "checking" | "available" | "taken" | "unknown";

const hintClass = (ok: boolean) => (ok ? "auth-hint auth-hint-ok" : "auth-hint auth-hint-bad");

export const RegisterPage = ({ onLogin, onSuccess, destination }: { onLogin?: () => void; onSuccess?: () => void; destination?: string }) => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  // Result of the last availability check, tagged with the username it was for.
  const [usernameResult, setUsernameResult] = useState<{ name: string; status: UsernameStatus } | null>(null);

  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  // Set when sign-up needs e-mail confirmation; replaces the form with a resend panel.
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);
  const [resendNotice, setResendNotice] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setTimeout(() => setResendCooldown((seconds) => seconds - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [resendCooldown]);

  // Live availability check, debounced so we do not query on every keystroke.
  useEffect(() => {
    if (!usernameIsValid(username)) return;
    const name = username.trim().toLowerCase();
    const timer = window.setTimeout(async () => {
      const available = await isUsernameAvailable(name);
      const status: UsernameStatus = available === null ? "unknown" : available ? "available" : "taken";
      setUsernameResult({ name, status });
    }, 400);
    return () => window.clearTimeout(timer);
  }, [username]);

  const usernameChecks = usernameRules(username);
  const normalizedUsername = username.trim().toLowerCase();
  // Account names must not appear in the password, so a guessed profile cannot be used to crack it.
  const accountNames = [normalizedUsername, email.split("@")[0] ?? "", ...fullName.split(/\s+/)];
  const passwordChecks = passwordRules(password, accountNames);
  const usernameStatus: UsernameStatus = !usernameIsValid(username)
    ? "idle"
    : usernameResult?.name === normalizedUsername
      ? usernameResult.status
      : "checking";
  const canSubmit =
    usernameIsValid(username) &&
    usernameStatus !== "taken" &&
    passwordChecks.all &&
    !isLoading;

  const handleSubmit = async (
    event: SyntheticEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    setErrorMessage("");

    if (!privacyAccepted) {
      setErrorMessage("Du må lese og godta personvernerklæringen for å opprette konto.");
      return;
    }

    if (usernameStatus === "taken") {
      setErrorMessage("Dette brukernavnet er allerede i bruk. Velg et annet.");
      return;
    }

    if (!passwordChecks.all) {
      setErrorMessage("Passordet oppfyller ikke kravene. Se listen under passordfeltet.");
      return;
    }

    setIsLoading(true);

    // Fails open: an unreachable breach check does not block sign-up.
    if ((await passwordIsBreached(password)) === true) {
      setErrorMessage("Dette passordet finnes i kjente datalekkasjer. Velg et annet passord.");
      setIsLoading(false);
      return;
    }

    const address = email.trim();
    const { error, data } = await supabase.auth.signUp({
      email: address,
      password,
      options: {
        emailRedirectTo: confirmationRedirectUrl(window.location.origin),
        data: {
          username: normalizedUsername,
          full_name: fullName.trim(),
          teorem_registration_pending: true,
          teorem_registration_destination: destination ?? state?.from ?? null,
        },
      },
    });

    if (error) {
      setErrorMessage(signUpErrorMessage(error.message, error.code));
      setIsLoading(false);
      return;
    }

    // Confirmation off: the session is already active, so continue into the app
    // instead of asking the user to check their inbox.
    if (data.session) {
      if (onSuccess) onSuccess();
      else navigate(registrationDestination(data.user?.user_metadata) ?? "/min-side", { replace: true });
      return;
    }

    // No session: e-mail confirmation is on. Same answer whether or not the
    // address already had an account, so the form does not reveal registrations.
    setPassword("");
    setPendingEmail(address);
    setResendCooldown(RESEND_COOLDOWN_SECONDS);
    setIsLoading(false);
  };

  const handleResend = async () => {
    if (!pendingEmail || resendCooldown > 0) return;
    setResendNotice("");
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: pendingEmail,
      options: { emailRedirectTo: confirmationRedirectUrl(window.location.origin) },
    });
    const rateLimited = error?.message.toLowerCase().match(/rate limit|too many|seconds/);
    setResendNotice(rateLimited ? "For mange forsøk. Vent litt og prøv igjen." : resendSentMessage);
    setResendCooldown(RESEND_COOLDOWN_SECONDS);
  };

  if (pendingEmail) {
    return (
      <AuthLayout label="Bekreft e-posten din" title="Sjekk innboksen">
        <p className="auth-message auth-message-success" role="status">{confirmationSentMessage}</p>
        <div className="auth-form">
          <button type="button" onClick={handleResend} disabled={resendCooldown > 0}>
            {resendCooldown > 0 ? `Send på nytt om ${resendCooldown} s` : "Send bekreftelsen på nytt"}
          </button>
          {resendNotice && <p className="auth-message" role="status">{resendNotice}</p>}
        </div>
        <p className="auth-switch">
          Har du bekreftet allerede?{" "}
          {onLogin ? <button className="auth-link-button" type="button" onClick={onLogin}>Logg inn</button> : <Link to="/logg-inn" state={state}>Logg inn</Link>}
        </p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout label="Opprett en konto" title="Registrer deg">
      <form className="auth-form" onSubmit={handleSubmit}>
        <label htmlFor="username">Brukernavn</label>
        <input
          id="username"
          type="text"
          placeholder="Velg et brukernavn"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          autoComplete="username"
          minLength={minUsernameLength}
          maxLength={maxUsernameLength}
          pattern="[A-Za-z0-9_\-]+"
          title="Bruk bare bokstaver, tall, bindestrek og understrek."
          aria-describedby="username-hints"
          required
        />
        <div id="username-hints" className="auth-hints" aria-live="polite">
          <p className={hintClass(usernameChecks.length)}>
            {usernameChecks.length ? "✓" : "✗"} {minUsernameLength}–{maxUsernameLength} tegn
          </p>
          <p className={hintClass(usernameChecks.characters)}>
            {usernameChecks.characters ? "✓" : "✗"} Bare bokstaver, tall, bindestrek (-) og understrek (_)
          </p>
          {usernameStatus === "checking" && <p className="auth-hint">Sjekker om brukernavnet er ledig…</p>}
          {usernameStatus === "available" && <p className="auth-hint auth-hint-ok">✓ Brukernavnet er ledig</p>}
          {usernameStatus === "taken" && <p className="auth-hint auth-hint-bad">✗ Brukernavnet er allerede i bruk</p>}
        </div>

        <label htmlFor="fullName">Fullt navn</label>
        <input
          id="fullName"
          type="text"
          placeholder="Ola Nordmann"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          autoComplete="name"
          required
        />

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
          placeholder="Velg et passord"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="new-password"
          minLength={minPasswordLength}
          maxLength={maxPasswordLength}
          aria-describedby="password-hints"
          required
        />
        <div id="password-hints" className="auth-hints" aria-live="polite">
          <p className={hintClass(passwordChecks.length)}>
            {passwordChecks.length ? "✓" : "✗"} {minPasswordLength}–{maxPasswordLength} tegn. Mellomrom er tillatt.
          </p>
          <p className={hintClass(passwordChecks.notCommon)}>
            {passwordChecks.notCommon ? "✓" : "✗"} Ikke et vanlig passord
          </p>
          <p className={hintClass(passwordChecks.notAccountName)}>
            {passwordChecks.notAccountName ? "✓" : "✗"} Inneholder ikke brukernavn, e-post eller navn
          </p>
        </div>

        <label className="auth-checkbox">
          <input
            type="checkbox"
            checked={privacyAccepted}
            onChange={(event) => setPrivacyAccepted(event.target.checked)}
            required
          />
          <span>
            Jeg har lest og godtar{" "}
            <Link to="/personvern">personvernerklæringen</Link>.
          </span>
        </label>

        {errorMessage && (
          <p className="auth-message auth-message-error">
            {errorMessage}
          </p>
        )}

        <button type="submit" disabled={!canSubmit}>
          {isLoading ? "Oppretter konto..." : "Registrer deg"}
        </button>
      </form>
      <GoogleSignInButton onError={setErrorMessage} />

      <p className="auth-switch">
        Har du allerede en konto?{" "}
        {onLogin ? <button className="auth-link-button" type="button" onClick={onLogin}>Logg inn</button> : <Link to="/logg-inn" state={state}>Logg inn</Link>}
      </p>
    </AuthLayout>
  );
};
