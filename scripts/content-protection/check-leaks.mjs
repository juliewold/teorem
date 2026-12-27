// Searches the public build for text from protected modules, and refuses source maps. Exit code 1 on any finding.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");
const manifest = JSON.parse(readFileSync(join(root, "protected-build", "manifest.json"), "utf8"));
const TEXT = new Set([".js", ".mjs", ".css", ".html", ".json", ".txt", ".xml", ".webmanifest"]);

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else yield path;
  }
}

const publicFiles = [...walk(dist)];
const problems = [];
for (const file of publicFiles) {
  if (file.endsWith(".map")) problems.push(`source map in public output: ${file}`);
  // The protected modules are named protected-<subject>-<feature>-<item>. The app's own loader, protectedModules.js, is public code.
  if (/(^|\/)protected-/.test(file)) problems.push(`protected file name in public output: ${file}`);
}

// String literals from the protected modules, in the forms the build may use: raw, decoded, JSON-escaped and with
// non-ASCII characters as \\u escapes. The scanner pairs quotes as a JavaScript lexer does, so code between two
// strings is never mistaken for text. Only sentences are kept: several words, and no code characters.
function stringLiterals(source) {
  const found = [];
  let i = 0;
  while (i < source.length) {
    const quote = source[i];
    if (quote !== '"' && quote !== "'" && quote !== "`") { i += 1; continue; }
    let j = i + 1;
    let raw = "";
    while (j < source.length && source[j] !== quote) {
      if (source[j] === "\\") { raw += source.slice(j, j + 2); j += 2; continue; }
      raw += source[j];
      j += 1;
    }
    found.push(raw);
    i = j + 1;
  }
  return found;
}

const allowed = new Map(JSON.parse(readFileSync(join(root, "scripts", "content-protection", "shared-text.json"), "utf8"))
  .map(item => [item.text, item.reason]));
const candidates = new Map();
const excepted = new Set();
// Sentences of this length or more stop the build. Shorter headings and phrases are reported, since public pages share them.
const FAIL_LENGTH = 60;
for (const entry of manifest) {
  const source = readFileSync(join(root, "protected-build", entry.file), "utf8");
  for (const raw of stringLiterals(source)) {
    let decoded;
    try { decoded = JSON.parse(`"${raw.replace(/\\'/g, "'").replace(/(^|[^\\])"/g, '$1\\"')}"`); } catch { decoded = raw; }
    if (decoded.length < 30 || !/\s/.test(decoded) || /[{}<>;=]/.test(decoded) || /\$\{/.test(decoded)) continue;
    if (allowed.has(decoded)) { excepted.add(decoded); continue; }
    for (const form of [decoded, raw, JSON.stringify(decoded).slice(1, -1), JSON.stringify(decoded).slice(1, -1).replace(/[\u0080-\uffff]/g, ch => `\\u${ch.charCodeAt(0).toString(16).padStart(4, "0")}`)]) {
      candidates.set(form, decoded);
    }
  }
}

let scanned = 0;
const warnings = new Set();
for (const file of publicFiles) {
  if (!TEXT.has(extname(file))) continue;
  scanned += 1;
  const text = readFileSync(file, "utf8");
  for (const [candidate, decoded] of candidates) {
    if (!text.includes(candidate)) continue;
    const where = file.slice(root.length + 1);
    if (decoded.length >= FAIL_LENGTH) problems.push(`text from a protected module found in ${where}: "${decoded}"`);
    else warnings.add(`short text shared with ${where}: "${decoded}"`);
    break;
  }
}

console.log(`scanned ${scanned} public text files against ${candidates.size} protected strings`);
for (const text of excepted) console.log(`shared text, approved in shared-text.json: "${text}" (${allowed.get(text)})`);
for (const entry of manifest) {
  const sha = createHash("sha256").update(readFileSync(join(root, "protected-build", entry.file))).digest("hex");
  if (sha !== entry.sha256) problems.push(`manifest hash differs for ${entry.file}`);
}
for (const warning of warnings) console.log(`warning: ${warning}`);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("no protected sentence of 60 characters or more, no source maps and no protected file names in the public build");
