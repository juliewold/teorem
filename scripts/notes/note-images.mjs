#!/usr/bin/env node
// Bildene i innholdslageret. Notatene refererer til bilder i bøtten note-images, og filene ligger i
// <lager>/images/note-images/<sti>, så de følger med i git og kan publiseres til samme sti.
//
// Referanser i notes/*.html og notes/*.json skrives som supabase-storage://note-images/<sti>. Absolutte
// URL-er til samme bøtte blir omskrevet til det formatet, så bildene løses likt i alle databaser.
//
// Bruk:
//   node scripts/notes/note-images.mjs refs <lager>                       lister referanser
//   node scripts/notes/note-images.mjs normalize <lager>                  skriver referansene om
//   node scripts/notes/note-images.mjs check <lager>                      feiler hvis en fil mangler
//   node scripts/notes/note-images.mjs import <lager> <mappe>             kopierer filer fra en mappe
//   node scripts/notes/note-images.mjs pull <lager> <url> <nøkkel>        henter manglende filer
//   node scripts/notes/note-images.mjs push <lager> <url> <nøkkel>        laster opp manglende filer
//
// url og nøkkel er lagringsserveren i den lokale containeren. push og pull godtar bare localhost.

import { existsSync, mkdirSync, readFileSync, readdirSync, copyFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

export const BUCKET = "note-images";

const ABSOLUTE = /https?:\/\/[^"'\s<>]+?\/storage\/v1\/object\/(?:public|sign|authenticated)\/note-images\/([^"'\s<>?#]+)/g;
const SCHEME = /supabase-storage:\/\/note-images\/([^"'\s<>?#]+)/g;

const CONTENT_TYPES = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif", svg: "image/svg+xml" };

// Returns the object paths (decoded) that the text refers to.
export function imagePathsIn(text) {
  const paths = new Set();
  for (const pattern of [ABSOLUTE, SCHEME]) {
    for (const match of text.matchAll(pattern)) paths.add(decodeURIComponent(match[1]));
  }
  return paths;
}

// Rewrites absolute note-images URLs to the supabase-storage form. The encoded path stays the same.
export function normalizeImageRefs(text) {
  return text.replace(ABSOLUTE, (_, encoded) => `supabase-storage://${BUCKET}/${encoded}`);
}

function safePath(objectPath) {
  if (!objectPath || objectPath.startsWith("/") || objectPath.split("/").some(part => part === ".." || part === "")) {
    throw new Error(`Ugyldig bildesti: ${objectPath}`);
  }
  return objectPath;
}

export function imageFile(store, objectPath) {
  return path.join(store, "images", BUCKET, safePath(objectPath));
}

function noteFiles(store) {
  const dir = path.join(store, "notes");
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter(name => /\.(html|json)$/.test(name)).map(name => path.join(dir, name));
}

export function referencedImages(store) {
  const paths = new Set();
  for (const file of noteFiles(store)) for (const p of imagePathsIn(readFileSync(file, "utf8"))) paths.add(p);
  return [...paths].sort();
}

export function missingImages(store) {
  return referencedImages(store).filter(p => !existsSync(imageFile(store, p)));
}

// Note files that still contain absolute note-images URLs. They must be normalized before publishing.
export function unnormalizedFiles(store) {
  return noteFiles(store).filter(file => new RegExp(ABSOLUTE.source).test(readFileSync(file, "utf8"))).map(file => path.basename(file));
}

export function normalizeStore(store) {
  let changed = 0;
  for (const file of noteFiles(store)) {
    const before = readFileSync(file, "utf8");
    const after = normalizeImageRefs(before);
    if (after !== before) {
      writeFileSync(file, after);
      changed += 1;
    }
  }
  return changed;
}

export function importFolder(store, folder) {
  const copied = [];
  const notFound = [];
  for (const objectPath of referencedImages(store)) {
    if (existsSync(imageFile(store, objectPath))) continue;
    const source = path.join(folder, objectPath);
    if (!existsSync(source) || !statSync(source).isFile()) {
      notFound.push(objectPath);
      continue;
    }
    mkdirSync(path.dirname(imageFile(store, objectPath)), { recursive: true });
    copyFileSync(source, imageFile(store, objectPath));
    copied.push(objectPath);
  }
  return { copied, notFound };
}

function assertLocal(url) {
  const { hostname, protocol } = new URL(url);
  if (protocol !== "http:" || !["127.0.0.1", "localhost"].includes(hostname)) {
    throw new Error("Lagringsserveren må være lokal (127.0.0.1 eller localhost).");
  }
}

function objectUrl(baseUrl, objectPath) {
  return `${baseUrl.replace(/\/$/, "")}/storage/v1/object/${BUCKET}/${objectPath.split("/").map(encodeURIComponent).join("/")}`;
}

function authHeaders(key) {
  return { apikey: key, authorization: `Bearer ${key}` };
}

export async function pullImages(store, baseUrl, key, fetchImpl = fetch) {
  assertLocal(baseUrl);
  const failed = [];
  for (const objectPath of missingImages(store)) {
    const response = await fetchImpl(objectUrl(baseUrl, objectPath), { headers: authHeaders(key) });
    if (!response.ok) {
      failed.push(`${objectPath} (${response.status})`);
      continue;
    }
    mkdirSync(path.dirname(imageFile(store, objectPath)), { recursive: true });
    writeFileSync(imageFile(store, objectPath), Buffer.from(await response.arrayBuffer()));
  }
  return { failed };
}

export async function pushImages(store, baseUrl, key, fetchImpl = fetch) {
  assertLocal(baseUrl);
  const missing = missingImages(store);
  if (missing.length > 0) throw new Error(`Mangler ${missing.length} bildefiler i lageret, for eksempel ${missing[0]}`);
  const uploaded = [];
  const failed = [];
  for (const objectPath of referencedImages(store)) {
    const url = objectUrl(baseUrl, objectPath);
    const head = await fetchImpl(url, { method: "HEAD", headers: authHeaders(key) });
    if (head.ok) continue;
    const extension = path.extname(objectPath).slice(1).toLowerCase();
    const response = await fetchImpl(url, {
      method: "POST",
      headers: { ...authHeaders(key), "content-type": CONTENT_TYPES[extension] ?? "application/octet-stream", "x-upsert": "false" },
      body: readFileSync(imageFile(store, objectPath)),
    });
    if (response.ok) uploaded.push(objectPath);
    else failed.push(`${objectPath} (${response.status})`);
  }
  return { uploaded, failed };
}

async function main([command, store, ...rest]) {
  if (!command || !store) {
    console.error("Bruk: node scripts/notes/note-images.mjs <refs|normalize|check|import|pull|push> <lager> [...]");
    return 2;
  }
  if (command === "refs") {
    for (const p of referencedImages(store)) console.log(p);
    return 0;
  }
  if (command === "normalize") {
    console.log(`Omskrevet referanser i ${normalizeStore(store)} filer.`);
    return 0;
  }
  if (command === "check") {
    const missing = missingImages(store);
    const unnormalized = unnormalizedFiles(store);
    for (const p of missing) console.error(`Mangler bildefil: ${p}`);
    for (const f of unnormalized) console.error(`Absolutt bildeadresse må skrives om (kjør normalize): ${f}`);
    console.log(`${referencedImages(store).length} bildereferanser, ${missing.length} mangler, ${unnormalized.length} filer må skrives om.`);
    return missing.length === 0 && unnormalized.length === 0 ? 0 : 1;
  }
  if (command === "import") {
    const { copied, notFound } = importFolder(store, rest[0]);
    console.log(`Kopierte ${copied.length} bildefiler. Fant ikke ${notFound.length}.`);
    for (const p of notFound) console.error(`Fant ikke: ${p}`);
    return notFound.length === 0 ? 0 : 1;
  }
  if (command === "pull" || command === "push") {
    const [url, key] = rest;
    if (!url || !key) throw new Error("Mangler lagringsserver og nøkkel.");
    const result = command === "pull" ? await pullImages(store, url, key) : await pushImages(store, url, key);
    if (command === "pull") console.log(`Hentet bildefiler. Feilet: ${result.failed.length}.`);
    else console.log(`Lastet opp ${result.uploaded.length} bildefiler. Feilet: ${result.failed.length}.`);
    for (const p of result.failed) console.error(`Feilet: ${p}`);
    return result.failed.length === 0 ? 0 : 1;
  }
  console.error(`Ukjent kommando: ${command}`);
  return 2;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).then(code => process.exit(code), error => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
}
