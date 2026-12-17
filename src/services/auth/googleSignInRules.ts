// Pure rules for Google sign-in and Google re-authentication before account deletion.
// No Supabase or browser imports, so tests can load this module directly.

export const googleSignInErrorMessage = "Kunne ikke starte innlogging med Google. Prøv igjen.";

/** sessionStorage key for a Google re-authentication for account deletion (pending, then confirmed). */
export const GOOGLE_REAUTH_KEY = "teorem.accountDeletion.googleReauth";

/**
 * How long a confirmed re-authentication stays usable. Must be shorter than the 300 second window
 * the delete-account function accepts for the Google login time.
 */
export const GOOGLE_REAUTH_MAX_AGE_MS = 4 * 60 * 1000;

/**
 * How long after the click the return from Google is still accepted. Google sign-in can include
 * account choice, a password and a second factor, so this is longer than the confirmed window.
 * The server does not measure from the click; it checks the Google login time at deletion.
 */
export const GOOGLE_REAUTH_PENDING_MAX_MS = 15 * 60 * 1000;

/** Allowed difference between this browser's clock and the token times from Supabase. */
export const GOOGLE_REAUTH_CLOCK_TOLERANCE_MS = 5 * 1000;

export type PendingGoogleReauth = { state: "pending"; userId: string; startedAt: number };
export type ConfirmedGoogleReauth = { state: "confirmed"; userId: string; reauthAt: number };
export type GoogleReauthRecord = PendingGoogleReauth | ConfirmedGoogleReauth;

/** Reads the stored record. Anything that does not have the expected shape is ignored. */
export function parseGoogleReauth(raw: string | null): GoogleReauthRecord | null {
  if (!raw) return null;
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  if (typeof record.userId !== "string" || record.userId === "") return null;
  if (record.state === "pending" && typeof record.startedAt === "number" && Number.isFinite(record.startedAt)) {
    return { state: "pending", userId: record.userId, startedAt: record.startedAt };
  }
  if (record.state === "confirmed" && typeof record.reauthAt === "number" && Number.isFinite(record.reauthAt)) {
    return { state: "confirmed", userId: record.userId, reauthAt: record.reauthAt };
  }
  return null;
}

/** Times (ms) of the OAuth logins in an access token's `amr` claim. Only the claim is read; the server verifies the token. */
export function oauthAuthTimesFromAccessToken(accessToken: string): number[] {
  const payload = accessToken.split(".")[1];
  if (!payload) return [];
  try {
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const claims = JSON.parse(atob(base64 + "=".repeat((4 - (base64.length % 4)) % 4))) as { amr?: unknown };
    if (!Array.isArray(claims.amr)) return [];
    const times: number[] = [];
    for (const entry of claims.amr) {
      if (!entry || typeof entry !== "object") continue;
      const { method, timestamp } = entry as { method?: unknown; timestamp?: unknown };
      if (method === "oauth" && typeof timestamp === "number" && Number.isFinite(timestamp)) times.push(timestamp * 1000);
    }
    return times;
  } catch {
    return [];
  }
}

export type GoogleReauthReview =
  | { outcome: "confirmed"; reauthAt: number }
  | { outcome: "cancelled" };

/**
 * Decides what a return from Google means. Only a Google login of the same account that happened
 * after the re-authentication started counts. A password session, an ordinary Google sign-in before
 * the click, another account, a stale start or a cancelled Google step all cancel.
 */
export function reviewGoogleReauthReturn(input: {
  record: PendingGoogleReauth;
  userId: string;
  sessionUserId: string | null;
  oauthAuthTimesMs: number[];
  now: number;
}): GoogleReauthReview {
  const { record, userId, sessionUserId, oauthAuthTimesMs, now } = input;
  const tolerance = GOOGLE_REAUTH_CLOCK_TOLERANCE_MS;
  if (record.userId !== userId || sessionUserId !== userId) return { outcome: "cancelled" };
  if (now - record.startedAt > GOOGLE_REAUTH_PENDING_MAX_MS || now - record.startedAt < -tolerance) return { outcome: "cancelled" };
  const fresh = oauthAuthTimesMs.filter(time => time >= record.startedAt - tolerance && time <= now + tolerance);
  if (fresh.length === 0) return { outcome: "cancelled" };
  const reauthAt = Math.max(...fresh);
  if (now - reauthAt > GOOGLE_REAUTH_MAX_AGE_MS) return { outcome: "cancelled" };
  return { outcome: "confirmed", reauthAt };
}

/** True when the stored record is a completed re-authentication of this account, still inside the window. */
export function isGoogleReauthConfirmed(record: GoogleReauthRecord | null, userId: string, now: number): boolean {
  if (!record || record.state !== "confirmed" || record.userId !== userId) return false;
  const age = now - record.reauthAt;
  return age <= GOOGLE_REAUTH_MAX_AGE_MS && age >= -GOOGLE_REAUTH_CLOCK_TOLERANCE_MS;
}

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
