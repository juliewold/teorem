// Regression tests for saved progress: a slow or failed load, two devices, fast clicks and a change of user must never
// overwrite or lose what is stored. Runs the real components, hooks and services against an in-memory database.
import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { act, button, click, gate, h, page, render, unmount, wait } from "./fixtures/react-harness.mjs";
import { db } from "./fixtures/memory-supabase.mjs";

const { ResourceProgress } = await import("../src/components/progress/ResourceProgress/ResourceProgress.tsx");
const { useBookProgress } = await import("../src/hooks/useBookProgress.ts");

const ann = { id: "ann" };
const failure = { message: "Testfeil" };
const row = (item_id, completed, rating, user_id = "ann") => ({ user_id, item_id, item_type: "resource", completed, rating });
const stored = (id, user = "ann") => db.tables.progress.find(item => item.item_id === id && item.user_id === user);
const checkbox = () => page().querySelector("input[type=checkbox]");
const star = (value) => button(`Vurder forståelse ${value} av 5`);
const pagesOf = (book, user = "ann") => db.tables.book_progress.find(item => item.book_id === book && item.user_id === user)?.checked_pages;

function Book({ slug }) {
  const { checkedPages, togglePage } = useBookProgress(slug);
  return h("div", null, h("output", null, checkedPages.join(",")),
    [1, 2, 3, 4].map(number => h("button", { key: number, onClick: () => togglePage(number) }, String(number))));
}

const originalError = console.error;
beforeEach(() => { db.reset(); console.error = () => {}; });
afterEach(async () => { await unmount(); console.error = originalError; });

test("resource: a failed load never lets a click reset the stored rating", async () => {
  db.reset({ progress: [row("note-1", false, 4)] });
  db.intercept = async ({ op }) => op === "select" ? failure : undefined;
  await render(h(ResourceProgress, { resourceId: "note-1" }), ann);
  await wait();
  if (checkbox()) await click(checkbox());
  await wait();
  assert.equal(stored("note-1").rating, 4);
});

test("resource: another resource's values are never saved while the new one loads", async () => {
  db.reset({ progress: [row("note-1", true, 1), row("note-2", false, 5)] });
  await render(h(ResourceProgress, { resourceId: "note-1" }), ann);
  await wait();
  const slow = gate();
  db.intercept = async ({ op }) => { if (op === "select") await slow.promise; };
  await render(h(ResourceProgress, { resourceId: "note-2" }), ann);
  if (checkbox()) await click(checkbox());
  await slow.open();
  assert.equal(stored("note-2").rating, 5);
});

test("resource: marking as read keeps a rating given on another device", async () => {
  db.reset({ progress: [row("note-1", false, 0)] });
  await render(h(ResourceProgress, { resourceId: "note-1" }), ann);
  await wait();
  stored("note-1").rating = 5;
  await click(checkbox());
  await wait();
  assert.deepEqual([stored("note-1").completed, stored("note-1").rating], [true, 5]);
});

test("resource: with fast clicks the last choice is the one stored", async () => {
  db.reset({ progress: [row("note-1", false, 0)] });
  await render(h(ResourceProgress, { resourceId: "note-1" }), ann);
  await wait();
  const delays = [40, 5, 5];
  db.intercept = async ({ op }) => { if (op !== "select") await new Promise(resolve => setTimeout(resolve, delays.shift() ?? 0)); };
  for (const value of [2, 3, 4]) await click(star(value));
  await wait(120);
  assert.equal(stored("note-1").rating, 4);
  assert.equal(page().querySelectorAll(".star-4").length, 4);
});

test("book: a click after a failed load keeps the pages that are stored", async () => {
  db.reset({ book_progress: [{ user_id: "ann", book_id: "a", checked_pages: [1, 2, 3] }] });
  db.intercept = async ({ op }) => op === "select" ? failure : undefined;
  await render(h(Book, { slug: "a" }), ann);
  await wait();
  await click(button("4"));
  await wait();
  assert.ok([1, 2, 3].every(number => pagesOf("a").includes(number)), `stored: ${pagesOf("a")}`);
});

