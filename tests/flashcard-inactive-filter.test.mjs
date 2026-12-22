// Offline checks that inactive TDT4120 flashcards stay hidden after the filter moved into the subject configuration.
// Run: node --experimental-vm-modules --test tests/flashcard-inactive-filter.test.mjs
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { registerHooks } from 'node:module';
import { existsSync } from 'node:fs';
import { activeTdt4120CardIds, inactiveTdt4120CardIds } from '../src/subjects/tdt4120/flashcards/tdt4120StudyPlan.ts';

const [activeId] = activeTdt4120CardIds;
const [inactiveId] = inactiveTdt4120CardIds;
const rows = [
  { id: activeId, subject_id: 'tdt4120' },
  { id: inactiveId, subject_id: 'tdt4120' },
  { id: 'admin-created-card', subject_id: 'tdt4120' },
  { id: inactiveId, subject_id: 'tma4240' },
].map((row) => ({ ...row, slug: row.id, question: 'q', answer: 'a', created_at: '2026-12-21', subtopics: null }));

// Emulates PostgREST for the filters the service applies: eq(subject_id) and not(id, in, (...)).
function applyFilters(filters) {
  return rows.filter((row) => filters.every(([column, operator, value]) => {
    if (column === 'subject_id') return row.subject_id === value;
    if (column === 'id' && operator === 'in') return !value.slice(1, -1).split(',').includes(row.id);
    return true;
  }));
}

globalThis.__flashcardClient = {
  from(table) {
    assert.equal(table, 'flashcards');
    const filters = [];
    const builder = {
      select() { return builder; },
      eq(column, value) { filters.push([column, 'eq', value]); return builder; },
      not(column, operator, value) { filters.push([column, operator, value]); return builder; },
      order() { return builder; },
      range() { return builder; },
      then(resolve, reject) { return Promise.resolve({ data: applyFilters(filters), error: null }).then(resolve, reject); },
    };
    return builder;
  },
};

registerHooks({
  resolve(specifier, context, next) {
    if (specifier.endsWith('/lib/supabase')) return { url: 'test:flashcard-client', shortCircuit: true };
    if (specifier.startsWith('.')) {
      const url = new URL(`${specifier}.ts`, context.parentURL);
      if (existsSync(url)) return next(url.href, context);
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url === 'test:flashcard-client') {
      return { format: 'module', source: 'export const supabase = globalThis.__flashcardClient;', shortCircuit: true };
    }
    return next(url, context);
  },
});

const { getAllFlashcards, getFlashcardsBySubject } = await import('../src/services/study/flashcardsService.ts');

test('the study view hides inactive TDT4120 cards but keeps other courses and admin-created cards', async () => {
  const ids = (await getFlashcardsBySubject('tdt4120')).map((card) => card.id);
  assert.deepEqual(ids, [activeId, 'admin-created-card']);
});

test('the admin editor can still list inactive TDT4120 cards', async () => {
  const ids = (await getFlashcardsBySubject('tdt4120', { includeInactive: true })).map((card) => card.id);
  assert.deepEqual(ids, [activeId, inactiveId, 'admin-created-card']);
});

test('all-cards listing applies the same rule per course', async () => {
  const pairs = (await getAllFlashcards()).map((card) => `${card.subjectId}:${card.id}`);
  assert.deepEqual(pairs, [`tdt4120:${activeId}`, 'tdt4120:admin-created-card', `tma4240:${inactiveId}`]);
});
