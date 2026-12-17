// Norwegian auth messages and redirect helpers. Pure: no network or React imports,
// so tests can load this module directly.

/** Seconds before the user may request another confirmation e-mail. */
export const RESEND_COOLDOWN_SECONDS = 60;

/**
 * Redirect used by confirmation e-mails. Must match an entry in the Supabase
 * redirect allow list; the production allow list already contains the site root.
 */
export const confirmationRedirectUrl = (origin: string): string =>
  `${origin.replace(/\/+$/, "")}/`;

const GENERIC_SIGN_UP_FAILURE =
  "Vi kunne ikke opprette kontoen. Prøv å logge inn, eller bruk «Glemt passord» hvis du allerede har en konto.";

/**
 * Maps a sign-up error to a message that does not reveal whether an e-mail
 * address is already registered. Username conflicts are reported separately
 * because the username is chosen by the user and checked by the app itself.
 */
export function signUpErrorMessage(rawMessage: string, code?: string): string {
  const passwordMessage = passwordErrorMessage(code);
  if (passwordMessage) return passwordMessage;
  const message = rawMessage.toLowerCase();
  if (message.includes("duplicate") || message.includes("username")) {
    return "Dette brukernavnet er allerede i bruk. Velg et annet.";
  }
  if (message.includes("database error")) {
    return "Kontoen kunne ikke opprettes. Brukernavnet kan allerede være i bruk. Prøv et annet brukernavn.";
  }
  if (message.includes("rate limit") || message.includes("too many") || message.includes("seconds")) {
    return "For mange forsøk. Vent litt og prøv igjen.";
  }
  return GENERIC_SIGN_UP_FAILURE;
}

export const WEAK_PASSWORD_MESSAGE = "Passordet kan ikke brukes. Det må ha minst 12 tegn, og det kan ikke være et vanlig eller lekket passord.";
export const SAME_PASSWORD_MESSAGE = "Det nye passordet må være annerledes enn det gamle.";

/**
 * Maps a server rejection of a password to a message. The server enforces the
 * password policy, so its rejection is shown instead of a generic failure.
 * Returns null when the error is not about the password.
 */
export function passwordErrorMessage(code?: string): string | null {
  if (code === "weak_password") return WEAK_PASSWORD_MESSAGE;
  if (code === "same_password") return SAME_PASSWORD_MESSAGE;
  return null;
}

/** Shown after a sign-up that needs e-mail confirmation. Same text whether or not the address was already registered. */
export const confirmationSentMessage =
  "Hvis e-postadressen kan brukes til en ny konto, har vi sendt en bekreftelseslenke. Sjekk innboksen og søppelpost-mappen.";

/** Shown after a resend request, regardless of whether the address has a pending account. */
export const resendSentMessage =
  "Hvis kontoen venter på bekreftelse, har vi sendt en ny e-post.";

/**
 * Maps a sign-in error. Wrong credentials and unknown e-mail addresses get the
 * same answer. An unconfirmed account gets its own message so the user knows
 * what to do; Supabase only reports it after the password was correct.
 */
export function signInErrorMessage(rawMessage: string, code?: string): string {
  const message = rawMessage.toLowerCase();
  if (code === "email_not_confirmed" || message.includes("email not confirmed")) {
    return "Du må bekrefte e-postadressen før du kan logge inn. Sjekk innboksen, eller send bekreftelsen på nytt.";
  }
  if (message.includes("rate limit") || message.includes("too many")) {
    return "For mange forsøk. Vent litt og prøv igjen.";
  }
  return "Feil e-post eller passord.";
}
