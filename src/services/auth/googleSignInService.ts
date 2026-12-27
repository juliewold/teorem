import { supabase } from "../../lib/supabase";
import { clearGoogleSignInReturn, rememberGoogleSignInReturn } from "./googleSignInReturn";
import {
  GOOGLE_REAUTH_KEY,
  googleSignInErrorMessage,
  googleSignInOptions,
  isGoogleReauthConfirmed,
  oauthAuthTimesFromAccessToken,
  parseGoogleReauth,
  reviewGoogleReauthReturn,
  type GoogleReauthRecord,
} from "./googleSignInRules";

/**
 * Starts Google sign-in. The return address is kept in this tab, because Google sends the user back to the site root.
 * Returns a Norwegian error message, or null when the redirect started.
 */
export async function signInWithGoogle(origin: string, returnTo?: string): Promise<string | null> {
  rememberGoogleSignInReturn(returnTo);
  const { error } = await supabase.auth.signInWithOAuth(googleSignInOptions(origin));
  if (error) {
    clearGoogleSignInReturn();
    return googleSignInErrorMessage;
  }
  return null;
}

/**
 * Starts a Google sign-in whose only purpose is to re-confirm account deletion. The record stays
 * pending until the return from Google has been checked for this same account.
 */
export async function startGoogleReauthentication(origin: string, userId: string): Promise<string | null> {
  sessionStorage.setItem(GOOGLE_REAUTH_KEY, JSON.stringify({ state: "pending", userId, startedAt: Date.now() }));
  const { error } = await supabase.auth.signInWithOAuth(googleSignInOptions(origin));
  if (error) {
    clearGoogleReauth();
    return googleSignInErrorMessage;
  }
  return null;
}

/**
 * Runs once after the return from Google. Confirms the re-authentication only when the session is
 * this account and it has a Google login after the start. Otherwise the pending record is removed.
 */
export async function reviewPendingGoogleReauth(userId: string): Promise<"confirmed" | "cancelled" | "none"> {
  const record = readGoogleReauth();
  if (!record || record.state !== "pending") return "none";
  const { data: { session } } = await supabase.auth.getSession();
  const review = reviewGoogleReauthReturn({
    record,
    userId,
    sessionUserId: session?.user.id ?? null,
    oauthAuthTimesMs: session ? oauthAuthTimesFromAccessToken(session.access_token) : [],
    now: Date.now(),
  });
  if (review.outcome === "confirmed") {
    sessionStorage.setItem(GOOGLE_REAUTH_KEY, JSON.stringify({ state: "confirmed", userId, reauthAt: review.reauthAt }));
    return "confirmed";
  }
  clearGoogleReauth();
  return "cancelled";
}

/** The stored record, read-only. */
export function readGoogleReauth(): GoogleReauthRecord | null {
  return parseGoogleReauth(sessionStorage.getItem(GOOGLE_REAUTH_KEY));
}

/** True when this account has completed a Google re-authentication that is still fresh. Read-only. */
export function hasConfirmedGoogleReauth(userId: string, now: number = Date.now()): boolean {
  return isGoogleReauthConfirmed(readGoogleReauth(), userId, now);
}

export function clearGoogleReauth(): void {
  sessionStorage.removeItem(GOOGLE_REAUTH_KEY);
}
