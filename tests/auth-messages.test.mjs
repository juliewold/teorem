// Offline checks for auth messages and redirect URLs; no Supabase or network access.
// Run: node tests/auth-messages.test.mjs
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile('src/services/auth/authMessages.ts', 'utf8');
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }}).outputText;
const moduleUrl = 'data:text/javascript;base64,' + Buffer.from(code).toString('base64');
const m = await import(moduleUrl);

// Sign-up failures must not reveal whether an e-mail address is registered.
const enumerating = /allerede en konto|finnes allerede|registrert|already registered|user already/i;
for (const raw of ['User already registered', 'A user with this email address has already been registered', 'email already exists']) {
  const text = m.signUpErrorMessage(raw);
  assert.equal(enumerating.test(text), false, `sign-up message reveals registration for: ${raw}`);
  assert.equal(text, m.signUpErrorMessage('unexpected server failure'), 'already-registered and generic failures must match');
}
assert.equal(m.signUpErrorMessage('Database error saving new user'), 'Kontoen kunne ikke opprettes. Brukernavnet kan allerede være i bruk. Prøv et annet brukernavn.');
assert.equal(m.signUpErrorMessage('duplicate key value violates unique constraint "profiles_username_key"'), 'Dette brukernavnet er allerede i bruk. Velg et annet.');
assert.equal(m.signUpErrorMessage('email rate limit exceeded'), 'For mange forsøk. Vent litt og prøv igjen.');

// Server password rejections are shown as such, not as a generic sign-up failure.
assert.equal(m.signUpErrorMessage('Password should be at least 12 characters.', 'weak_password'), m.WEAK_PASSWORD_MESSAGE);
assert.equal(m.passwordErrorMessage('weak_password'), m.WEAK_PASSWORD_MESSAGE);
assert.match(m.WEAK_PASSWORD_MESSAGE, /lekket/, 'server weak_password also covers leaked passwords');
assert.equal(m.passwordErrorMessage('same_password'), m.SAME_PASSWORD_MESSAGE);
assert.equal(m.passwordErrorMessage('invalid_credentials'), null);
assert.equal(m.passwordErrorMessage(undefined), null);
assert.equal(enumerating.test(m.WEAK_PASSWORD_MESSAGE), false);

// Confirmation-pending text is the same whatever the address state; it must not claim an account exists.
assert.equal(enumerating.test(m.confirmationSentMessage), false);
assert.equal(enumerating.test(m.resendSentMessage), false);

// Sign-in: unknown e-mail and wrong password are indistinguishable; unconfirmed gets its own text.
assert.equal(m.signInErrorMessage('Invalid login credentials'), 'Feil e-post eller passord.');
assert.equal(m.signInErrorMessage('Invalid login credentials', 'invalid_credentials'), 'Feil e-post eller passord.');
assert.match(m.signInErrorMessage('Email not confirmed', 'email_not_confirmed'), /bekrefte e-postadressen/);
assert.match(m.signInErrorMessage('Email not confirmed'), /bekrefte e-postadressen/);
assert.equal(m.signInErrorMessage('too many requests'), 'For mange forsøk. Vent litt og prøv igjen.');

// Redirect must be the site root, which is on the production allow list (https://teorem.no/).
assert.equal(m.confirmationRedirectUrl('https://teorem.no'), 'https://teorem.no/');
assert.equal(m.confirmationRedirectUrl('https://teorem.no/'), 'https://teorem.no/');
assert.equal(m.confirmationRedirectUrl('http://localhost:5173'), 'http://localhost:5173/');
assert.equal(m.RESEND_COOLDOWN_SECONDS, 60);

console.log('PASS: auth messages do not reveal registrations and redirect targets the allow-listed site root');
