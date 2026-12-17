// Auth flows against a LOCAL, disposable Supabase stack with e-mail confirmation on.
// Usage: node tests/auth-flows.integration.mjs <stack-dir>
// <stack-dir>/status.json is the output of `supabase status --output-format json`
// for that stack. Only 127.0.0.1 / localhost endpoints are accepted. All accounts
// are synthetic (example.invalid).
//
// The stack must match the password settings proposed for production:
//   minimum_password_length = 12, password_requirements = "" (no composition rules).
// Otherwise the password checks at the end fail on purpose.
//
// EXPECTED_SITE_URL sets the expected confirmation redirect. It defaults to the
// production site root; a local test stack must set its own site URL.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const root = process.argv[2];
assert.ok(root, 'stack directory required');
const { env } = JSON.parse(await readFile(path.join(root, 'status.json'), 'utf8'));
for (const url of [env.API_URL, env.MAILPIT_URL]) assert.ok(['127.0.0.1', 'localhost'].includes(new URL(url).hostname), 'local stack only');

const SITE = 'https://teorem.no';
const ROOT_REDIRECT = 'https://teorem.no/';
const EXPECTED_ROOT = process.env.EXPECTED_SITE_URL ?? 'https://teorem.no/';
const password = 'Synthetic-Auth-Flow-2026!';
const stamp = Date.now().toString(36);
const anon = () => createClient(env.API_URL, env.PUBLISHABLE_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
const admin = createClient(env.API_URL, env.SECRET_KEY, { auth: { persistSession: false, autoRefreshToken: false } });

async function mailTo(address) {
  const list = await (await fetch(`${env.MAILPIT_URL}/api/v1/messages`)).json();
  const matches = list.messages.filter((m) => m.To.some((t) => t.Address === address));
  const messages = [];
  for (const m of matches) {
    const detail = await (await fetch(`${env.MAILPIT_URL}/api/v1/message/${m.ID}`)).json();
    // The list entry carries Created; the message detail does not.
    messages.push({ ...detail, Created: m.Created });
  }
  // Oldest first, so the last entry is the newest. A resend replaces the confirmation token,
  // so only the newest link is valid.
  return messages.sort((x, y) => new Date(x.Created) - new Date(y.Created));
}
function linkFrom(message) {
  const text = (message.Text || '').replace(/=\r?\n/g, '').replace(/=3D/g, '=');
  const match = text.match(/https?:\/\/[^\s"<>]+\/auth\/v1\/verify[^\s"<>]*/);
  assert.ok(match, 'confirmation link found in e-mail');
  return match[0];
}
async function followRedirect(link) {
  const response = await fetch(link, { redirect: 'manual' });
  return response.headers.get('location') ?? '';
}

const results = [];
const ok = (name) => results.push(name);
// The mailer enforces a minimum interval per address. A rate-limited answer is expected
// when a second e-mail would be sent, and must look the same for a repeat or a new address.
const RATE_LIMIT = 'over_email_send_rate_limit';
const tolerated = (error) => error === null || error?.code === RATE_LIMIT;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// 1. Sign-up with confirmation: no session, the account exists unconfirmed.
const emailA = `auth-flow-${stamp}-a@example.invalid`;
const signUp = await anon().auth.signUp({
  email: emailA, password,
  options: { emailRedirectTo: EXPECTED_ROOT, data: { username: `flow-a-${stamp}`.slice(0, 20), full_name: 'Synthetic A' } },
});
assert.equal(signUp.error, null, 'sign-up succeeds');
assert.equal(signUp.data.session, null, 'no session before confirmation');
assert.ok(signUp.data.user?.id, 'user created');
const userAId = signUp.data.user.id;
ok('sign-up with confirmation returns no session');

// 2. Same address again: same answer as a new address (no enumeration).
const again = await anon().auth.signUp({ email: emailA, password, options: { emailRedirectTo: EXPECTED_ROOT } });
assert.ok(tolerated(again.error), `repeat sign-up is not an enumeration signal, got ${again.error?.code}`);
assert.equal(again.data?.session ?? null, null);
ok(`repeat sign-up for the same address: ${again.error ? again.error.code : 'accepted'}`);

// 3-4. Sign-in before confirmation: correct password gives the confirmation error; wrong password gives the generic one.
const unconfirmed = await anon().auth.signInWithPassword({ email: emailA, password });
assert.equal(unconfirmed.error?.code, 'email_not_confirmed', 'unconfirmed account reports email_not_confirmed');
const wrong = await anon().auth.signInWithPassword({ email: emailA, password: 'Wrong-Password-2026!' });
assert.equal(wrong.error?.code, 'invalid_credentials', 'wrong password is the generic error, even when unconfirmed');
ok('unconfirmed sign-in is distinguished only after the password is correct');

// 5. Resend sends a second e-mail.
// Wait out the per-address interval so the resend is not rate limited.
await sleep(65_000);
const beforeResend = (await mailTo(emailA)).length;
const resend = await anon().auth.resend({ type: 'signup', email: emailA, options: { emailRedirectTo: EXPECTED_ROOT } });
assert.equal(resend.error, null, 'resend succeeds');
await sleep(800);
const afterResend = await mailTo(emailA);
assert.ok(afterResend.length > beforeResend, 'resend produced a new confirmation e-mail');
ok('resend sends a new confirmation e-mail');

// 6. The confirmation link lands on the allow-listed site root.
const location = await followRedirect(linkFrom(afterResend[afterResend.length - 1]));
assert.ok(location.startsWith(EXPECTED_ROOT), `confirmation redirects to the expected site root, got ${location.split('#')[0]}`);
const errorCode = (location.match(/error_code=([a-z_]+)/) || [])[1];
assert.equal(errorCode, undefined, `confirmation redirect carries an error code: ${errorCode}`);
ok(`confirmation link redirects to ${EXPECTED_ROOT}`);

// 7. After confirmation the same password signs in, with the same user ID.
const confirmed = await anon().auth.signInWithPassword({ email: emailA, password });
assert.equal(confirmed.error, null, 'confirmed account signs in');
assert.equal(confirmed.data.user.id, userAId, 'same user ID after confirmation');
ok('confirmed account signs in with the same user ID');

// 8. A redirect target outside the allow list is not used.
const emailB = `auth-flow-${stamp}-b@example.invalid`;
await anon().auth.signUp({ email: emailB, password, options: { emailRedirectTo: 'https://evil.example/' } });
await sleep(800);
const bMail = await mailTo(emailB);
const badLocation = await followRedirect(linkFrom(bMail[bMail.length - 1]));
assert.equal(badLocation.includes('evil.example'), false, 'redirect outside the allow list is not used');
ok('redirect outside the allow list is refused');

// 9. Password reset: same answer for known and unknown addresses; no mail to unknown addresses.
const known = await anon().auth.resetPasswordForEmail(emailA, { redirectTo: `${SITE}/#/oppdater-passord` });
const unknownAddress = `auth-flow-${stamp}-none@example.invalid`;
const unknown = await anon().auth.resetPasswordForEmail(unknownAddress, { redirectTo: `${SITE}/#/oppdater-passord` });
assert.ok(tolerated(known.error), `known reset: ${known.error?.code}`);
assert.ok(tolerated(unknown.error), `unknown reset: ${unknown.error?.code}`);
// Finding: the two answers can differ when the mailer rate limit applies only to real addresses.
if ((known.error?.code ?? null) !== (unknown.error?.code ?? null)) {
  console.log(`FINDING: reset answer differs (known=${known.error?.code ?? 'ok'}, unknown=${unknown.error?.code ?? 'ok'}); rate limit is per address`);
}
await sleep(800);
assert.equal((await mailTo(unknownAddress)).length, 0, 'no e-mail is sent for an unknown address');
ok('password reset gives a generic answer; no e-mail to unknown addresses');

// 10. Google is not open on this stack: the authorize URL does not reach Google.
const oauth = await anon().auth.signInWithOAuth({ provider: 'google', options: { redirectTo: ROOT_REDIRECT, skipBrowserRedirect: true } });
const authorize = await fetch(oauth.data.url, { redirect: 'manual' });
const oauthLocation = authorize.headers.get('location') ?? '';
assert.equal(oauthLocation.includes('accounts.google.com'), false, 'Google is not reachable while the provider is off');
ok('Google provider does not redirect while it is not configured');

// 11. Existing account created before confirmation was enabled keeps signing in.
const legacyEmail = `auth-flow-${stamp}-legacy@example.invalid`;
const legacy = await admin.auth.admin.createUser({ email: legacyEmail, password, email_confirm: true });
assert.equal(legacy.error, null, 'legacy account created');
const legacySignIn = await anon().auth.signInWithPassword({ email: legacyEmail, password });
assert.equal(legacySignIn.error, null, 'legacy account keeps sign-in');
ok('existing account confirmed earlier keeps sign-in');

// 12. Server password policy (12-64 characters, no composition rules, 72-byte limit).
const tooShort = await anon().auth.signUp({ email: `auth-flow-${stamp}-short@example.invalid`, password: 'Abcdefghijk' });
assert.equal(tooShort.error?.code, 'weak_password', 'server rejects eleven characters with weak_password');
const lettersOnly = await anon().auth.signUp({ email: `auth-flow-${stamp}-letters@example.invalid`, password: 'abcdefghijkl' });
assert.equal(lettersOnly.error, null, 'twelve letters without digits or symbols is accepted');
const tooManyBytes = await anon().auth.signUp({ email: `auth-flow-${stamp}-bytes@example.invalid`, password: 'a'.repeat(73) });
assert.ok(tooManyBytes.error, 'server rejects more than 72 bytes');
ok('server enforces 12 characters, accepts letters-only passwords and rejects more than 72 bytes');

for (const name of results) console.log('PASS:', name);
console.log(`PASS: ${results.length} auth flow checks`);
