// Checks a password against the Have I Been Pwned range API. Only the first five
// hex characters of the password's SHA-1 hash are sent (k-anonymity). The password
// and the rest of the hash never leave the browser.
//
// Fails open: if the service cannot be reached the result is null ("unknown"), so
// an outage never blocks sign-up or a password change.

const RANGE_URL = "https://api.pwnedpasswords.com/range/";

export async function sha1Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("").toUpperCase();
}

/** True when the hash suffix appears in a range response with a count above zero. Padded responses include zero-count lines. */
export function isSuffixInRange(body: string, suffix: string): boolean {
  return body.split(/\r?\n/).some((line) => {
    const [lineSuffix, count] = line.split(":");
    return lineSuffix?.trim().toUpperCase() === suffix.toUpperCase() && Number(count) > 0;
  });
}

/** Returns true if the password is known to be leaked, false if not, or null if the check could not be made. */
export async function passwordIsBreached(
  password: string,
  fetcher: typeof fetch = fetch,
): Promise<boolean | null> {
  const hash = await sha1Hex(password);
  try {
    const response = await fetcher(RANGE_URL + hash.slice(0, 5), { headers: { "Add-Padding": "true" } });
    if (!response.ok) return null;
    return isSuffixInRange(await response.text(), hash.slice(5));
  } catch {
    return null;
  }
}