test("book: a click while another book loads keeps the pages of both books", async () => {
  db.reset({ book_progress: [
    { user_id: "ann", book_id: "a", checked_pages: [1] },
    { user_id: "ann", book_id: "b", checked_pages: [2, 3] },
  ] });
  await render(h(Book, { slug: "a" }), ann);
  await wait();
  const slow = gate();
  db.intercept = async ({ op }) => { if (op === "select") await slow.promise; };
  await render(h(Book, { slug: "b" }), ann);
  await click(button("4"));
  await slow.open();
  assert.deepEqual(pagesOf("a"), [1]);
  assert.ok([2, 3].every(number => pagesOf("b").includes(number)), `stored: ${pagesOf("b")}`);
});

test("book: pages read on two devices are both kept", async () => {
  db.reset({ book_progress: [{ user_id: "ann", book_id: "a", checked_pages: [1] }] });
  await render(h(Book, { slug: "a" }), ann);
  await wait();
  db.tables.book_progress[0].checked_pages = [1, 2];
  await click(button("3"));
  await wait();
  assert.deepEqual([...pagesOf("a")].sort(), [1, 2, 3]);
});

test("resource: a failed load is shown as an error, not as nothing done, and can be tried again", async () => {
  db.reset({ progress: [row("note-1", true, 4)] });
  db.intercept = async () => failure;
  await render(h(ResourceProgress, { resourceId: "note-1" }), ann);
  await wait();
  assert.equal(checkbox(), null);
  assert.match(page().querySelector("[role=alert]").textContent, /Kunne ikke hente fremdriften/);
  db.intercept = async () => undefined;
  await click(button("Prøv igjen"));
  await wait();
  assert.equal(checkbox().checked, true);
});

test("resource: a failed save puts back only that value and says so", async () => {
  db.reset({ progress: [row("note-1", false, 2)] });
  await render(h(ResourceProgress, { resourceId: "note-1" }), ann);
  await wait();
  db.intercept = async ({ op, payload }) => op !== "select" && "rating" in payload ? failure : undefined;
  await click(checkbox());
  await click(star(5));
  await wait();
  assert.equal(checkbox().checked, true);
  assert.equal(page().querySelectorAll(".star-2").length, 2);
  assert.match(page().querySelector("[role=alert]").textContent, /Kunne ikke lagre/);
  assert.deepEqual([stored("note-1").completed, stored("note-1").rating], [true, 2]);
});

test("resource: a refreshed sign-in for the same user does not load again", async () => {
  db.reset({ progress: [row("note-1", false, 2)] });
  await render(h(ResourceProgress, { resourceId: "note-1" }), ann);
  await wait();
  const requests = db.log.length;
  await render(h(ResourceProgress, { resourceId: "note-1" }), { id: "ann" });
  await wait();
  assert.equal(db.log.length, requests);
});

test("resource: after a change of user, neither values nor saves cross over", async () => {
  db.reset({ progress: [row("note-1", true, 5), row("note-1", false, 1, "ben")] });
  await render(h(ResourceProgress, { resourceId: "note-1" }), ann);
  await wait();
  const slow = gate();
  db.intercept = async ({ op }) => { if (op === "select") await slow.promise; };
  await render(h(ResourceProgress, { resourceId: "note-1" }), { id: "ben" });
  assert.equal(checkbox(), null);
  await slow.open();
  assert.equal(checkbox().checked, false);
  await click(checkbox());
  await wait();
  assert.deepEqual([stored("note-1").completed, stored("note-1").rating], [true, 5]);
  assert.deepEqual([stored("note-1", "ben").completed, stored("note-1", "ben").rating], [true, 1]);
});

test("book: many fast clicks are all saved, and a double click ends where it started", async () => {
  db.reset({ book_progress: [{ user_id: "ann", book_id: "a", checked_pages: [] }] });
  await render(h(Book, { slug: "a" }), ann);
  await wait();
  const delays = [15, 3, 9, 1];
  db.intercept = async () => { await new Promise(resolve => setTimeout(resolve, delays[db.log.length % 4])); };
  for (const name of ["1", "2", "3", "4", "4"]) await click(button(name));
  await wait(300);
  assert.deepEqual([...pagesOf("a")].sort(), [1, 2, 3]);
  assert.deepEqual(page().querySelector("output").textContent.split(",").sort(), ["1", "2", "3"]);
});

