// The effective light colours and the layout of the stylesheets in theme-light-baseline.json.
// Tokens are resolved first, so moving a colour to a token with the same value does not count as a change.
// After a change that has been checked visually: node tests/theme-light-regression.mjs --update <file> [<file> …]
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const baselineUrl = new URL('./theme-light-baseline.json', import.meta.url);
const baseline = JSON.parse(readFileSync(baselineUrl));
const withoutComments = css => css.replace(/\/\*[\s\S]*?\*\//g, '');
const tokens = withoutComments(readFileSync('src/styles/tokens.css', 'utf8'));
const [, light] = tokens.match(/:root \{([^}]*)\}/);
const [, dark] = tokens.match(/:root\[data-theme="dark"\] \{([^}]*)\}/);
const values = block => Object.fromEntries([...block.matchAll(/(--[\w-]+): ([^;]+);/g)].map(([, name, value]) => [name, value]));
const lightValues = values(light), darkValues = values(dark);
// Filled buttons (--app-action and the like) are the same in both themes on purpose.
for (const name of Object.keys(lightValues)) if (/^#|^rgb/.test(lightValues[name]) && !/action/.test(name)) assert.ok(name in darkValues, `${name} has no dark value`);

function effectiveLight(file) {
  let css = withoutComments(readFileSync(file, 'utf8'));
  for (let depth = 0; depth < 4; depth += 1) {
    css = css.replace(/var\((--(?:app|theme)-[\w-]+)(?:\s*,\s*((?:[^()]|\([^()]*\))*))?\)/g, (_use, name, fallback) => {
      assert.ok(name in lightValues || name in darkValues, `${file}: undefined ${name}`);
      assert.ok(name in lightValues || fallback, `${file}: ${name} has no light value here`);
      return lightValues[name] ?? fallback;
    });
  }
  return css.toLowerCase().replace(/#([\da-f])([\da-f])([\da-f])(?![\da-f])/g, '#$1$1$2$2$3$3').replace(/\bwhite\b/g, '#ffffff').replace(/\s+/g, ' ').trim();
}
const fingerprint = file => createHash('sha256').update(effectiveLight(file)).digest('hex');

if (process.argv[2] === '--update') {
  const files = process.argv.slice(3);
  for (const file of files) { assert.ok(file in baseline, `${file} is not in the baseline`); baseline[file] = fingerprint(file); }
  writeFileSync(baselineUrl, `${JSON.stringify(baseline, null, 2)}\n`);
  console.log(`Updated ${files.length} stylesheets`);
} else {
  for (const [file, expected] of Object.entries(baseline)) assert.equal(fingerprint(file), expected, `${file}: light/layout changed`);
  console.log(`${Object.keys(baseline).length} stylesheets: light colours and geometry preserved; tokens defined`);
}
