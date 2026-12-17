// Offline checks for Google sign-in rules and the Google re-authentication for account deletion.
// No Google, Supabase or network access. Run: node tests/google-sign-in-rules.test.mjs
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile('src/services/auth/googleSignInRules.ts', 'utf8');
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }}).outputText;
const moduleUrl = 'data:text/javascript;base64,' + Buffer.from(code).toString('base64');
const m = await import(moduleUrl);

// Redirect goes to the allow-listed site root and forces an account chooser.
assert.deepEqual(m.googleSignInOptions('https://teorem.no').options.redirectTo, 'https://teorem.no/');
assert.equal(m.googleSignInOptions('https://teorem.no/').options.redirectTo, 'https://teorem.no/');
assert.equal(m.googleSignInOptions('https://teorem.no').provider, 'google');
assert.equal(m.googleSignInOptions('https://teorem.no').options.queryParams.prompt, 'select_account');

// Password path only when an e-mail identity exists; unknown data fails closed to the password path.
assert.equal(m.hasPasswordLogin([{ provider: 'google' }]), false, 'Google-only account has no password');
assert.equal(m.hasPasswordLogin([{ provider: 'google' }, { provider: 'email' }]), true, 'linked password account');
assert.equal(m.hasPasswordLogin(undefined), true, 'unknown identities use the password path');

// Stored records: only the two known shapes are accepted.
assert.equal(m.parseGoogleReauth(null), null);
assert.equal(m.parseGoogleReauth('not json'), null);
assert.equal(m.parseGoogleReauth(JSON.stringify({ state: 'pending', userId: '', startedAt: 1 })), null, 'empty user rejected');
assert.equal(m.parseGoogleReauth(JSON.stringify({ state: 'other', userId: 'u1' })), null);
assert.deepEqual(m.parseGoogleReauth(JSON.stringify({ state: 'pending', userId: 'u1', startedAt: 5 })), { state: 'pending', userId: 'u1', startedAt: 5 });

// The access token claim is read only for OAuth logins, in milliseconds.
const b64 = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
const token = (amr) => `${b64({ alg: 'RS256' })}.${b64({ sub: 'u1', amr })}.signature`;
assert.deepEqual(m.oauthAuthTimesFromAccessToken(token([{ method: 'password', timestamp: 1 }])), []);
assert.deepEqual(m.oauthAuthTimesFromAccessToken(token([{ method: 'password', timestamp: 1 }, { method: 'oauth', timestamp: 1_800_000_000 }])), [1_800_000_000_000]);
assert.deepEqual(m.oauthAuthTimesFromAccessToken('garbage'), []);

const now = 1_800_000_000_000;
const pending = { state: 'pending', userId: 'u1', startedAt: now - 60_000 };
const review = (overrides) => m.reviewGoogleReauthReturn({ record: pending, userId: 'u1', sessionUserId: 'u1', oauthAuthTimesMs: [now - 30_000], now, ...overrides });

// Confirmed only for the same account with a Google login after the start.
assert.deepEqual(review(), { outcome: 'confirmed', reauthAt: now - 30_000 }, 'valid re-authentication of the same account');
assert.equal(review({ oauthAuthTimesMs: [] }).outcome, 'cancelled', 'password session: no Google login');
assert.equal(review({ oauthAuthTimesMs: [pending.startedAt - 120_000] }).outcome, 'cancelled', 'ordinary Google sign-in before the click');
assert.equal(review({ oauthAuthTimesMs: [now - 30_000], record: { ...pending, userId: 'u2' } }).outcome, 'cancelled', 'record for another account');
assert.equal(review({ sessionUserId: 'u2' }).outcome, 'cancelled', 'session is another account than the one shown');
assert.equal(review({ sessionUserId: null }).outcome, 'cancelled', 'no session');
assert.equal(review({ now: pending.startedAt + m.GOOGLE_REAUTH_PENDING_MAX_MS + 1, oauthAuthTimesMs: [pending.startedAt + m.GOOGLE_REAUTH_PENDING_MAX_MS] }).outcome, 'cancelled', 'pending start is older than the window');
// A slow Google sign-in (account choice, password, second factor) must still confirm.
assert.deepEqual(review({ now: pending.startedAt + 6 * 60 * 1000, oauthAuthTimesMs: [pending.startedAt + 6 * 60 * 1000 - 20_000] }), { outcome: 'confirmed', reauthAt: pending.startedAt + 6 * 60 * 1000 - 20_000 }, 'slow Google sign-in after 6 minutes confirms');
assert.equal(m.GOOGLE_REAUTH_PENDING_MAX_MS > m.GOOGLE_REAUTH_MAX_AGE_MS, true, 'pending window is longer than the confirmed window');
assert.equal(review({ oauthAuthTimesMs: [now + 60_000] }).outcome, 'cancelled', 'token time far in the future');
assert.equal(review({ oauthAuthTimesMs: [pending.startedAt - 2_000] }).outcome, 'confirmed', 'small clock difference is accepted');

// The confirmation counts only for the same account and inside the window.
const confirmed = { state: 'confirmed', userId: 'u1', reauthAt: now - 30_000 };
assert.equal(m.isGoogleReauthConfirmed(confirmed, 'u1', now), true);
assert.equal(m.isGoogleReauthConfirmed(confirmed, 'u2', now), false, 'another account');
assert.equal(m.isGoogleReauthConfirmed(pending, 'u1', now), false, 'pending is not confirmed');
assert.equal(m.isGoogleReauthConfirmed(null, 'u1', now), false);
assert.equal(m.isGoogleReauthConfirmed({ ...confirmed, reauthAt: now - m.GOOGLE_REAUTH_MAX_AGE_MS - 1 }, 'u1', now), false, 'expired');
assert.ok(m.GOOGLE_REAUTH_MAX_AGE_MS < 300 * 1000, 'must stay inside the 300 second server window');

console.log('PASS: Google sign-in redirects to the allow-listed root; the deletion dialog opens only after a same-account Google re-authentication');
