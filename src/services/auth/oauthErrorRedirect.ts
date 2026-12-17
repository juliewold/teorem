import { OAUTH_FLASH_KEY, oauthErrorMessageFromHash } from "./googleSignInRules";

/**
 * Call once before the app renders. If the page was reached through a failed OAuth
 * callback, keep the message for the login page and move the URL there. Returns true when
 * the redirect was handled.
 */
export function handleOAuthErrorRedirect(win: Window = window): boolean {
  const message = oauthErrorMessageFromHash(win.location.hash);
  if (!message) return false;
  win.sessionStorage.setItem(OAUTH_FLASH_KEY, message);
  win.history.replaceState(null, "", `${win.location.pathname}#/logg-inn`);
  return true;
}

/** Message left by handleOAuthErrorRedirect, without removing it. */
export function peekOAuthErrorFlash(): string | null {
  return window.sessionStorage.getItem(OAUTH_FLASH_KEY);
}

export function clearOAuthErrorFlash(): void {
  window.sessionStorage.removeItem(OAUTH_FLASH_KEY);
}
