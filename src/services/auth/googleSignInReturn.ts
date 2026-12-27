import { internalReturnPath } from "../../seo/routing.ts";

/** sessionStorage key for the address a Google sign-in should return to. */
export const GOOGLE_RETURN_KEY = "teorem.auth.googleReturn";
/** Ordinary sign-in destination when no safe return address is known. */
export const SIGN_IN_HOME_PATH = "/min-side";
// Long enough for the Google round trip, short enough that an abandoned attempt cannot redirect a later sign-in.
const MAX_AGE_MS = 15 * 60 * 1000;
const CLOCK_TOLERANCE_MS = 60 * 1000;

/** Stores where the user should land after Google has sent them back. Called before the redirect starts. */
export function rememberGoogleSignInReturn(returnTo: unknown, now: number = Date.now()): void {
  const path = internalReturnPath(returnTo) ?? SIGN_IN_HOME_PATH;
  sessionStorage.setItem(GOOGLE_RETURN_KEY, JSON.stringify({ path, startedAt: now }));
}

/**
 * Reads and removes the stored return address. Returns null when no fresh Google sign-in is pending. The stored
 * value is validated again here, so a tampered entry can only lead to an internal address.
 */
export function takeGoogleSignInReturn(now: number = Date.now()): string | null {
  const raw = sessionStorage.getItem(GOOGLE_RETURN_KEY);
  sessionStorage.removeItem(GOOGLE_RETURN_KEY);
  if (!raw) return null;
  try {
    const record = JSON.parse(raw) as { path?: unknown; startedAt?: unknown };
    if (typeof record.startedAt !== "number") return null;
    const age = now - record.startedAt;
    if (age > MAX_AGE_MS || age < -CLOCK_TOLERANCE_MS) return null;
    return internalReturnPath(record.path) ?? SIGN_IN_HOME_PATH;
  } catch {
    return null;
  }
}

/** Removes any pending return, for example after a failed Google start or a password sign-in. */
export function clearGoogleSignInReturn(): void {
  sessionStorage.removeItem(GOOGLE_RETURN_KEY);
}
