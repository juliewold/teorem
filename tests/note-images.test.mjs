import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const images = await import('../scripts/notes/note-images.mjs');
const { imagePathsIn, normalizeImageRefs, normalizeStore, missingImages, importFolder, pullImages, pushImages, referencedImages } = images;

const ID = '96c2ce77-b602-473f-aceb-5799fb226c7b/e0dcad39-cc53-4620-b9f3-f50af7e2a51c.png';
const ABSOLUTE = `https://project.example.test/storage/v1/object/public/note-images/${ID}`;
const SCHEME = `supabase-storage://note-images/${ID}`;

function store() {
  const dir = mkdtempSync(path.join(tmpdir(), 'note-images-'));
  mkdirSync(path.join(dir, 'notes'), { recursive: true });
  return dir;
}

test('image paths are found in both reference forms and decoded', () => {
  const text = `<img src="${ABSOLUTE}"><img src="${SCHEME}"><img src="https://example.test/other.png">`;
  assert.deepEqual([...imagePathsIn(text)], [ID]);
});

test('absolute note-images URLs are rewritten, other URLs are left alone', () => {
  const text = `<img src="${ABSOLUTE}"> <a href="https://example.test/page">x</a>`;
  assert.equal(normalizeImageRefs(text), `<img src="${SCHEME}"> <a href="https://example.test/page">x</a>`);
  assert.equal(normalizeImageRefs(SCHEME), SCHEME);
});

test('normalizing a store rewrites html and json, and a second run changes nothing', () => {
  const dir = store();
  writeFileSync(path.join(dir, 'notes', 'a.html'), `<img src="${ABSOLUTE}">`);
  writeFileSync(path.join(dir, 'notes', 'a.json'), JSON.stringify({ type: 'image', attrs: { src: ABSOLUTE } }));
  writeFileSync(path.join(dir, 'notes', 'b.html'), '<p>ingen bilder</p>');
  assert.equal(normalizeStore(dir), 2);
  assert.equal(readFileSync(path.join(dir, 'notes', 'a.html'), 'utf8'), `<img src="${SCHEME}">`);
  assert.deepEqual(JSON.parse(readFileSync(path.join(dir, 'notes', 'a.json'), 'utf8')), { type: 'image', attrs: { src: SCHEME } });
  assert.equal(normalizeStore(dir), 0);
});

test('a missing image file is reported and check fails until it is imported', () => {
  const dir = store();
  writeFileSync(path.join(dir, 'notes', 'a.html'), `<img src="${SCHEME}">`);
  assert.deepEqual(referencedImages(dir), [ID]);
  assert.deepEqual(missingImages(dir), [ID]);

  const source = store();
  mkdirSync(path.dirname(path.join(source, ID)), { recursive: true });
  writeFileSync(path.join(source, ID), Buffer.from([137, 80, 78, 71]));
  assert.deepEqual(importFolder(dir, source), { copied: [ID], notFound: [] });
  assert.deepEqual(missingImages(dir), []);
  assert.ok(existsSync(path.join(dir, 'images', 'note-images', ID)));
});

test('import reports files that are not in the folder', () => {
  const dir = store();
  writeFileSync(path.join(dir, 'notes', 'a.html'), `<img src="${SCHEME}">`);
  assert.deepEqual(importFolder(dir, store()), { copied: [], notFound: [ID] });
});

test('push refuses while files are missing, and uploads only what the target lacks', async () => {
  const dir = store();
  writeFileSync(path.join(dir, 'notes', 'a.html'), `<img src="${SCHEME}">`);
  await assert.rejects(pushImages(dir, 'http://127.0.0.1:57331', 'key'), /Mangler 1 bildefiler/);

  mkdirSync(path.dirname(path.join(dir, 'images', 'note-images', ID)), { recursive: true });
  writeFileSync(path.join(dir, 'images', 'note-images', ID), 'png');
  const calls = [];
  const fake = async (url, options = {}) => {
    calls.push([options.method ?? 'GET', url, options.headers?.['x-upsert']]);
    return { ok: options.method === 'HEAD' ? false : true, status: options.method === 'HEAD' ? 404 : 200 };
  };
  const result = await pushImages(dir, 'http://127.0.0.1:57331', 'key', fake);
  assert.deepEqual(result, { uploaded: [ID], failed: [] });
  assert.deepEqual(calls.map(([method]) => method), ['HEAD', 'POST']);
  assert.equal(calls[1][2], 'false');
});

test('push skips files the target already has', async () => {
  const dir = store();
  writeFileSync(path.join(dir, 'notes', 'a.html'), `<img src="${SCHEME}">`);
  mkdirSync(path.dirname(path.join(dir, 'images', 'note-images', ID)), { recursive: true });
  writeFileSync(path.join(dir, 'images', 'note-images', ID), 'png');
  const methods = [];
  const result = await pushImages(dir, 'http://localhost:57331', 'key', async (_, options = {}) => {
    methods.push(options.method ?? 'GET');
    return { ok: true, status: 200 };
  });
  assert.deepEqual(result, { uploaded: [], failed: [] });
  assert.deepEqual(methods, ['HEAD']);
});

test('pull stores downloaded files and reports failures', async () => {
  const dir = store();
  writeFileSync(path.join(dir, 'notes', 'a.html'), `<img src="${SCHEME}">`);
  const ok = await pullImages(dir, 'http://127.0.0.1:57331', 'key', async () => ({
    ok: true, status: 200, arrayBuffer: async () => new Uint8Array([1, 2, 3]).buffer,
  }));
  assert.deepEqual(ok, { failed: [] });
  assert.deepEqual(readFileSync(path.join(dir, 'images', 'note-images', ID)), Buffer.from([1, 2, 3]));

  const dir2 = store();
  writeFileSync(path.join(dir2, 'notes', 'a.html'), `<img src="${SCHEME}">`);
  const failed = await pullImages(dir2, 'http://127.0.0.1:57331', 'key', async () => ({ ok: false, status: 404 }));
  assert.deepEqual(failed, { failed: [`${ID} (404)`] });
});

test('storage commands refuse non-local servers', async () => {
  const dir = store();
  writeFileSync(path.join(dir, 'notes', 'a.html'), `<img src="${SCHEME}">`);
  await assert.rejects(pullImages(dir, 'https://project.supabase.co', 'key'), /må være lokal/);
  await assert.rejects(pushImages(dir, 'https://project.supabase.co', 'key'), /må være lokal/);
});

test('push sends each image with its own content type, SVG included', async () => {
  const dir = store();
  const svgPath = 'aaaa/bbbb.svg';
  writeFileSync(path.join(dir, 'notes', 'a.html'), `<img src="supabase-storage://note-images/${svgPath}">`);
  mkdirSync(path.dirname(path.join(dir, 'images', 'note-images', svgPath)), { recursive: true });
  writeFileSync(path.join(dir, 'images', 'note-images', svgPath), '<svg xmlns="http://www.w3.org/2000/svg"/>');
  const types = [];
  await pushImages(dir, 'http://127.0.0.1:57331', 'key', async (_, options = {}) => {
    if (options.method === 'POST') types.push(options.headers['content-type']);
    return { ok: options.method === 'HEAD' ? false : true, status: 200 };
  });
  assert.deepEqual(types, ['image/svg+xml']);
});
