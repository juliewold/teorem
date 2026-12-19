// Simuleringslisten i notatene følger faget.

import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const src = relativSti => readFile(new URL(`../src/${relativSti}`, import.meta.url), "utf8");

test("hver simulering har et fag, og Binærsøk og eksamensblokken hører til TDT4120", async () => {
  const registry = await src("data/note-simulations/registry.tsx");
  const forventet = {
    "tdt4120-binary-search": "tdt4120",
    "tdt4120-exam-e19a-5": "tdt4120",
    "tdt4160-datasti-lab": "tdt4160",
    "tdt4160-aktive-deler": "tdt4160",
    "tdt4160-referansekort": "tdt4160",
  };
  for (const [id, fag] of Object.entries(forventet)) {
    assert.match(registry, new RegExp(`id: "${id}",\\n\\s+subjectId: "${fag}",`), `${id} mangler fag ${fag}`);
  }
  assert.match(registry, /export function simulationsForSubject\(subjectId: string\)/);
});

test("slash-menyen henter bare simuleringene for faget i notatet", async () => {
  const slashCommands = await src("components/notes/NoteEditor/slashCommands.ts");
  assert.match(slashCommands, /simulationsForSubject\(subjectId\)/);
  assert.doesNotMatch(slashCommands, /NOTE_SIMULATIONS\.map/);
  const editor = await src("components/notes/NoteEditor/NoteEditor.tsx");
  assert.match(editor, /filterSlashCommands\(slashMenu\?\.query \?\? "", subjectId\)/);
  assert.match(editor, /filterSlashCommands\(currentSlashMenu\.query, subjectId\)/);
  assert.match(await src("components/notes/EditableNote/EditableNote.tsx"), /subjectId=\{note\.subjectId\}/);
  assert.match(await src("pages/admin/AdminNotesPage/AdminNotesPage.tsx"), /subjectId=\{subjectId/);
});

