import { supabase } from "../../lib/supabase";
import {
  GOOGLE_REAUTH_KEY,
  googleReauthIsFresh,
  googleSignInErrorMessage,
  googleSignInOptions,
} from "./googleSignInRules";

/** Starts Google sign-in. Returns a Norwegian error message, or null when the redirect started. */
export async function signInWithGoogle(origin: string): Promise<string | null> {
  const { error } = await supabase.auth.signInWithOAuth(googleSignInOptions(origin));
  return error ? googleSignInErrorMessage : null;
}

/**
 * Starts a Google sign-in whose only purpose is to re-confirm account deletion.
 * The start time is kept so the settings page can reopen the dialog after the redirect.
 */
export async function startGoogleReauthentication(origin: string): Promise<string | null> {
  sessionStorage.setItem(GOOGLE_REAUTH_KEY, String(Date.now()));
  const { error } = await supabase.auth.signInWithOAuth(googleSignInOptions(origin));
  if (error) {
    sessionStorage.removeItem(GOOGLE_REAUTH_KEY);
    return googleSignInErrorMessage;
  }
  return null;
}

/** True when a Google re-authentication started recently. Read-only; the flag is cleared by the caller. */
export function hasFreshGoogleReauth(now: number = Date.now()): boolean {
  return googleReauthIsFresh(sessionStorage.getItem(GOOGLE_REAUTH_KEY), now);
}

export function clearGoogleReauth(): void {
  sessionStorage.removeItem(GOOGLE_REAUTH_KEY);
}
