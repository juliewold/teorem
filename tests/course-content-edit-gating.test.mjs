// Guards that course content edit controls follow canEditCourseContent instead of isAdmin.
// isAdmin only says that the user is an administrator; canEditCourseContent also requires that the
// build allows editing (VITE_COURSE_CONTENT_EDITABLE). Without this, admins see controls on teorem.no
// that the database refuses.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");

const GATED_FILES = [
  "src/components/notes/FolderCard/FolderCard.tsx",
  "src/components/notes/SortableFolders/SortableFolders.tsx",
  "src/components/notes/SortableNotes/SortableNotes.tsx",
  "src/pages/subjects/TopicPage/TopicPage.tsx",
];

for (const path of GATED_FILES) {
  test(`${path} gates edit controls on canEditCourseContent`, () => {
    const source = read(path);
    assert.match(source, /canEditCourseContent/);
    assert.doesNotMatch(source, /\bisAdmin\b/);
  });
}

test("ExamNotesPanel gates note linking and creation on canEditCourseContent", () => {
  const source = read("src/components/exams/ExamNotesPanel/ExamNotesPanel.tsx");
  assert.match(source, /canEditCourseContent && linkedNoteId/);
  assert.match(source, /isPickerOpen && canEditCourseContent/);
  assert.match(source, /canEditCourseContent \? \(/);
  assert.doesNotMatch(source, /isPickerOpen && isAdmin/);
  assert.doesNotMatch(source, /\{isAdmin && linkedNoteId/);
});

test("the admin subject structure page hides its write controls when editing is off", () => {
  const source = read("src/pages/admin/AdminSubjectStructurePage/AdminSubjectStructurePage.tsx");
  assert.match(source, /COURSE_CONTENT_EDITABLE/);
  assert.match(source, /COURSE_CONTENT_EDITABLE && \(\s*<button\s+type="button"\s+onClick=\{openCreateTopicForm\}/);
});
