// Tests scripts/notes/production-plan.py with small fixtures. The script is read-only: it compares a store
// with a snapshot of the target database and reports blockers. No database is used.

import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { after, test } from "node:test";

const here = dirname(fileURLToPath(import.meta.url));
const PLAN = join(here, "..", "scripts", "notes", "production-plan.py");
const dirs = [];
after(() => { for (const d of dirs) rmSync(d, { recursive: true, force: true }); });

const md5 = (text) => createHash("md5").update(text, "utf8").digest("hex");
const TOPIC = "11111111-1111-4111-8111-111111111111";
const NOTE = "22222222-2222-4222-8222-222222222222";
const OTHER = "33333333-3333-4333-8333-333333333333";
const MANIFEST_HEADER = "id\tsubject\tslug\ttitle\tdescription\tfile\tfolder_id\tsort_order\tlecture_key\ttheme_no\tsubtopic_id\tsubtopic_link_ids\tcontent_json_file";

// Store: one topic, optionally one note and one introduction.
function store({ note = null, intro = null, images = {} } = {}) {
  const dir = mkdtempSync(join(tmpdir(), "teorem-plan-test-"));
  dirs.push(dir);
  for (const sub of ["notes", "structure", "introductions", "images"]) mkdirSync(join(dir, sub));
  writeFileSync(join(dir, "structure", "topics.tsv"), `id\tsubject\tname\tsort_order\n${TOPIC}\ttdt4120\tTema\t0\n`);
  writeFileSync(join(dir, "structure", "subtopics.tsv"), "id\ttopic_id\tname\tsort_order\n");
  writeFileSync(join(dir, "structure", "folders.tsv"), "id\tsubject\tname\ttopic_id\tparent_id\tsort_order\tcolor_index\n");
  let manifest = `${MANIFEST_HEADER}\n`;
  if (note) {
    writeFileSync(join(dir, "notes", "tdt4120-a.html"), note.content);
    manifest += [note.id, "tdt4120", note.slug, note.title, note.description, "notes/tdt4120-a.html",
      "", "0", "", "", "", "", ""].join("\t") + "\n";
  }
  writeFileSync(join(dir, "manifest.tsv"), manifest);
  if (intro !== null) {
    writeFileSync(join(dir, "structure", "topic_introductions.tsv"), `topic_id\tfile\n${TOPIC}\tintroductions/${TOPIC}.txt\n`);
    writeFileSync(join(dir, "introductions", `${TOPIC}.txt`), intro);
  }
  for (const [path, text] of Object.entries(images)) {
    writeFileSync(join(dir, "notes", path), text);
  }
  return dir;
}

// Snapshot of production, in the column order that publish-content.sh writes.
function snapshot({ topics = [[TOPIC, "tdt4120", "Tema", "0"]], notes = [], links = [], intros = [] } = {}) {
  const dir = mkdtempSync(join(tmpdir(), "teorem-plan-snap-"));
  dirs.push(dir);
  const write = (name, rows) => writeFileSync(join(dir, name), rows.map(r => r.join("\t")).join("\n") + (rows.length ? "\n" : ""));
  write("p-topics.tsv", topics);
  write("p-subtopics.tsv", []);
  write("p-folders.tsv", []);
  write("p-notes.tsv", notes);
  write("p-links.tsv", links);
  write("p-intros.tsv", intros);
  return dir;
}

function prodNote(content, slug = "a", extra = {}) {
  return [NOTE, "tdt4120", slug, md5("A"), md5("Beskrivelse"), md5(content), String(content.length), "",
    "", "0", "", "", "", ...Object.values(extra)].slice(0, 13);
}

function run(storeDir, snapDir, images = "") {
  const list = join(mkdtempSync(join(tmpdir(), "teorem-plan-img-")), "images.txt");
  dirs.push(dirname(list));
  writeFileSync(list, images);
  return spawnSync("python3", [PLAN, storeDir, snapDir, list], { encoding: "utf8" });
}

const note = (content = "<p>Tekst</p>") => ({ id: NOTE, slug: "a", title: "A", description: "Beskrivelse", content });

