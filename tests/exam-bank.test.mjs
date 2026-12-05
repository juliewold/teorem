import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const load = async (path, rewrite = code => code) => {
  const source = await readFile(`src/${path}.ts`, "utf8");
  const code = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  return `data:text/javascript;base64,${Buffer.from(rewrite(code)).toString("base64")}`;
};

const progressModule = await load("services/study/flashcardProgressStats");
const { buildExamBank, countExamLevels, examCardId } = await import(await load(
  "data/tdt4120-forelesninger/eksamen/examBankData",
  code => code.replace("../../../services/study/flashcardProgressStats", progressModule),
));
const { examBankStorage } = await import(await load("data/tdt4120-forelesninger/eksamen/examBankSession"));
const { orderFlashcardsForPractice } = await import(await load("services/study/flashcardPracticeOrder"));

const task = (id, oppg, extra = {}) => ({ id, oppg, year: 2024, term: "9. desember 2024", lecture: "2b", theme: 1, title: id, ...extra });
const lectures = {
  "2b": { no: "2b", title: "Reduksjoner", themes: [{ id: 1, title: "Reduksjoner" }] },
  "9": { no: 9, title: "Spenntrær", themes: [{ id: 1, title: "Kruskal" }] },
};

test("exam periods coalesce across date spellings and retain original part numbers", () => {
  const data = buildExamBank([
    task("e24d-3", 3),
    task("e24d-1b", 1, { term: "desember 2024" }),
    task("e24d-1a", 1),
    task("e24a-1", 1, { term: "august 2024" }),
    task("e25a-4", 4, { year: 2025, term: "august 2025" }),
    task("o2b-1", 1, { practice: true }),
  ], lectures);
  assert.deepEqual(data.exams.map(set => set.id), ["2025-8", "2024-12", "2024-8"]);
  assert.deepEqual(data.exams[1].cards.map(card => card.oppg), ["1a", "1b", "3"]);
  assert.equal(data.exams[1].coverage, "partial");
  assert.equal(data.exams[2].coverage, "unknown");
  assert.equal(data.all.length, 5);
  assert.ok(data.byId.has("o2b-1"), "legacy exercise links are available");
});

test("contiguous numbers require a verified final question to mark coverage complete", () => {
  const source = { finalQuestionId: "e24d-2" };
  const first = task("e24d-1", 1, { source });
  const last = task("e24d-2", 2, { source });
  assert.equal(buildExamBank([first, last], lectures).exams[0].coverage, "complete");
  assert.equal(buildExamBank([first], lectures).exams[0].coverage, "partial");
});

test("alias cards share mastery and conflicting legacy IDs remain distinct", () => {
  const august = { term: "august 2024" };
  const first = task("e24a-18", 18, august);
  const alias = task("e24a-ab", 18, { ...august, lecture: 9 });
  const stack = task("e24d-5", 5);
  const kruskal = task("e24d-5", 5, { lecture: 9 });
  const data = buildExamBank([first, alias, stack, kruskal], lectures);
  const progress = new Map([["e24a-18", { level: "green" }]]);
  assert.equal(examCardId(alias), examCardId(first));
  assert.notEqual(examCardId(stack), examCardId(kruskal));
  assert.deepEqual(data.exams[0].cards.map(card => card.oppg), ["1", "5"]);
  assert.equal(data.all.length, 3);
  for (const lecture of data.lectures) assert.equal(countExamLevels(lecture.themes[0].cards, progress).green, 1);
  assert.equal(countExamLevels(data.exams[1].cards, progress).green, 1);
});

test("saved order and position survive a rating change and are scoped to the user", () => {
  const items = new Map();
  const storage = { getItem: key => items.get(key), setItem: (key, value) => items.set(key, value) };
  const owner = examBankStorage(storage, "owner");
  const other = examBankStorage(storage, "other");
  const cards = [task("e24d-1", 1), task("e24d-2", 2)];
  const levels = new Map([[cards[1].id, { level: "red" }]]);
  const ids = orderFlashcardsForPractice(cards, levels, "all", "practice", card => card.oppg).map(card => card.id);
  levels.set(cards[1].id, { level: "green" });
  owner.saveSession("session", { title: "Tema", ids, current: ids[1] });
  owner.setLatest("session");
  owner.saveExamPosition("2024-12", "e24d-2");
  owner.saveOverview("tema", { open: ["2b"], top: 440 });
  const reopened = examBankStorage(storage, "owner");
  assert.deepEqual(reopened.session(reopened.latest()), { title: "Tema", ids: ["e24d-2", "e24d-1"], current: "e24d-1" });
  assert.deepEqual(reopened.overview("tema"), { open: ["2b"], top: 440 });
  assert.equal(reopened.examPosition("2024-12"), "e24d-2");
  assert.equal(other.examPosition("2024-12"), undefined);
  reopened.saveExamPosition("2024-12", null);
  assert.equal(reopened.examPosition("2024-12"), undefined);
  assert.equal(other.session("session"), undefined);
  assert.equal(other.latest(), undefined);
  assert.deepEqual(other.overview("tema"), { open: [], top: 0 });
});


test("support tasks are available by ID and excluded from ordinary sessions", () => {
  const support = task("e24d-3", 3, { support: true });
  const ordinary = task("e24d-1", 1, { lecture: 9 });
  const supportLecture = { ...lectures["2b"], title: "Reduksjoner (støttestoff)" };
  const bank = buildExamBank([support, ordinary], { ...lectures, "2b": supportLecture });
  assert.deepEqual(bank.all.map(card => card.id), [ordinary.id]);
  assert.deepEqual(bank.exams[0].cards.map(card => card.id), [ordinary.id]);
  assert.deepEqual(bank.lectures.map(lecture => lecture.id), ["9"]);
  assert.equal(bank.byId.get(support.id).card, support);
  assert.equal(bank.exams[0].coverage, "curriculum");
});
