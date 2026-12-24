// Regresjonstester for temanavigasjonen i TDT4120-forelesningene.
// Adressen /f<forelesning>/<tema-ID> må slå opp tema etter ID, ikke etter posisjon. Forelesning 10 har DAG (ID 3) og
// Bellman-Ford (ID 4) i lysarkenes rekkefølge, og forelesning 2b har temaene 1–5 i rekkefølge.

import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const dataDir = new URL("../src/subjects/tdt4120/lectures/", import.meta.url);

async function loadTsModule(relativePath) {
  const source = await readFile(new URL(relativePath, dataDir), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  });
  return import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));
}

async function readSource(relativePath) {
  return readFile(new URL(relativePath, dataDir), "utf8");
}

// Temaene i en forelesningsfil, i den rekkefølgen de står i listen. Bare temaer med tittel (ikke `themes:`-treet).
function parseThemes(source) {
  const themes = [];
  // Temaer skrives enten på egen linje (`      id: 1, title: …`) eller inline (`{ id: 4, title: … }`). `numbered: false` kan stå mellom.
  const pattern = /(?:^|[{\s])id: (\d+), (?:progressId: (\d+), )?(?:numbered: false, )?title: "([^"]+)"/gm;
  for (const match of source.matchAll(pattern)) {
    themes.push({
      id: Number(match[1]),
      ...(match[2] !== undefined ? { progressId: Number(match[2]) } : {}),
      title: match[3],
    });
  }
  return themes;
}

const { temaIndex, progressKey } = await loadTsModule("../../../components/lecture/LectureTopicPage/temaNavigasjon.ts");

test("temaIndex finds a theme by id, not by its position in the list", () => {
  // Lenge lå forelesning 10 med ID-ene 1, 2, 4, 3, 5 …: ID 3 står på posisjon 4 (indeks 3), ikke på indeks 2.
  const themes = [1, 2, 4, 3, 5].map(id => ({ id }));
  assert.equal(temaIndex(themes, 3), 3);
  assert.equal(temaIndex(themes, 4), 2);
  assert.equal(temaIndex(themes, 0), -1);
  assert.equal(temaIndex(themes, 9), -1);
});

test("progressKey uses progressId when set, otherwise the theme id", () => {
  assert.equal(progressKey({ id: 3, progressId: 4 }), "4");
  assert.equal(progressKey({ id: 4, progressId: 3 }), "3");
  assert.equal(progressKey({ id: 5 }), "5");
});

test("forelesning 2b: ids 1-5 in order, and every direct URL finds its own theme", async () => {
  const themes = parseThemes(await readSource("forelesning-02b/lec2b.tsx"));
  assert.deepEqual(themes.map(t => t.id), [1, 2, 3, 4, 5]);
  assert.deepEqual(
    themes.map(t => t.title),
    ["Problemtyper", "Reduksjoner", "Dekomponering", "Øving 2b", "Eksamensrepetisjon"],
  );
  for (const tema of themes) {
    assert.equal(themes[temaIndex(themes, tema.id)].title, tema.title, `/f2b/${tema.id}`);
  }
  assert.equal(temaIndex(themes, 6), -1, "/f2b/6 finnes ikke og skal gi oversiktssiden");
});

test("forelesning 10: slide order, ids and stored progress keys", async () => {
  const themes = parseThemes(await readSource("forelesning-10/lec10.tsx"));
  assert.deepEqual(
    themes.map(t => t.title),
    [
      "Problemet og korteste-vei-tre",
      "RELAX",
      "DAG-Shortest-Paths",
      "Bellman-Ford",
      "Dijkstras algoritme",
      "Sammenligning",
      "Øving 10",
      "Eksamensrepetisjon",
    ],
    "rekkefølgen skal være lysarkenes (agendaen på lysark 21)",
  );
  // Nummeret i visningen er tema-ID-en, og den skal være 1, 2, 3 … i rekkefølge.
  assert.deepEqual(themes.map(t => t.id), [1, 2, 3, 4, 5, 6, 7, 8]);

  const byTitle = Object.fromEntries(themes.map(t => [t.title, t]));
  // Progresjonen er lagret under de gamle nøklene: DAG under 4, Bellman-Ford under 3.
  assert.equal(progressKey(byTitle["DAG-Shortest-Paths"]), "4");
  assert.equal(progressKey(byTitle["Bellman-Ford"]), "3");
  for (const title of ["Problemet og korteste-vei-tre", "RELAX", "Dijkstras algoritme", "Sammenligning"]) {
    assert.equal(progressKey(byTitle[title]), String(byTitle[title].id), title);
  }
  // Nøklene skal være unike innen forelesningen.
  const keys = themes.map(progressKey);
  assert.equal(new Set(keys).size, keys.length);
});

