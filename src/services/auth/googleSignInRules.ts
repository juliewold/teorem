// Pure rules for Google sign-in and Google re-authentication before account deletion.
// No Supabase or browser imports, so tests can load this module directly.

export const googleSignInErrorMessage = "Kunne ikke starte innlogging med Google. Prøv igjen.";

/** sessionStorage key set just before a Google re-authentication for account deletion. */
export const GOOGLE_REAUTH_KEY = "teorem.accountDeletion.googleReauthStartedAt";

/** Must be shorter than the 300 second window the delete-account function accepts. */
export const GOOGLE_REAUTH_MAX_AGE_MS = 4 * 60 * 1000;

/**
 * Options for signInWithOAuth. Redirects to the site root, which is on the
 * Supabase allow list (https://teorem.no/). Adding a hash route would require a
 * new allow-list entry in production.
 */
export function googleSignInOptions(origin: string) {
  return {
    provider: "google" as const,
    options: {
      redirectTo: `${origin.replace(/\/+$/, "")}/`,
      queryParams: { prompt: "select_account" },
    },
  };
}

/** True when the account can sign in with a password (an e-mail identity exists). Unknown identities fail closed to the password path. */
export function hasPasswordLogin(identities: { provider?: string }[] | undefined | null): boolean {
  if (!Array.isArray(identities)) return true;
  return identities.some((identity) => identity.provider === "email");
}

/** Whether a stored re-authentication start time is still usable. */
export function googleReauthIsFresh(startedAt: string | null, now: number): boolean {
  if (!startedAt) return false;
  const started = Number(startedAt);
  return Number.isFinite(started) && now - started >= 0 && now - started <= GOOGLE_REAUTH_MAX_AGE_MS;
}

/** Shown when Google sign-in is refused for an account, e.g. an account that must keep password sign-in. */
export const googleLinkBlockedMessage = "Google-innlogging kan ikke brukes for denne kontoen. Logg inn med e-post og passord.";

/** sessionStorage key for a message that survives the redirect back to the login page. */
export const OAUTH_FLASH_KEY = "teorem.auth.flash";

/**
 * Failed OAuth callbacks come back to the site root with the error in the URL fragment,
 * e.g. "#error=server_error&error_code=unexpected_failure&...". Successful callbacks carry
 * access_token instead. Returns the Norwegian message for a failed callback, else null.
 */
export function oauthErrorMessageFromHash(hash: string): string | null {
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  return params.has("error") || params.has("error_code") ? googleLinkBlockedMessage : null;
}

/** The settings page is where the account deletion dialog lives. */
export const ACCOUNT_SETTINGS_PATH = "/innstillinger";

/**
 * Google sends the browser back to the site root, so a fresh re-authentication for account
 * deletion must be taken to the settings page once the session is known. Read-only.
 */
export function shouldReturnToDeletionSettings(input: {
  isLoading: boolean;
  signedIn: boolean;
  pathname: string;
  reauthStartedAt: string | null;
  now: number;
}): boolean {
  if (input.isLoading || !input.signedIn) return false;
  if (input.pathname === ACCOUNT_SETTINGS_PATH) return false;
  return googleReauthIsFresh(input.reauthStartedAt, input.now);
}