test("book: the first page creates the list, and the last page removed leaves it empty", async () => {
  db.reset({ book_progress: [] });
  await render(h(Book, { slug: "a" }), ann);
  await wait();
  await click(button("2"));
  await wait();
  assert.deepEqual(pagesOf("a"), [2]);
  await click(button("2"));
  await wait();
  assert.deepEqual(pagesOf("a"), []);
});

const { useProgress } = await import("../src/hooks/useProgress.ts");
const { useFavorites } = await import("../src/hooks/useFavorites.ts");
const { useCurriculumProgress } = await import("../src/hooks/useCurriculumProgress.ts");
const { useExamTaskProgress } = await import("../src/hooks/useExamTaskProgress.ts");
const { useLoadedData } = await import("../src/hooks/useLoadedData.ts");

let probe;
const Probe = ({ use }) => { probe = use(); return null; };

test("overview: loading, error and nothing done are three different states", async () => {
  const slow = gate();
  db.intercept = async () => { await slow.promise; return failure; };
  await render(h(Probe, { use: useProgress }), ann);
  assert.deepEqual([probe.isLoadingProgress, probe.progressFailed], [true, false]);
  await slow.open();
  assert.deepEqual([probe.isLoadingProgress, probe.progressFailed], [false, true]);
  db.intercept = async () => undefined;
  await act(async () => { probe.reloadProgress(); });
  await wait();
  assert.deepEqual([probe.isLoadingProgress, probe.progressFailed, probe.progressItems.length], [false, false, 0]);
});

test("subject change: a late answer for the old subject is ignored", async () => {
  const answers = { a: gate(), b: gate() };
  const loaders = { a: () => answers.a.promise.then(() => "a"), b: () => answers.b.promise.then(() => "b") };
  const use = (key) => () => useLoadedData(key, loaders[key]);
  await render(h(Probe, { use: use("a") }), ann);
  await render(h(Probe, { use: use("b") }), ann);
  await answers.b.open();
  await answers.a.open();
  assert.deepEqual([probe.status, probe.value], ["ready", "b"]);
});

test("favourites: nothing changes after a failed load, and a double click stores no duplicate", async () => {
  const item = { id: "x", type: "note", title: "X", url: "/x" };
  db.reset({ favorites: [] });
  db.intercept = async ({ op }) => op === "select" ? failure : undefined;
  await render(h(Probe, { use: useFavorites }), ann);
  await wait();
  await act(async () => { await probe.toggleFavorite(item); });
  assert.equal(probe.favoritesFailed, true);
  assert.equal(db.tables.favorites.length, 0);
  db.intercept = async () => { await new Promise(resolve => setTimeout(resolve, 5)); };
  await act(async () => { probe.reloadFavorites(); });
  await wait(20);
  for (let i = 0; i < 3; i += 1) await act(async () => { void probe.toggleFavorite(item); });
  await wait(40);
  assert.equal(db.tables.favorites.length, 1);
});

test("curriculum: a failed load is not shown as nothing reviewed, and blocks saving", async () => {
  db.reset({ progress: [] });
  db.intercept = async ({ op }) => op === "select" ? failure : undefined;
  await render(h(Probe, { use: () => useCurriculumProgress("tdt4120") }), ann);
  await wait();
  await act(async () => { await probe.toggle("1"); });
  assert.equal(probe.isKnown, false);
  assert.match(probe.errorMessage, /Kunne ikke hente/);
  assert.equal(db.tables.progress.length, 0);
});

test("exam: one failed task goes back without undoing the others", async () => {
  db.reset({ exam_task_progress: [] });
  db.user = ann;
  await render(h(Probe, { use: () => useExamTaskProgress("e1") }), ann);
  await wait();
  db.intercept = async ({ op, payload }) => {
    if (op === "select") return undefined;
    await new Promise(resolve => setTimeout(resolve, payload.task_label === "1a" ? 20 : 1));
    return payload.task_label === "1a" ? failure : undefined;
  };
  await act(async () => { void probe.toggleTask("1a"); });
  await act(async () => { void probe.toggleTask("1b"); });
  await wait(50);
  assert.deepEqual([...probe.completedTasks], ["1b"]);
  assert.match(probe.errorMessage, /Kunne ikke lagre/);
});
