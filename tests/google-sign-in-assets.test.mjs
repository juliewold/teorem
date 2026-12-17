// Offline checks for the Google sign-in button assets: the WOFF2 font files match their recorded
// hashes and cover the stylesheet, the licence is shipped, and the logo is the official G.
// No network access. Run: node tests/google-sign-in-assets.test.mjs
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';

const fontDir = 'public/fonts/google-sans';
const source = await readFile(`${fontDir}/SOURCE.md`, 'utf8');
const recorded = new Map([...source.matchAll(/\| `([\w-]+\.woff2)` \| (\d+) \| `([0-9a-f]{64})` \|/g)]
  .map(m => [m[1], { bytes: Number(m[2]), sha: m[3] }]));
assert.equal(recorded.size, 27, 'SOURCE.md lists all 27 WOFF2 subsets');

const files = (await readdir(`${fontDir}/woff2`)).filter(f => f.endsWith('.woff2'));
assert.deepEqual(files.sort(), [...recorded.keys()].sort(), 'files on disk match the recorded list');
for (const name of files) {
  const data = await readFile(`${fontDir}/woff2/${name}`);
  const entry = recorded.get(name);
  assert.equal(data.length, entry.bytes, `${name} size`);
  assert.equal(createHash('sha256').update(data).digest('hex'), entry.sha, `${name} is unmodified`);
}

const licence = await readFile(`${fontDir}/OFL.txt`, 'utf8');
assert.match(licence, /SIL OPEN FONT LICENSE Version 1\.1/, 'OFL licence is shipped with the font');
assert.match(source, /Google Fonts CSS API/, 'source of the WOFF2 files is recorded');

const css = await readFile('src/components/auth/GoogleSignInButton/GoogleSignInButton.css', 'utf8');
const faces = [...css.matchAll(/url\("\/fonts\/google-sans\/woff2\/([\w-]+\.woff2)"\)/g)].map(m => m[1]);
assert.deepEqual([...faces].sort(), [...recorded.keys()].sort(), 'stylesheet declares every subset');
assert.match(css, /font-family: "Google Sans"/, 'button uses Google Sans');
assert.doesNotMatch(css, /fonts\.googleapis|fonts\.gstatic/, 'no Google Fonts request from the stylesheet');
assert.equal(files.some(f => f.endsWith('.ttf')), false, 'no unused TTF');

const logo = await readFile('public/google/google-g-logo.svg', 'utf8');
assert.match(logo, /viewBox="10 10 20 20"/, 'logo is cropped to the G');
assert.doesNotMatch(logo, /fill="white"/, 'button background removed');
assert.doesNotMatch(logo, /stroke="#747775"/, 'button border removed');
assert.match(logo, /mask0_1298_12507/, 'official G mask is kept');

const button = await readFile('src/components/auth/GoogleSignInButton/GoogleSignInButton.tsx', 'utf8');
assert.match(button, /src="\/google\/google-g-logo\.svg"/, 'button uses the official logo file');
assert.match(button, /Fortsett med Google/, 'label kept');

console.log('PASS: Google Sans WOFF2 subsets match their recorded hashes and licence, and the button uses the official G');
