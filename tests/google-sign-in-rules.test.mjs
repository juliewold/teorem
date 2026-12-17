// Offline checks for Google sign-in rules. No Google, Supabase or network access.
// Run: node tests/google-sign-in-rules.test.mjs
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
assert.equal(m.hasPasswordLogin([{ provider: 'email' }]), true);
assert.equal(m.hasPasswordLogin(undefined), true, 'unknown identities use the password path');
assert.equal(m.hasPasswordLogin([]), false, 'no identities: no password login');

// A Google re-authentication is only usable for a few minutes after it started.
const now = 1_800_000_000_000;
assert.equal(m.googleReauthIsFresh(null, now), false);
assert.equal(m.googleReauthIsFresh(String(now - 60_000), now), true, 'one minute old');
assert.equal(m.googleReauthIsFresh(String(now - m.GOOGLE_REAUTH_MAX_AGE_MS - 1), now), false, 'older than the window');
assert.equal(m.googleReauthIsFresh(String(now + 60_000), now), false, 'future timestamp rejected');
assert.equal(m.googleReauthIsFresh('not-a-number', now), false);
assert.ok(m.GOOGLE_REAUTH_MAX_AGE_MS < 300 * 1000, 'must stay inside the 300 second server window');

console.log('PASS: Google sign-in redirects to the allow-listed root and reauth is short-lived');
