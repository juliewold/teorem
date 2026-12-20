// The subject page is the hub for a subject. Subpages get one back link, not a row of section tabs,
// and the learning resources share one header: the subject code above the resource name.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const read = path => readFile(new URL(`../src/${path}`, import.meta.url), "utf8");

test("subject subpages have a back link and no section tabs", async () => {
  const source = await read("components/subjects/SubjectNavigation/SubjectNavigation.tsx");
  assert.doesNotMatch(source, /Faginnhold/);
  assert.doesNotMatch(source, /label: "Studieplan"/);
  assert.doesNotMatch(source, /subject-navigation-divider/);
  assert.match(source, /className="subject-navigation-return"/);
});

test("the progress page goes back to the subject page, which links to it", async () => {
  const [parent, page] = await Promise.all([
    read("services/subjects/subjectParent.ts"),
    read("pages/subjects/SubjectPage/SubjectPage.tsx"),
  ]);
  assert.doesNotMatch(parent, /\["fremdrift"/);
  assert.match(parent, /return parent\("", "Fagsiden"\);\n}/);
  assert.match(page, /to=\{link\("fremdrift"\)\}/);
  // «Studieplan og bøker» is opened from the progress page, so it goes back there under the page's name.
  assert.match(parent, /case "studieplan": return parent\("\/fremdrift", "Fremdrift"\);/);
});

test("the learning resources use the shared subject page header", async () => {
  const pages = {
    "pages/flashcards/FlashcardsPage/FlashcardsPage.tsx": "Flashcards",
    "pages/exams/ExamsPage/ExamsPage.tsx": "Tidligere eksamener",
    "pages/videos/VideosPage/VideosPage.tsx": "Videoer",
    "pages/pdfs/PdfsPage/PdfsPage.tsx": "Forelesningsnotater",
    "pages/notes/NotesPage/NotesPage.tsx": "Notater",
    "pages/study/PracticePage/PracticePage.tsx": "Oppgaver",
    "pages/study/StudyPlanPage/StudyPlanPage.tsx": "Studieplan og bøker",
  };
  for (const [path, title] of Object.entries(pages)) {
    const source = await read(path);
    assert.match(source, new RegExp(`<SubjectPageHeader subjectId=\\{[^}]+\\} title="${title}"`), path);
    assert.doesNotMatch(source, /<h1>\{subjectId\?\.toUpperCase\(\)\}<\/h1>/, path);
  }
});

test("the lecture overview row has no frame of its own", async () => {
  const css = await read("components/lecture/LectureSidebar/LectureSidebar.css");
  const rule = css.match(/\.fl-root \.lec-overview \{[^}]*\}/)?.[0] ?? "";
  assert.ok(rule, "the overview rule exists");
  assert.doesNotMatch(rule, /border:/);
});
