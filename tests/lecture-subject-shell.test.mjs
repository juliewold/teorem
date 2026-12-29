// Checks for the shared lecture page (the subject shell for forelesninger).
// Source checks, like the other lecture tests: the lecture modules import CSS, which node cannot load.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { existsSync, readdirSync } from "node:fs";
import { test } from "node:test";

const read = (path) => readFile(new URL(`../src/${path}`, import.meta.url), "utf8");

test("the shared lecture page takes the subject from its caller and has no default", async () => {
  const shell = await read("components/lecture/LectureTopicPage/LectureTopicPage.tsx");
  assert.match(shell, /subjectId: string;/, "subjectId must be a required prop");
  assert.doesNotMatch(shell, /subjectId\s*=\s*"/, "no default subject");
  // A lecture saves under its progress key, which is the lecture key unless the lecture sets its own (see defineLecture).
  assert.match(shell, /useLectureTopicProgress\(userId, lecture\.progressLectureKey \?\? lecture\.key, subjectId\)/);
});

test("each lecture module saves progress under its own subject", async () => {
  const routes = {
    tdt4120: await read("subjects/tdt4120/lectures/routes.ts"),
    tdt4160: await read("subjects/tdt4160/lectures/routes.ts"),
  };
  for (const [subject, source] of Object.entries(routes)) {
    assert.match(source, new RegExp(`export const SUBJECT_ID = "${subject}"`), `${subject} routes`);
  }
  for (const subject of Object.keys(routes)) {
    const forside = await read(`subjects/${subject}/lectures/forside-oppstart.tsx`);
    assert.match(forside, /subjectId=\{SUBJECT_ID\}/, `${subject} passes its subject to the shared page`);
    assert.doesNotMatch(forside, /PROGRESS_SUBJECT|DEFAULT_LECTURE_SUBJECT_ID/, `${subject} has no second subject constant`);
  }
});

test("the forelesning page finds each subject's module in the registry and names no course", async () => {
  const registry = await read("services/subjects/lectureApps.ts");
  assert.match(registry, /subjectModule\(subjectId\)\?\.lectures\?\.app/, "page modules come from the subject module");
  assert.match(registry, /subjectModule\(subjectId\)\?\.lectures\?\.pensum/, "pensum modules come from the subject module");
  const page = await read("pages/subjects/ForelesningerPage/ForelesningerPage.tsx");
  assert.match(page, /loadLectureApp\(subjectId\)/, "the page loads the module of its subject");
  assert.doesNotMatch(page, /subjects\/tdt\d+\/lectures\/(lectureApp|pensum|forside-oppstart)/, "the page imports no lecture module");
  assert.doesNotMatch(page, /"tdt\d+"/, "the page names no course");
});

test("every lecture module folder has an outline for the table of contents, or lists its lectures in lectureList.ts", () => {
  const subjectsDir = new URL("../src/subjects/", import.meta.url);
  const modules = readdirSync(subjectsDir).filter((name) => existsSync(new URL(`${name}/lectures/`, subjectsDir)));
  assert.ok(modules.length >= 2, "the lecture modules are found");
  for (const dir of modules) {
    const hasOutline = existsSync(new URL(`${dir}/lectures/outline.ts`, subjectsDir));
    const listsLectures = existsSync(new URL(`${dir}/lectures/lectureList.ts`, subjectsDir));
    assert.ok(hasOutline || listsLectures, `${dir} has lectures/outline.ts or lectures/lectureList.ts`);
  }
});

test("TDT4109 uses the shared lecture module, and has no page or pensum of its own", () => {
  const subjectsDir = new URL("../src/subjects/tdt4109/", import.meta.url);
  for (const file of ["lectures/lectureApp.tsx", "lectures/pensum.ts", "lectures/forside-oppstart.tsx", "lectures/lectureIndex.ts", "lectures/course.ts", "lectures/innhold.ts", "lectures/laeringsmal.ts", "lectures/outline.ts", "lectures/legacy/LegacyLecture.tsx"]) {
    assert.ok(!existsSync(new URL(file, subjectsDir)), `tdt4109/${file} is replaced by the shared module`);
  }
});

test("the lecture modules share the page, navigation and header instead of copying them", async () => {
  for (const subject of ["tdt4120", "tdt4160"]) {
    const forside = await read(`subjects/${subject}/lectures/forside-oppstart.tsx`);
    assert.match(forside, /from "\.\.\/\.\.\/\.\.\/components\/lecture\/LectureTopicPage\/LectureTopicPage"/, subject);
    assert.match(forside, /<LectureHomeHeader/, `${subject} uses the shared home header`);
    assert.doesNotMatch(forside, /useLectureSidebarOpen|useLectureTopicProgress|LectureLayout|LectureSidebar/, `${subject} copies the page shell`);
    assert.doesNotMatch(forside, /\.\/temaNavigasjon|tdt4120\/lectures\/temaNavigasjon/, `${subject} imports navigation from the shared folder`);
  }
});

test("the moved tema helpers have one home, and no module imports the old path", async () => {
  const shared = await read("components/lecture/LectureTopicPage/temaNavigasjon.ts");
  assert.match(shared, /export function temaIndex/);
  assert.match(shared, /export function progressKey/);
  const importers = [
    "subjects/tdt4120/lectures/pensumoppsummering.tsx",
    "subjects/tdt4120/lectures/oversikt.tsx",
    "subjects/tdt4120/lectures/forside-oppstart.tsx",
  ];
  for (const file of importers) {
    assert.doesNotMatch(await read(file), /\.\/temaNavigasjon"/, `${file} still imports the old path`);
  }
});

test("the shared page keeps the subject's ?fra= origin in the sidebar links", async () => {
  const shell = await read("components/lecture/LectureTopicPage/LectureTopicPage.tsx");
  assert.match(shell, /href: item\.href \+ search/);
});
