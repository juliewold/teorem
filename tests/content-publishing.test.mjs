// Tester for scripts/notes/publish-content.sh uten databasen. Hvert tilfelle lager et midlertidig innholdslager
// og kjører skriptet i --check-modus, som validerer innholdet og aldri kobler til databasen. Publisering
// (uten --check) krever et git-repo uten endringer, og stopper før databasen hvis det ikke er oppfylt.

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { after, test } from "node:test";

const here = dirname(fileURLToPath(import.meta.url));
const SCRIPT = join(here, "..", "scripts", "notes", "publish-content.sh");
const MANIFEST_HEADER = "id\tsubject\tslug\ttitle\tdescription\tfile\tfolder_id\tsort_order\tlecture_key\ttheme_no\tsubtopic_id\tsubtopic_link_ids\tcontent_json_file";
const TOPIC_HEADER = "id\tsubject\tname\tsort_order";
const SUBTOPIC_HEADER = "id\ttopic_id\tname\tsort_order";
const FOLDER_HEADER = "id\tsubject\tname\ttopic_id\tparent_id\tsort_order\tcolor_index";

const A = "11111111-1111-4111-8111-111111111111";
const B = "22222222-2222-4222-8222-222222222222";
const TEMA = "33333333-3333-4333-8333-333333333333";
const UNDERTEMA = "44444444-4444-4444-8444-444444444444";
const MAPPE = "55555555-5555-4555-8555-555555555555";
const UNDERMAPPE = "66666666-6666-4666-8666-666666666666";
const UKJENT = "77777777-7777-4777-8777-777777777777";

const dirs = [];

// Lager et innholdslager. Strukturfilene får bare overskrift som standard.
function lagLager({ manifest, filer = {}, ekstra = [], topics = TOPIC_HEADER, subtopics = SUBTOPIC_HEADER, folders = FOLDER_HEADER }) {
  const dir = mkdtempSync(join(tmpdir(), "teorem-content-test-"));
  dirs.push(dir);
  mkdirSync(join(dir, "notes"));
  mkdirSync(join(dir, "structure"));
  mkdirSync(join(dir, "introductions"));
  for (const [navn, innhold] of Object.entries(filer)) {
    writeFileSync(join(dir, navn), innhold);
  }
  for (const navn of ekstra) {
    writeFileSync(join(dir, navn), "<p>ekstra</p>");
  }
  writeFileSync(join(dir, "manifest.tsv"), manifest);
  writeFileSync(join(dir, "structure", "topics.tsv"), `${topics}\n`);
  writeFileSync(join(dir, "structure", "subtopics.tsv"), `${subtopics}\n`);
  writeFileSync(join(dir, "structure", "folders.tsv"), `${folders}\n`);
  return dir;
}

function kjorCheck(dir) {
  return spawnSync("bash", [SCRIPT, "--check", dir], { encoding: "utf8" });
}

// Notatrad: id, subject, slug, title, description, file, folder_id, sort_order, lecture_key, theme_no,
// subtopic_id (primært undertema), subtopic_link_ids, content_json_file. Felt som ikke er oppgitt blir tomme.
function rad(...felt) {
  return [...felt, ...Array(13 - felt.length).fill("")].join("\t");
}

const gyldig = {
  "notes/tdt4120-a.html": "<h2>Første</h2><p>Tekst æøå.</p>",
  "notes/tdt4120-b.html": "<p>Andre.</p>",
};
const gyldigManifest = `${MANIFEST_HEADER}\n` +
  rad(A, "tdt4120", "a", "A", "Beskrivelse", "notes/tdt4120-a.html", "", "0", "", "") + "\n" +
  rad(B, "tdt4120", "b", "B", "Beskrivelse", "notes/tdt4120-b.html", "", "1", "", "") + "\n";

after(() => {
  for (const dir of dirs) rmSync(dir, { recursive: true, force: true });
});

