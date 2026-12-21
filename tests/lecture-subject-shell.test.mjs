// Checks for the shared lecture page (the subject shell for forelesninger).
// Source checks, like the other lecture tests: the lecture modules import CSS, which node cannot load.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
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

test("the forelesning page knows only the lecture apps listed in the subject configuration", async () => {
  const config = await read("services/subjects/subjectConfig.ts");
  const page = await read("pages/subjects/ForelesningerPage/ForelesningerPage.tsx");
  const configured = config.match(/lectureApp\?: ("[a-z0-9]+"(?: \| "[a-z0-9]+")*)/)?.[1];
  assert.ok(configured, "lectureApp type found");
  const apps = [...configured.matchAll(/"([a-z0-9]+)"/g)].map(([, id]) => id).sort();
  const keys = [...page.matchAll(/^\s+(tdt\d+): tdt\d+LectureApp,$/gm)].map(([, id]) => id).sort();
  assert.deepEqual(keys, apps);
  assert.doesNotMatch(page, /"tdt\d+"/, "the page names no course; the configuration and the module do");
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
