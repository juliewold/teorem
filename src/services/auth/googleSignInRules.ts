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