test("et gyldig innholdslager passerer kontrollen og rører ikke databasen", () => {
  const dir = lagLager({ manifest: gyldigManifest, filer: gyldig });
  const res = kjorCheck(dir);
  assert.equal(res.status, 0, res.stderr);
  assert.match(res.stdout, /Gyldig innholdslager: 0 temaer, 0 undertemaer, 0 mapper, 2 notater/);
  assert.match(res.stdout, /Databasen er ikke rørt/);
});

test("feil overskrift i manifestet stopper kontrollen", () => {
  const dir = lagLager({ manifest: "subject\tslug\ttitle\tfile\n", filer: gyldig });
  const res = kjorCheck(dir);
  assert.equal(res.status, 1);
  assert.match(res.stderr, /Første linje i manifest.tsv/);
});

test("manglende strukturfil stoppes", () => {
  const dir = lagLager({ manifest: gyldigManifest, filer: gyldig });
  rmSync(join(dir, "structure", "folders.tsv"));
  const res = kjorCheck(dir);
  assert.equal(res.status, 1);
  assert.match(res.stderr, /Fant ikke structure\/folders.tsv/);
});

test("manglende fil stoppes", () => {
  const dir = lagLager({ manifest: gyldigManifest, filer: { "notes/tdt4120-a.html": "<p>a</p>" } });
  const res = kjorCheck(dir);
  assert.equal(res.status, 1);
  assert.match(res.stderr, /fant ikke filen notes\/tdt4120-b.html/);
});

test("ugyldig slug stoppes", () => {
  const manifest = `${MANIFEST_HEADER}\n${rad(A, "tdt4120", "Ugyldig slug", "A", "B", "notes/tdt4120-a.html", "", "0", "", "")}\n`;
  const res = kjorCheck(lagLager({ manifest, filer: gyldig }));
  assert.equal(res.status, 1);
  assert.match(res.stderr, /ugyldig slug/);
});

test("ugyldig id stoppes", () => {
  const manifest = `${MANIFEST_HEADER}\n${rad("ikke-en-id", "tdt4120", "a", "A", "B", "notes/tdt4120-a.html", "", "0", "", "")}\n`;
  const res = kjorCheck(lagLager({ manifest, filer: gyldig }));
  assert.equal(res.status, 1);
  assert.match(res.stderr, /ikke en gyldig id/);
});

test("samme id to ganger stoppes, også når slugene er ulike", () => {
  const manifest = `${MANIFEST_HEADER}\n` +
    rad(A, "tdt4120", "a", "A", "B", "notes/tdt4120-a.html", "", "0", "", "") + "\n" +
    rad(A, "tdt4120", "b", "B", "B", "notes/tdt4120-b.html", "", "1", "", "") + "\n";
  const res = kjorCheck(lagLager({ manifest, filer: gyldig }));
  assert.equal(res.status, 1);
  assert.match(res.stderr, /står to ganger/);
});

test("et notat som står to ganger stoppes", () => {
  const manifest = `${MANIFEST_HEADER}\n` +
    rad(A, "tdt4120", "a", "A", "B", "notes/tdt4120-a.html", "", "0", "", "") + "\n" +
    rad(B, "tdt4120", "a", "A", "B", "notes/tdt4120-a2.html", "", "1", "", "") + "\n";
  const res = kjorCheck(lagLager({ manifest, filer: { ...gyldig, "notes/tdt4120-a2.html": "<p>2</p>" } }));
  assert.equal(res.status, 1);
  assert.match(res.stderr, /står to ganger/);
});

