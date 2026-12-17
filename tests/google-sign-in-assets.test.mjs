// Offline checks for the Google sign-in button assets: the font is the unmodified official file
// with its licence, and the logo is the official G. No network access.
// Run: node tests/google-sign-in-assets.test.mjs
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const font = await readFile('public/fonts/google-sans/GoogleSans-VariableFont_GRAD_opsz_wght.ttf');
assert.equal(font.length, 4974940, 'font size matches the official file');
assert.equal(createHash('sha256').update(font).digest('hex'), 'd0a87d835a944b8b40d0e82a5651bb59ab97b936a2aeed5946eb57e7b2a3a90a', 'font is unmodified');
const licence = await readFile('public/fonts/google-sans/OFL.txt', 'utf8');
assert.match(licence, /SIL OPEN FONT LICENSE Version 1\.1/, 'OFL licence is shipped with the font');
const source = await readFile('public/fonts/google-sans/SOURCE.md', 'utf8');
assert.match(source, /d0a87d835a944b8b40d0e82a5651bb59ab97b936a2aeed5946eb57e7b2a3a90a/, 'source file records the hash');

const logo = await readFile('public/google/google-g-logo.svg', 'utf8');
assert.match(logo, /viewBox="10 10 20 20"/, 'logo is cropped to the G');
assert.doesNotMatch(logo, /fill="white"/, 'button background removed');
assert.doesNotMatch(logo, /stroke="#747775"/, 'button border removed');
assert.match(logo, /mask0_1298_12507/, 'official G mask is kept');

const button = await readFile('src/components/auth/GoogleSignInButton/GoogleSignInButton.tsx', 'utf8');
assert.match(button, /src="\/google\/google-g-logo\.svg"/, 'button uses the official logo file');
assert.match(button, /Fortsett med Google/, 'label kept');
const css = await readFile('src/components/auth/GoogleSignInButton/GoogleSignInButton.css', 'utf8');
assert.match(css, /font-family: "Google Sans"/, 'button uses Google Sans');
assert.match(css, /url\("\/fonts\/google-sans\/GoogleSans-VariableFont_GRAD_opsz_wght\.ttf"\)/, 'font is served locally');
assert.doesNotMatch(css, /fonts\.googleapis|fonts\.gstatic/, 'no Google Fonts request');

console.log('PASS: Google Sans is the unmodified official font with its licence, and the button uses the official G');
