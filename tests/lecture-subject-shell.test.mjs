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
  assert.match(shell, /useLectureTopicProgress\(userId, lecture\.key, subjectId\)/);
});

test("each lecture module saves progress under its own subject", async () => {
  const routes = {
    tdt4120: await read("data/tdt4120-forelesninger/routes.ts"),
    tdt4160: await read("data/tdt4160-forelesninger/routes.ts"),
  };
  for (const [subject, source] of Object.entries(routes)) {
    assert.match(source, new RegExp(`export const SUBJECT_ID = "${subject}"`), `${subject} routes`);
  }
  for (const subject of Object.keys(routes)) {
    const forside = await read(`data/${subject}-forelesninger/forside-oppstart.tsx`);
    assert.match(forside, /subjectId=\{SUBJECT_ID\}/, `${subject} passes its subject to the shared page`);
    assert.doesNotMatch(forside, /PROGRESS_SUBJECT|DEFAULT_LECTURE_SUBJECT_ID/, `${subject} has no second subject constant`);
  }
});

test("the forelesning page finds each subject's module by folder and names no course", async () => {
  const registry = await read("services/subjects/lectureApps.ts");
  assert.match(registry, /import\.meta\.glob[^;]*data\/\*-forelesninger\/lectureApp\.tsx/, "page modules are found by folder");
  assert.match(registry, /import\.meta\.glob[^;]*data\/\*-forelesninger\/pensum\.ts/, "pensum modules are found by folder");
  const page = await read("pages/subjects/ForelesningerPage/ForelesningerPage.tsx");
  assert.match(page, /loadLectureApp\(subjectId\)/, "the page loads the module of its subject");
  assert.doesNotMatch(page, /data\/tdt\d+-forelesninger\/(lectureApp|pensum|forside-oppstart)/, "the page imports no lecture module");
  assert.doesNotMatch(page, /"tdt\d+"/, "the page names no course");
});

test("every lecture module folder has its page, lecture list and shared forside", () => {
  const dataDir = new URL("../src/data/", import.meta.url);
  const modules = readdirSync(dataDir).filter((name) => name.endsWith("-forelesninger"));
  assert.ok(modules.length >= 2, "the lecture modules are found");
  for (const dir of modules) {
    for (const file of ["lectureApp.tsx", "pensum.ts", "outline.ts", "forside-oppstart.tsx"]) {
      assert.ok(existsSync(new URL(`${dir}/${file}`, dataDir)), `${dir}/${file} exists`);
    }
  }
});

test("the lecture modules share the page, navigation and header instead of copying them", async () => {
  for (const subject of ["tdt4120", "tdt4160"]) {
    const forside = await read(`data/${subject}-forelesninger/forside-oppstart.tsx`);
    assert.match(forside, /from "\.\.\/\.\.\/components\/lecture\/LectureTopicPage\/LectureTopicPage"/, subject);
    assert.match(forside, /<LectureHomeHeader/, `${subject} uses the shared home header`);
    assert.doesNotMatch(forside, /useLectureSidebarOpen|useLectureTopicProgress|LectureLayout|LectureSidebar/, `${subject} copies the page shell`);
    assert.doesNotMatch(forside, /\.\/temaNavigasjon|tdt4120-forelesninger\/temaNavigasjon/, `${subject} imports navigation from the shared folder`);
  }
});

test("the moved tema helpers have one home, and no module imports the old path", async () => {
  const shared = await read("components/lecture/LectureTopicPage/temaNavigasjon.ts");
  assert.match(shared, /export function temaIndex/);
  assert.match(shared, /export function progressKey/);
  const importers = [
    "data/tdt4120-forelesninger/pensumoppsummering.tsx",
    "data/tdt4120-forelesninger/oversikt.tsx",
    "data/tdt4120-forelesninger/forside-oppstart.tsx",
  ];
  for (const file of importers) {
    assert.doesNotMatch(await read(file), /\.\/temaNavigasjon"/, `${file} still imports the old path`);
  }
});

test("the shared page keeps the subject's ?fra= origin in the sidebar links", async () => {
  const shell = await read("components/lecture/LectureTopicPage/LectureTopicPage.tsx");
  assert.match(shell, /href: item\.href \+ search/);
});
