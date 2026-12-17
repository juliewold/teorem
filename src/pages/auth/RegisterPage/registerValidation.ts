// Pure validation rules for the registration form and password changes. They mirror
// the input attributes in RegisterPage and UpdatePasswordPage and are kept here so
// they can be tested offline. This module has no imports on purpose.
//
// The password policy applies only where a password is chosen (sign-up, reset,
// change). Sign-in never checks it, so existing users are not blocked.
//
// Standard: 12–64 characters, no mandatory digits, upper-case letters or symbols.
// Spaces, passphrases and password managers are allowed. Leaked passwords are
// rejected by the server (Supabase leaked-password protection).

export const minUsernameLength = 3;
export const maxUsernameLength = 30;
export const minPasswordLength = 12;
// Supabase (bcrypt) rejects passwords longer than 72 bytes, so non-ASCII text
// can reach the byte limit before the character limit.
export const maxPasswordLength = 64;
export const maxPasswordBytes = 72;

const usernameCharacters = /^[A-Za-z0-9_-]+$/;

// Frequently leaked or trivially guessed passwords. Compared lowercased.
const commonPasswords = new Set([
  "password", "password1", "password12", "password123", "passord", "passord1", "passord12",
  "passord123", "passord1234", "qwertyuiop", "qwerty123", "qwerty1234", "1234567890", "12345678",
  "123456789", "11111111", "00000000", "abcdefgh", "abcdef1234", "iloveyou", "letmein123",
  "welcome123", "admin1234", "teorem2026", "teorem123", "teorem1234", "norge1234", "sommer2026",
]);

export function usernameRules(value: string) {
  const trimmed = value.trim();
  return {
    length: trimmed.length >= minUsernameLength && trimmed.length <= maxUsernameLength,
    characters: trimmed.length > 0 && usernameCharacters.test(trimmed),
  };
}

export function usernameIsValid(value: string): boolean {
  const rules = usernameRules(value);
  return rules.length && rules.characters;
}

/**
 * Password rules shown to the user. `accountNames` (username, e-mail local part,
 * name parts) must not appear in the password, so guessing from a known profile
 * fails. Names shorter than four characters are ignored to avoid false matches.
 */
export function passwordRules(value: string, accountNames: string[] = []) {
  const lowered = value.toLowerCase();
  const names = accountNames
    .map((name) => name.trim().toLowerCase())
    .filter((name) => name.length >= 4);
  const rules = {
    length:
      value.length >= minPasswordLength &&
      value.length <= maxPasswordLength &&
      new TextEncoder().encode(value).length <= maxPasswordBytes,
    notCommon: !commonPasswords.has(lowered),
    notAccountName: !names.some((name) => lowered.includes(name)),
  };
  return { ...rules, all: Object.values(rules).every(Boolean) };
}