test("a new note in an empty production is planned as created", () => {
  const res = run(store({ note: note() }), snapshot());
  assert.equal(res.status, 0, res.stdout + res.stderr);
  assert.match(res.stdout, /notes: created 1, updated 0, unchanged 0/);
  assert.match(res.stdout, /Ingen blokkerende funn/);
});

test("an identical note is unchanged", () => {
  const content = "<p>Tekst</p>";
  const res = run(store({ note: note(content) }), snapshot({ notes: [prodNote(content)] }));
  assert.equal(res.status, 0, res.stdout + res.stderr);
  assert.match(res.stdout, /notes: created 0, updated 0, unchanged 1/);
});

test("a slug already used by another id blocks the plan", () => {
  const res = run(store({ note: note() }), snapshot({ notes: [prodNote("x", "a").map((v, i) => i === 0 ? OTHER : v)] }));
  assert.equal(res.status, 1);
  assert.match(res.stdout, /slugen er i bruk av et annet notat-id/);
});

test("empty store content over production content blocks the plan", () => {
  const res = run(store({ note: note("") }), snapshot({ notes: [prodNote("<p>Lagret</p>")] }));
  assert.equal(res.status, 1);
  assert.match(res.stdout, /tomt innhold der produksjon har innhold/);
});

test("a missing image referenced by a note being published blocks the plan", () => {
  const content = '<img src="supabase-storage://note-images/tema/bilde.png">';
  const res = run(store({ note: note(content) }), snapshot(), "");
  assert.equal(res.status, 1);
  assert.match(res.stdout, /bildet tema\/bilde\.png finnes ikke i produksjonsbøtten/);
});

test("an image listed in production does not block the plan", () => {
  const content = '<img src="supabase-storage://note-images/tema/bilde.png">';
  const res = run(store({ note: note(content) }), snapshot(), "tema/bilde.png\n");
  assert.equal(res.status, 0, res.stdout + res.stderr);
});

test("an empty introduction cannot replace stored text", () => {
  const res = run(store({ intro: "" }), snapshot({ intros: [[TOPIC, md5("Lagret"), "6"]] }));
  assert.equal(res.status, 1);
  assert.match(res.stdout, /tom introduksjon kan ikke erstatte lagret tekst/);
});

test("a changed introduction is planned as updated, and a new one as created", () => {
  const updated = run(store({ intro: "Ny tekst" }), snapshot({ intros: [[TOPIC, md5("Gammel"), "6"]] }));
  assert.equal(updated.status, 0, updated.stdout + updated.stderr);
  assert.match(updated.stdout, /introductions: created 0, updated 1, unchanged 0/);
  const created = run(store({ intro: "Ny tekst" }), snapshot());
  assert.match(created.stdout, /introductions: created 1, updated 0, unchanged 0/);
});

test("the plan never prints note text", () => {
  const secret = "Hemmelig innhold 123";
  const res = run(store({ note: note(`<p>${secret}</p>`) }), snapshot());
  assert.equal(res.stdout.includes(secret), false);
});

const SCRIPT = join(here, "..", "scripts", "notes", "publish-content.sh");

test("production publishing refuses without an explicit confirmation, before any connection", () => {
  const res = spawnSync("bash", [SCRIPT, "--check", "--production", store({ note: note() })], {
    encoding: "utf8",
    env: { ...process.env, TEOREM_PRODUCTION_REF: "abc", TEOREM_PRODUCTION_CONFIRM: "xyz", NOTES_PROD_DB_HOST: "localhost" },
  });
  assert.equal(res.status, 1);
  assert.match(res.stderr, /TEOREM_PRODUCTION_CONFIRM med samme prosjekt-ref/);
});

test("production publishing refuses without a host, before any connection", () => {
  const res = spawnSync("bash", [SCRIPT, "--check", "--production", store({ note: note() })], {
    encoding: "utf8",
    env: { ...process.env, TEOREM_PRODUCTION_REF: "abc", TEOREM_PRODUCTION_CONFIRM: "abc" },
  });
  assert.equal(res.status, 1);
  assert.match(res.stderr, /NOTES_PROD_DB_HOST/);
});
