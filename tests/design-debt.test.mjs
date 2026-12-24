// Guards for the design system (docs/standarder/design-tokens.md). Each number is what the code still has today.
// A number may only go down: lower the limit when a change removes some, and never raise it to make a test pass.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const LIMITS = {
  hexColours: 790,
  nonStandardBreakpoints: 95,
  importantRules: 44,
  textSizesOutsideScale: 78,
  spacesOutsideScale: 168,
  radiiOutsideScale: 2,
  layersOutsideScale: 1,
  ownCardFrames: 4,
  uncheckedFiles: 117,
  pageStylesUsedElsewhere: 0,
  componentsImportingPages: 0,
};

const STANDARD_BREAKPOINTS = new Set(["480", "600", "900", "1100"]);
const root = new URL("..", import.meta.url).pathname;
const files = readdirSync(join(root, "src"), { recursive: true })
  .map(name => join("src", name))
  .filter(name => /\.(css|tsx?)$/.test(name));
const source = new Map(files.map(name => [name, readFileSync(join(root, name), "utf8")]));
const stylesheets = files.filter(name => name.endsWith(".css"));
const css = name => source.get(name).replace(/\/\*[\s\S]*?\*\//g, "");

const count = (names, pattern) => names.reduce((sum, name) => sum + (css(name).match(pattern) ?? []).length, 0);
const importsOf = name => [...source.get(name).matchAll(/(?:from|import|@import)\s*\(?\s*["']([^"']+)["']/g)]
  .filter(([, target]) => target.startsWith("."))
  .map(([, target]) => join(name, "..", target));

function atMost(actual, limit, what) {
  assert.ok(actual <= limit, `${what}: ${actual}, the limit is ${limit}. See docs/standarder/design-tokens.md.`);
}

test("colours in stylesheets come from tokens", () => {
  atMost(count(stylesheets.filter(name => !name.startsWith("src/styles/")), /#[0-9a-f]{3,8}\b/gi), LIMITS.hexColours, "Hex colours outside src/styles");
});

test("new media queries use the standard breakpoints", () => {
  const widths = stylesheets.flatMap(name => [...css(name).matchAll(/@media[^{]*?width:\s*(\d+)px/g)].map(match => match[1]));
  atMost(widths.filter(width => !STANDARD_BREAKPOINTS.has(width)).length, LIMITS.nonStandardBreakpoints, "Media queries with another width");
});

// Teaching content keeps its own sizes. It is not part of the scale.
const TEACHING = /^src\/(subjects|styles\/tokens|components\/(lesson|lecture|animations|common\/(CodeBlock|RichText|MathText)|notes\/(ReadOnlyNote|NoteEditor\/examNoteStyles)|flashcards\/FlashcardPlot))/;
const appStylesheets = stylesheets.filter(name => !TEACHING.test(name));

test("text sizes use the scale", () => {
  atMost(count(appStylesheets, /font-size:\s*\d*\.?\d+(?:px|rem)/g), LIMITS.textSizesOutsideScale, "Text sizes without --text-*");
});

test("font weights use the scale", () => {
  const weights = stylesheets.filter(name => !name.startsWith("src/styles/")).flatMap(name => [...css(name).replace(/@font-face\s*\{[^}]*\}/g, "").matchAll(/font-weight:\s*([^;}!]+)/g)]
    .filter(match => !/^(var\(--weight-(regular|medium|semibold)\)|inherit)$/.test(match[1].trim())).map(match => `${name}: ${match[1]}`));
  assert.deepEqual(weights, [], "Use --weight-regular, --weight-medium or --weight-semibold.");
  const inline = files.filter(name => name.endsWith("x")).flatMap(name => [...source.get(name).matchAll(/fontWeight\s*[=:]\s*(?:\{[^{}]*\}|[^,;}>]*)/g)]
    .filter(match => /\b(6[1-9]0|[789]\d0|bold")/.test(match[0])).map(match => `${name}: ${match[0]}`));
  assert.deepEqual(inline, [], "Figures use 400, 500 and 600 too.");
});

test("only src/styles defines the shared page frame", () => {
  const shared = /^\.(page-container|site-container|page-label|page-description|back-link)(:[\w-]+)?$/;
  const redefined = stylesheets.filter(name => !name.startsWith("src/styles/")).flatMap(name => [...css(name).matchAll(/([^{};]+)\{/g)]
    .flatMap(match => match[1].split(",")).map(selector => selector.replace(/\/\*[\s\S]*?\*\//g, "").trim())
    .filter(selector => shared.test(selector)).map(selector => `${name}: ${selector}`));
  assert.deepEqual(redefined, [], "Page stylesheets load on every page. Scope the rule to a class of the page itself.");
});

test("the top bar has one layout on every page", () => {
  // Hiding it on paper is fine. Another place, width or margin on some pages is not.
  const variants = stylesheets.filter(name => !name.endsWith("/Navbar.css")).flatMap(name => [...css(name).matchAll(/([^{};]+)\{([^{}]*)\}/g)]
    .filter(([, selector, rules]) => /\.(app-topbar|topbar-nav)(?!-height)/.test(selector) && !/^\s*display:\s*none[^;]*;?\s*$/.test(rules))
    .map(([, selector]) => `${name}: ${selector.trim()}`));
  assert.deepEqual(variants, [], "Fit the page to the top bar (--site-max-width, --site-gutter), not the top bar to the page.");
  const frames = stylesheets.filter(name => name !== "src/styles/layout.css" && /--site-(max-width|gutter)\s*:/.test(css(name)));
  assert.deepEqual(frames, [], "Only src/styles/layout.css sets the width and margin of the page frame.");
});

test("cards get their frame from src/styles/card.css", () => {
  const frames = appStylesheets.filter(name => !/^src\/(styles|components\/ui)\//.test(name)).flatMap(name => [...css(name).matchAll(/([^{};]+)\{([^{}]*)\}/g)]
    .filter(([, , body]) => /border:\s*1px solid var\(--app-border\)/.test(body) && /border-radius:\s*var\(--radius-(16|20|24)\)/.test(body) && /background:\s*var\(--app-surface\)/.test(body) && !/box-shadow/.test(body)) // A shadow means it floats above the page.
    .map(([, selector]) => `${name}: ${selector.trim()}`));
  atMost(frames.length, LIMITS.ownCardFrames, `Use ui-card or ui-panel\n${frames.join("\n")}\n`);
});

test("spacing uses the scale", () => {
  const spaces = appStylesheets.flatMap(name => [...css(name).matchAll(/(?<![\w-])(?:margin|padding|gap|row-gap|column-gap)(?:-[a-z-]+)?:\s*([^;}]+)/g)]
    .flatMap(match => match[1].replace(/\([^;]*\)/g, "").match(/(?<![\w.-])\d*\.?\d+(?:px|rem)/g) ?? [])
    .filter(value => Number.parseFloat(value) * (value.endsWith("rem") ? 16 : 1) >= 2));
  atMost(spaces.length, LIMITS.spacesOutsideScale, "Spacing without --space-*");
});

test("corners and layers use the scale", () => {
  const radii = appStylesheets.flatMap(name => [...css(name).matchAll(/border(?:-(?:top|bottom)-(?:left|right))?-radius:\s*([^;}]+)/g)]
    .filter(match => /(?<![\w-])(?:[4-9]|\d{2,})(?:\.\d+)?px|\d*\.?\d+rem/.test(match[1])).map(match => `${name}: ${match[1]}`));
  atMost(radii.length, LIMITS.radiiOutsideScale, `Corners without --radius-*\n${radii.join("\n")}\n`);
  const layers = appStylesheets.flatMap(name => [...css(name).matchAll(/z-index:\s*(\d+)/g)]
    .filter(match => Number(match[1]) > 5).map(match => `${name}: ${match[1]}`));
  atMost(layers.length, LIMITS.layersOutsideScale, `Layers without --layer-*\n${layers.join("\n")}\n`);
});

test("!important is not used to win over another rule", () => {
  atMost(count(stylesheets, /!important/g), LIMITS.importantRules, "!important");
});

test("no new file turns off type checking", () => {
  const unchecked = files.filter(name => /^\s*\/\/ @ts-nocheck/m.test(source.get(name)));
  atMost(unchecked.length, LIMITS.uncheckedFiles, "Files with @ts-nocheck");
  const outside = unchecked.filter(name => !/^src\/subjects\/tdt4120\/(lectures|exams)\//.test(name));
  assert.deepEqual(outside, [], "@ts-nocheck is only left in the older TDT4120 lecture and exam modules");
});

test("a page's stylesheet is used by that page only", () => {
  const shared = files.flatMap(name => importsOf(name)
    .filter(target => target.startsWith("src/pages/") && target.endsWith(".css"))
    .filter(target => !join(name, "..").startsWith(join(target, "..")) && !join(target, "..").startsWith(join(name, "..")))
    .map(target => `${name} -> ${target}`));
  atMost(shared.length, LIMITS.pageStylesUsedElsewhere, `Page stylesheets used elsewhere\n${shared.join("\n")}\n`);
});

test("shared components do not import from pages", () => {
  const imports = files.filter(name => name.startsWith("src/components/"))
    .flatMap(name => importsOf(name).filter(target => target.startsWith("src/pages/")).map(target => `${name} -> ${target}`));
  atMost(imports.length, LIMITS.componentsImportingPages, `Components importing pages\n${imports.join("\n")}\n`);
});

test("shared components do not import the content of one subject", () => {
  const imports = files.filter(name => name.startsWith("src/components/"))
    .flatMap(name => importsOf(name).filter(target => /^src\/subjects\/(tdt|tma)\d+\//.test(target)).map(target => `${name} -> ${target}`));
  assert.deepEqual(imports, [], "Declare it in the subject module (src/subjects/<id>/subject.ts) instead");
});

test("the shared dark theme names no components", () => {
  const css = readFileSync("src/styles/theme.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  const classes = new Set([...css.matchAll(/\.([a-z][\w-]*)/g)].map(match => match[1]));
  assert.deepEqual([...classes].sort(), [],
    "Use --app-* tokens, or put the dark rule in the stylesheet of the component");
});
