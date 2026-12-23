// The subjects of the app are places in the private notes, without the administrator making them again.
import assert from "node:assert/strict";
import { test } from "node:test";
import "./fixtures/react-harness.mjs";
import "./fixtures/memory-supabase.mjs";

const { withSubjects, subjectsInUse, insideSubject, topFolder } = await import("../src/services/notes/privateNoteTree.ts");
const { privateFolderPath, privateNotePath } = await import("../src/pages/notes/PrivateNotes/privateNotePaths.ts");

const folder = (id, parentId = null, subjectId = "") => ({ id, parentId, subjectId, name: id, createdAt: id, colorIndex: 0, topicId: null, topicName: null });
const note = (id, folderId) => ({ id, folderId, title: id, createdAt: "", updatedAt: "" });
const subjects = [{ id: "tma4240", name: "TMA4240 Statistikk", colorIndex: 1 }, { id: "tdt4120", name: "TDT4120 Algoritmer", colorIndex: 0 }];
const stored = {
  folders: [folder("own"), folder("row", null, "tma4240"), folder("week", "row"), folder("day", "week")],
  notes: [note("n1", "row"), note("n2", "day"), note("n3", "week"), note("n4", "own"), note("n5", null)],
};
const tree = withSubjects(stored, subjects);

test("every subject is a top folder, also before anything is written in it", () => {
  assert.deepEqual(tree.folders.filter(item => !item.parentId).map(item => item.name), ["TMA4240 Statistikk", "TDT4120 Algoritmer", "own"]);
  assert.deepEqual(subjectsInUse(stored), ["tma4240"]);
  assert.deepEqual(subjectsInUse({ folders: [folder("row", null, "tma4240")], notes: [] }), []);
});

test("a subject and an own subject keep their addresses apart", () => {
  assert.equal(privateFolderPath(tree.folders, "fag:tma4240"), "/fag/tma4240/mine-notater");
  assert.equal(privateFolderPath(tree.folders, "day"), "/fag/tma4240/mine-notater/mappe/day");
  assert.equal(privateFolderPath(tree.folders, "own"), "/mine-notater/mappe/own");
  assert.deepEqual(tree.notes.map(item => privateNotePath(tree.folders, item)),
    ["/fag/tma4240/mine-notater/n1", "/fag/tma4240/mine-notater/n2", "/fag/tma4240/mine-notater/n3", "/mine-notater/n4", "/mine-notater/n5"]);
  assert.equal(topFolder(tree.folders, null), undefined);
});

test("the side panel shows one subject, with the notes in the order it lists them", () => {
  const inside = insideSubject(tree, "fag:tma4240");
  assert.deepEqual(inside.folders.map(item => [item.id, item.parentId]), [["week", null], ["day", "week"]]);
  assert.deepEqual(inside.notes.map(item => [item.id, item.folderId]), [["n2", "day"], ["n3", "week"], ["n1", null]]);
  assert.deepEqual(insideSubject(tree, "fag:tdt4120"), { folders: [], notes: [] });
});