test("forelesning 10: learning goals point to the theme with the same title", async () => {
  const themes = parseThemes(await readSource("forelesning-10/lec10.tsx"));
  const titleOf = id => themes.find(t => t.id === id)?.title;
  const goalsSource = await readSource("laeringsmal.ts");
  const goals = {};
  for (const match of goalsSource.matchAll(/\{ kode: "(J\d+)", tekst: "([^"]*)"[^}]*temaer: \[([\d, ]+)\]/g)) {
    goals[match[1]] = { tekst: match[2], temaer: match[3].split(",").map(s => Number(s.trim())) };
  }
  assert.deepEqual(goals.J8.temaer, [4]);
  assert.equal(titleOf(goals.J8.temaer[0]), "Bellman-Ford");
  for (const kode of ["J9", "J10"]) {
    assert.deepEqual(goals[kode].temaer, [3], kode);
    assert.equal(titleOf(goals[kode].temaer[0]), "DAG-Shortest-Paths", kode);
  }
  for (const [kode, goal] of Object.entries(goals)) {
    for (const id of goal.temaer) {
      assert.ok(titleOf(id), `${kode} peker på et tema som ikke finnes: ${id}`);
    }
  }
});

test("forelesning 10: exam cards for Bellman-Ford point to the Bellman-Ford theme", async () => {
  const themes = parseThemes(await readSource("forelesning-10/lec10.tsx"));
  const titleOf = id => themes.find(t => t.id === id)?.title;
  const cardsSource = await readSource("../exams/lec10-kort.tsx");
  const cards = {};
  for (const match of cardsSource.matchAll(/id: "([^"]+)", (?:origin: \{[^}]*\}, )?lecture: 10, theme: (\d+)/g)) {
    cards[match[1]] = Number(match[2]);
  }
  for (const id of ["e22d-10", "e17d-1e", "e25d-16"]) {
    assert.ok(id in cards, `fant ikke kortet ${id}`);
    assert.equal(titleOf(cards[id]), "Bellman-Ford", id);
  }
  for (const [id, theme] of Object.entries(cards)) {
    assert.ok(titleOf(theme), `${id} peker på et tema som ikke finnes: ${theme}`);
  }
});

test("every lecture has unique theme ids, and unique progress keys", async () => {
  const folders = (await readdir(dataDir, { withFileTypes: true }))
    .filter(entry => entry.isDirectory() && entry.name.startsWith("forelesning-"))
    .map(entry => entry.name);
  let checked = 0;
  for (const folder of folders) {
    const files = (await readdir(new URL(folder + "/", dataDir))).filter(name => name.endsWith(".tsx"));
    for (const file of files) {
      const themes = parseThemes(await readSource(`${folder}/${file}`));
      if (themes.length === 0) continue;
      checked += 1;
      const ids = themes.map(t => t.id);
      assert.equal(new Set(ids).size, ids.length, `${folder}/${file}: dupliserte tema-ID-er`);
      assert.ok(ids.every(id => Number.isInteger(id) && id >= 1), `${folder}/${file}: ugyldig tema-ID`);
      const keys = themes.map(progressKey);
      assert.equal(new Set(keys).size, keys.length, `${folder}/${file}: dupliserte progresjonsnøkler`);
    }
  }
  assert.ok(checked >= 10, `fant bare ${checked} forelesningsfiler med temaer`);
});

test("the lecture page resolves theme links by id, not by position", async () => {
  // The shared lecture page owns the lookup for every subject.
  const source = await readFile(new URL("../src/components/lecture/LectureTopicPage/LectureTopicPage.tsx", import.meta.url), "utf8");
  assert.match(source, /temaIndex\(themes, theme\)/);
  assert.doesNotMatch(source, /Math\.min\(theme, T\.length\)/, "posisjonsoppslaget må ikke komme tilbake");
  assert.match(source, /progressKey\(cur\)/);
});
