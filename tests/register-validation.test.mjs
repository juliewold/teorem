// Offline checks for registration validation rules; no Supabase or network access.
// Run: node tests/register-validation.test.mjs
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile('src/components/auth/RegisterForm/registerValidation.ts', 'utf8');
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }}).outputText;
const moduleUrl = 'data:text/javascript;base64,' + Buffer.from(code).toString('base64');
const { usernameRules, usernameIsValid, passwordRules, minUsernameLength, maxUsernameLength, minPasswordLength, maxPasswordLength, maxPasswordBytes } = await import(moduleUrl);

assert.equal(minUsernameLength, 3);
assert.equal(maxUsernameLength, 30);
assert.equal(minPasswordLength, 12);
assert.equal(maxPasswordLength, 64);
assert.equal(maxPasswordBytes, 72);

assert.equal(usernameIsValid('ab'), false, 'too short');
assert.equal(usernameIsValid('abc'), true, 'minimum length');
assert.equal(usernameIsValid('a'.repeat(30)), true, 'maximum length');
assert.equal(usernameIsValid('a'.repeat(31)), false, 'too long');
assert.equal(usernameIsValid('Ola_Nordmann-1'), true, 'allowed characters');
assert.equal(usernameIsValid('ola nordmann'), false, 'space not allowed');
assert.equal(usernameIsValid('ola@x'), false, 'symbol not allowed');
assert.equal(usernameIsValid('   '), false, 'blank not allowed');
assert.deepEqual(usernameRules('ab ').length, false, 'trimmed length counted');

// Password policy: length, letter and digit, common passwords, account names.
assert.equal(passwordRules('Abcdefghijk').length, false, 'eleven characters is too short');
assert.equal(passwordRules('abcdefghijkl').length, true, 'twelve letters only is enough');
assert.equal(passwordRules('abcdefghijkl').all, true, 'no digit, upper-case or symbol is required');
assert.equal(passwordRules('1'.repeat(12)).all, true, 'digits only is allowed by the standard');
assert.equal(passwordRules('a'.repeat(64)).length, true, 'sixty-four characters is allowed');
assert.equal(passwordRules('a'.repeat(65)).length, false, 'sixty-five characters is too long');
assert.equal(passwordRules('correct horse battery staple').all, true, 'passphrase with spaces is allowed');
assert.equal(passwordRules('Sjøfugl Hav Vind Sol').all, true, 'spaces and non-ASCII letters are allowed');
assert.equal(passwordRules('æ'.repeat(36)).length, true, '36 two-byte characters is 72 bytes');
assert.equal(passwordRules('æ'.repeat(37)).length, false, '37 two-byte characters exceeds 72 bytes');
assert.equal(passwordRules('Passord1234').notCommon, false, 'common password, case-insensitive');
assert.equal(passwordRules('Ola_nordmann-7', ['ola_nordmann']).notAccountName, false, 'username inside password');
assert.equal(passwordRules('Ole-Nordmann-7', ['ola_nordmann']).notAccountName, true, 'different name is fine');
assert.equal(passwordRules('kari-Kari-77', ['kari']).notAccountName, false, 'account name inside password');
assert.equal(passwordRules('Tre-Ord-Sammen-9', ['ab']).notAccountName, true, 'short names ignored');
assert.equal(passwordRules('Sjekk-meg-99', ['dagfinn']).all, true, 'strong password passes all rules');
assert.equal(passwordRules('').all, false);
console.log('PASS: username and password rules match the form');