test("filer utenfor notes/ stoppes", () => {
  const manifest = `${MANIFEST_HEADER}\n${rad(A, "tdt4120", "a", "A", "B", "evil.html", "", "0", "", "")}\n`;
  const res = kjorCheck(lagLager({ manifest, filer: { "evil.html": "<p>x</p>" } }));
  assert.equal(res.status, 1);
  assert.match(res.stderr, /må ligge i notes\//);
});

test("skilletegnet som publiseringen bruker, stoppes i innholdet", () => {
  const res = kjorCheck(lagLager({
    manifest: `${MANIFEST_HEADER}\n${rad(A, "tdt4120", "a", "A", "B", "notes/tdt4120-a.html", "", "0", "", "")}\n`,
    filer: { "notes/tdt4120-a.html": "<p>$teorem_body$</p>" },
  }));
  assert.equal(res.status, 1);
  assert.match(res.stderr, /skilletegnet/);
});

test("NUL-tegn i innholdet stoppes før noe skrives", () => {
  const res = kjorCheck(lagLager({
    manifest: `${MANIFEST_HEADER}\n${rad(A, "tdt4120", "a", "A", "B", "notes/tdt4120-a.html", "", "0", "", "")}\n`,
    filer: { "notes/tdt4120-a.html": "<p>a\u0000b</p>" },
  }));
  assert.equal(res.status, 1);
  assert.match(res.stderr, /NUL-tegn/);
});

test("CRLF i manifestet stoppes", () => {
  const res = kjorCheck(lagLager({ manifest: gyldigManifest.replace(/\n/g, "\r\n"), filer: gyldig }));
  assert.equal(res.status, 1);
  assert.match(res.stderr, /CRLF/);
});

test("en fil i notes/ som ikke står i manifestet, gir advarsel og publiseres ikke", () => {
  const dir = lagLager({ manifest: gyldigManifest, filer: gyldig, ekstra: ["notes/tdt4120-ekstra.html"] });
  const res = kjorCheck(dir);
  assert.equal(res.status, 0, res.stderr);
  assert.match(res.stderr, /tdt4120-ekstra.html står ikke i manifest.tsv/);
});

test("et tema, undertema, mapper og et notat i undertemaet passerer", () => {
  const manifest = `${MANIFEST_HEADER}\n` +
    rad(A, "tdt4120", "a", "A", "B", "notes/tdt4120-a.html", MAPPE, "0", "3", "1", UNDERTEMA) + "\n";
  const res = kjorCheck(lagLager({
    manifest,
    filer: { "notes/tdt4120-a.html": "<p>a</p>" },
    topics: `${TOPIC_HEADER}\n${TEMA}\ttdt4120\tTema\t0`,
    subtopics: `${SUBTOPIC_HEADER}\n${UNDERTEMA}\t${TEMA}\tUndertema\t0`,
    folders: `${FOLDER_HEADER}\n${MAPPE}\ttdt4120\tMappe\t${TEMA}\t\t0\t2\n${UNDERMAPPE}\ttdt4120\tUndermappe\t${TEMA}\t${MAPPE}\t1\t4`,
  }));
  assert.equal(res.status, 0, res.stderr);
  assert.match(res.stdout, /1 temaer, 1 undertemaer, 2 mapper, 1 notater/);
});

test("et primært undertema og lenker til undertemaer i et notat passerer", () => {
  const manifest = `${MANIFEST_HEADER}\n` +
    rad(A, "tdt4120", "a", "A", "B", "notes/tdt4120-a.html", "", "0", "", "", UNDERTEMA, UNDERTEMA) + "\n";
  const res = kjorCheck(lagLager({
    manifest,
    filer: { "notes/tdt4120-a.html": "<p>a</p>" },
    topics: `${TOPIC_HEADER}\n${TEMA}\ttdt4120\tTema\t0`,
    subtopics: `${SUBTOPIC_HEADER}\n${UNDERTEMA}\t${TEMA}\tUndertema\t0`,
  }));
  assert.equal(res.status, 0, res.stderr);
});

test("en lenke til et undertema som ikke finnes, stoppes", () => {
  const manifest = `${MANIFEST_HEADER}\n` +
    rad(A, "tdt4120", "a", "A", "B", "notes/tdt4120-a.html", "", "0", "", "", "", UKJENT) + "\n";
  const res = kjorCheck(lagLager({ manifest, filer: { "notes/tdt4120-a.html": "<p>a</p>" } }));
  assert.equal(res.status, 1);
  assert.match(res.stderr, /undertemaet .* finnes ikke/);
});

test("en mappe uten rekkefølge er gyldig, fordi note_folders.sort_order kan være tom", () => {
  const res = kjorCheck(lagLager({
    manifest: gyldigManifest,
    filer: gyldig,
    folders: `${FOLDER_HEADER}\n${MAPPE}\ttdt4120\tMappe\t\t\t\t0`,
  }));
  assert.equal(res.status, 0, res.stderr);
  assert.match(res.stdout, /1 mapper/);
});

test("et undertema som peker på et tema som ikke finnes, stoppes", () => {
  const res = kjorCheck(lagLager({
    manifest: gyldigManifest,
    filer: gyldig,
    subtopics: `${SUBTOPIC_HEADER}\n${UNDERTEMA}\t${UKJENT}\tUndertema\t0`,
  }));
  assert.equal(res.status, 1);
  assert.match(res.stderr, /finnes ikke i structure\/topics.tsv/);
});

test("en mappe med forelder som ikke finnes, stoppes", () => {
  const res = kjorCheck(lagLager({
    manifest: gyldigManifest,
    filer: gyldig,
    folders: `${FOLDER_HEADER}\n${MAPPE}\ttdt4120\tMappe\t\t${UKJENT}\t0\t2`,
  }));
  assert.equal(res.status, 1);
  assert.match(res.stderr, /forelderen .* finnes ikke/);
});

test("mapper som peker i en løkke, stoppes", () => {
  const res = kjorCheck(lagLager({
    manifest: gyldigManifest,
    filer: gyldig,
    folders: `${FOLDER_HEADER}\n${MAPPE}\ttdt4120\tA\t\t${UNDERMAPPE}\t0\t2\n${UNDERMAPPE}\ttdt4120\tB\t\t${MAPPE}\t1\t3`,
  }));
  assert.equal(res.status, 1);
  assert.match(res.stderr, /peker i en løkke/);
});

test("et notat i en mappe som ikke finnes, stoppes", () => {
  const manifest = `${MANIFEST_HEADER}\n${rad(A, "tdt4120", "a", "A", "B", "notes/tdt4120-a.html", UKJENT, "0", "", "")}\n`;
  const res = kjorCheck(lagLager({ manifest, filer: { "notes/tdt4120-a.html": "<p>a</p>" } }));
  assert.equal(res.status, 1);
  assert.match(res.stderr, /mappen .* finnes ikke/);
});

test("et notat med undertema som ikke finnes, stoppes", () => {
  const manifest = `${MANIFEST_HEADER}\n${rad(A, "tdt4120", "a", "A", "B", "notes/tdt4120-a.html", "", "0", "", "", UKJENT)}\n`;
  const res = kjorCheck(lagLager({ manifest, filer: { "notes/tdt4120-a.html": "<p>a</p>" } }));
  assert.equal(res.status, 1);
  assert.match(res.stderr, /undertemaet .* finnes ikke/);
});

test("forelesning uten tema, eller tema uten forelesning, stoppes", () => {
  const uten = `${MANIFEST_HEADER}\n${rad(A, "tdt4120", "a", "A", "B", "notes/tdt4120-a.html", "", "0", "13", "")}\n`;
  const res1 = kjorCheck(lagLager({ manifest: uten, filer: { "notes/tdt4120-a.html": "<p>a</p>" } }));
  assert.equal(res1.status, 1);
  assert.match(res1.stderr, /må være utfylt sammen/);

  const tema = `${MANIFEST_HEADER}\n${rad(A, "tdt4120", "a", "A", "B", "notes/tdt4120-a.html", "", "0", "", "2")}\n`;
  const res2 = kjorCheck(lagLager({ manifest: tema, filer: { "notes/tdt4120-a.html": "<p>a</p>" } }));
  assert.equal(res2.status, 1);
  assert.match(res2.stderr, /må være utfylt sammen/);
});

test("to notater på samme forelesning og tema stoppes", () => {
  const manifest = `${MANIFEST_HEADER}\n` +
    rad(A, "tdt4120", "a", "A", "B", "notes/tdt4120-a.html", "", "0", "13", "1") + "\n" +
    rad(B, "tdt4120", "b", "B", "B", "notes/tdt4120-b.html", "", "1", "13", "1") + "\n";
  const res = kjorCheck(lagLager({ manifest, filer: gyldig }));
  assert.equal(res.status, 1);
  assert.match(res.stderr, /brukes av to notater/);
});

test("skriptet kan kjøres med --workspace og --check uten å koble til en database", () => {
  const res = spawnSync("bash", [SCRIPT, "--workspace", "--check", lagLager({ manifest: gyldigManifest, filer: gyldig })], {
    encoding: "utf8",
  });
  assert.equal(res.status, 0, res.stderr);
  assert.match(res.stdout, /Databasen er ikke rørt/);
});

test("publisering stopper før databasen når innholdslageret ikke er et git-repo", () => {
  const dir = lagLager({ manifest: gyldigManifest, filer: gyldig });
  const res = spawnSync("bash", [SCRIPT, dir], { encoding: "utf8", env: { ...process.env, TEOREM_TEST_DIR: dir } });
  assert.equal(res.status, 1);
  assert.match(res.stderr, /må være et git-repo/);
});

test("publisering stopper når innholdslageret har endringer som ikke er committet", () => {
  const dir = lagLager({ manifest: gyldigManifest, filer: gyldig });
  const git = args => spawnSync("git", ["-C", dir, "-c", "user.name=test", "-c", "user.email=test@invalid", ...args], { encoding: "utf8" });
  assert.equal(git(["init", "-q"]).status, 0);
  assert.equal(git(["add", "-A"]).status, 0);
  assert.equal(git(["commit", "-q", "-m", "test"]).status, 0);
  writeFileSync(join(dir, "notes", "tdt4120-a.html"), "<p>endret</p>");
  const res = spawnSync("bash", [SCRIPT, dir], { encoding: "utf8", env: { ...process.env, TEOREM_TEST_DIR: dir } });
  assert.equal(res.status, 1);
  assert.match(res.stderr, /endringer som ikke er committet/);
});

test("et tomt notat og en tom beskrivelse er gyldige, fordi produksjon har slike notater", () => {
  const manifest = `${MANIFEST_HEADER}\n` +
    rad(A, "tdt4120", "a", "A", "", "notes/tdt4120-a.html", "", "0", "", "", "", "") + "\n";
  const res = kjorCheck(lagLager({ manifest, filer: { "notes/tdt4120-a.html": "" } }));
  assert.equal(res.status, 0, res.stderr);
});

test("en content_json-fil må være gyldig JSON og hete notes/*.json", () => {
  const manifest = `${MANIFEST_HEADER}\n` +
    rad(A, "tdt4120", "a", "A", "B", "notes/tdt4120-a.html", "", "0", "", "", "", "", "notes/tdt4120-a.json") + "\n";
  const ok = kjorCheck(lagLager({ manifest, filer: { "notes/tdt4120-a.html": "<p>a</p>", "notes/tdt4120-a.json": '{"a":1}' } }));
  assert.equal(ok.status, 0, ok.stderr);
  const ugyldig = kjorCheck(lagLager({ manifest, filer: { "notes/tdt4120-a.html": "<p>a</p>", "notes/tdt4120-a.json": "{ikke json" } }));
  assert.equal(ugyldig.status, 1);
  assert.match(ugyldig.stderr, /gyldig UTF-8-JSON/);
});

// Temaintroduksjoner: valgfri structure/topic_introductions.tsv med en tekstfil per tema.
const INTRO_HEADER = "topic_id\tfile";
const introTema = `${TOPIC_HEADER}\n${TEMA}\ttdt4120\tTema\t0`;

function kjorIntro({ rader, filer = {}, topics = introTema }) {
  return kjorCheck(lagLager({
    manifest: `${MANIFEST_HEADER}\n`,
    topics,
    filer: { "structure/topic_introductions.tsv": `${INTRO_HEADER}\n${rader}\n`, ...filer },
  }));
}

test("en temaintroduksjon for et eksisterende tema passerer kontrollen", () => {
  const res = kjorIntro({
    rader: `${TEMA}\tintroductions/${TEMA}.txt`,
    filer: { [`introductions/${TEMA}.txt`]: "Velkommen til temaet." },
  });
  assert.equal(res.status, 0, res.stderr);
  assert.match(res.stdout, /Gyldig innholdslager/);
});

test("uten structure/topic_introductions.tsv er temaintroduksjoner valgfritt", () => {
  const res = kjorCheck(lagLager({ manifest: `${MANIFEST_HEADER}\n`, topics: introTema }));
  assert.equal(res.status, 0, res.stderr);
});

test("en temaintroduksjon for et tema som ikke finnes, stoppes", () => {
  const res = kjorIntro({
    rader: `${UKJENT}\tintroductions/${UKJENT}.txt`,
    filer: { [`introductions/${UKJENT}.txt`]: "Tekst." },
  });
  assert.equal(res.status, 1);
  assert.match(res.stderr, /finnes ikke i structure\/topics.tsv/);
});

test("to introduksjoner for samme tema stoppes", () => {
  const res = kjorIntro({
    rader: `${TEMA}\tintroductions/a.txt\n${TEMA}\tintroductions/b.txt`,
    filer: { "introductions/a.txt": "a", "introductions/b.txt": "b" },
  });
  assert.equal(res.status, 1);
  assert.match(res.stderr, /flere introduksjoner/);
});

test("en fil utenfor introductions/ stoppes", () => {
  const res = kjorIntro({ rader: `${TEMA}\tnotes/intro.txt`, filer: { "notes/intro.txt": "Tekst." } });
  assert.equal(res.status, 1);
  assert.match(res.stderr, /ugyldig filnavn/);
});

test("en manglende introduksjonsfil stoppes", () => {
  const res = kjorIntro({ rader: `${TEMA}\tintroductions/mangler.txt` });
  assert.equal(res.status, 1);
  assert.match(res.stderr, /fant ikke introductions\/mangler.txt/);
});

test("en introduksjon over 3000 tegn stoppes", () => {
  const res = kjorIntro({
    rader: `${TEMA}\tintroductions/lang.txt`,
    filer: { "introductions/lang.txt": "x".repeat(3001) },
  });
  assert.equal(res.status, 1);
  assert.match(res.stderr, /lengre enn 3000 tegn/);
});

test("en introduksjon med skilletegnet for publisering stoppes", () => {
  const res = kjorIntro({
    rader: `${TEMA}\tintroductions/skille.txt`,
    filer: { "introductions/skille.txt": "tekst $teorem_v$ mer" },
  });
  assert.equal(res.status, 1);
  assert.match(res.stderr, /skilletegnet/);
});

test("en tom introduksjon er gyldig, fordi publisering ikke sletter den lagrede teksten", () => {
  const res = kjorIntro({
    rader: `${TEMA}\tintroductions/tom.txt`,
    filer: { "introductions/tom.txt": "" },
  });
  assert.equal(res.status, 0, res.stderr);
});

test("mellomrom og linjeskift i starten og slutten av en introduksjon er gyldig, fordi teksten bevares slik den er", () => {
  const res = kjorIntro({
    rader: `${TEMA}\tintroductions/mellomrom.txt`,
    filer: { "introductions/mellomrom.txt": "  Første linje.\nAndre linje.\n" },
  });
  assert.equal(res.status, 0, res.stderr);
});

test("en introduksjonsfil som ikke står i structure/topic_introductions.tsv, gir advarsel og publiseres ikke", () => {
  const res = kjorIntro({
    rader: `${TEMA}\tintroductions/a.txt`,
    filer: { "introductions/a.txt": "a", "introductions/gammel.txt": "gammel" },
  });
  assert.equal(res.status, 0, res.stderr);
  assert.match(res.stderr, /introductions\/gammel\.txt står ikke i structure\/topic_introductions\.tsv/);
});
