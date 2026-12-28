// Renders the app icons from the Teorem logo (public/favicon.svg). Run again when the logo changes:
//   node scripts/pwa/render-icons.mjs
// Requires rsvg-convert (librsvg). The PNG files are checked in, so neither the build nor CI needs it.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("../../", import.meta.url);
const logo = readFileSync(new URL("public/favicon.svg", root), "utf8");
const out = fileURLToPath(new URL("public/icons/", root));

/** The logo with square corners, for systems that cut their own shape, with the book scaled around the centre. */
function fullBleed(glyphScale) {
  const square = logo.replace('rx="6"', 'rx="0"');
  const start = square.indexOf("<g transform=");
  const end = square.lastIndexOf("</g>") + "</g>".length;
  if (square === logo || start < 0 || end < start) throw new Error("public/favicon.svg has another form than expected.");
  const glyph = `<g transform="translate(12 12) scale(${glyphScale}) translate(-12 -12)">${square.slice(start, end)}</g>`;
  return square.slice(0, start) + glyph + square.slice(end);
}

const icons = [
  ["icon-192.png", 192, logo],
  ["icon-512.png", 512, logo],
  // Android may cut a maskable icon to a circle, so the book stays inside the middle 80 percent.
  ["icon-maskable-192.png", 192, fullBleed(0.78)],
  ["icon-maskable-512.png", 512, fullBleed(0.78)],
  // iOS rounds the corners itself and shows transparent pixels as black.
  ["apple-touch-icon.png", 180, fullBleed(1)],
];

mkdirSync(out, { recursive: true });
for (const [name, size, svg] of icons) {
  // The logo is drawn at 112 px; the size is set on the SVG so the vector is rendered sharp.
  const sized = svg.replace('width="112" height="112"', `width="${size}" height="${size}"`);
  execFileSync("rsvg-convert", ["--format=png", `--output=${out}${name}`], { input: sized });
  console.log(`public/icons/${name} (${size}×${size})`);
}
