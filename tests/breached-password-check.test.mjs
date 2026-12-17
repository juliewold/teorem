// Offline checks for the breached-password helper; the network is replaced by a stub.
// Run: node tests/breached-password-check.test.mjs
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile('src/services/auth/breachedPasswordCheck.ts', 'utf8');
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }}).outputText;
const moduleUrl = 'data:text/javascript;base64,' + Buffer.from(code).toString('base64');
const { sha1Hex, isSuffixInRange, passwordIsBreached } = await import(moduleUrl);

// Published SHA-1 vector for "password".
assert.equal(await sha1Hex('password'), '5BAA61E4C9B93F3F0682250B6CF8331B7EE68FD8');

// Padded range responses contain zero-count lines that must not count as a match.
const body = '0018A45C4D1DEF81644B54AB7F969B88D65:3\r\n1E4C9B93F3F0682250B6CF8331B7EE68FD8:0\r\nABCDEF0000000000000000000000000000:2';
assert.equal(isSuffixInRange(body, '1E4C9B93F3F0682250B6CF8331B7EE68FD8'), false, 'zero count is not a match');
assert.equal(isSuffixInRange(body, '0018A45C4D1DEF81644B54AB7F969B88D65'), true, 'listed suffix with count is a match');
assert.equal(isSuffixInRange(body, '0018a45c4d1def81644b54ab7f969b88d65'), true, 'case-insensitive');

// Only the 5-character prefix leaves the browser.
const seen = [];
const fetcher = async (url, init) => {
  seen.push({ url, padding: init.headers['Add-Padding'] });
  return { ok: true, text: async () => '0018A45C4D1DEF81644B54AB7F969B88D65:3' };
};
const hash = await sha1Hex('password');
assert.equal(await passwordIsBreached('password', fetcher), false, 'suffix not in this stub body');
assert.equal(seen[0].url, 'https://api.pwnedpasswords.com/range/' + hash.slice(0, 5));
assert.equal(seen[0].url.includes(hash.slice(5)), false, 'rest of hash must not be sent');
assert.equal(seen[0].padding, 'true');

const leakedFetcher = async () => ({ ok: true, text: async () => hash.slice(5) + ':12' });
assert.equal(await passwordIsBreached('password', leakedFetcher), true, 'leaked password is reported');

// Fail open: outage or error response means unknown, not blocked.
assert.equal(await passwordIsBreached('password', async () => { throw new Error('offline'); }), null);
assert.equal(await passwordIsBreached('password', async () => ({ ok: false, text: async () => '' })), null);

console.log('PASS: breached-password check sends only the hash prefix and fails open');
