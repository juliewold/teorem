// Offline checks for the message shown after a refused Google sign-in. No network access.
// Run: node tests/oauth-error-redirect.test.mjs
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile('src/services/auth/googleSignInRules.ts', 'utf8');
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }}).outputText;
const m = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));

// A refused callback from GoTrue: error fields in the fragment.
const refused = '#error=server_error&error_code=unexpected_failure&error_description=Error+creating+identity';
assert.equal(m.oauthErrorMessageFromHash(refused), m.googleLinkBlockedMessage);
assert.equal(m.oauthErrorMessageFromHash('#error_code=access_denied'), m.googleLinkBlockedMessage);

// A successful callback and ordinary hash routes are not errors.
assert.equal(m.oauthErrorMessageFromHash('#access_token=abc&token_type=bearer&expires_in=3600'), null);
assert.equal(m.oauthErrorMessageFromHash('#/logg-inn'), null);
assert.equal(m.oauthErrorMessageFromHash(''), null);

// The message is Norwegian and does not expose the provider's English error text.
assert.match(m.googleLinkBlockedMessage, /Google-innlogging kan ikke brukes for denne kontoen/);
assert.doesNotMatch(m.googleLinkBlockedMessage, /error|identity|creating/i);
assert.equal(m.OAUTH_FLASH_KEY, 'teorem.auth.flash');

console.log('oauth-error-redirect: all checks passed');
