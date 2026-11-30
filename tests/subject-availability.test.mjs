// Offline checks for subject availability; no Supabase or network access.
// Run: node --experimental-vm-modules --test tests/subject-availability.test.mjs
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { registerHooks } from 'node:module';
import { existsSync } from 'node:fs';

const tables = { topics: [], notes: [], pdfs: [], videos: [], flashcards: [], exams: [], study_topics: [], books: [] };
const calls = [];
let failingTable = null;

globalThis.__availabilityClient = {
  from(table) {
    const call = { table, select: null, filters: [] };
    calls.push(call);
    const builder = {
      select(columns) { call.select = columns; return builder; },
      in(column, values) { call.filters.push([column, values]); return builder; },
      then(resolve, reject) {
        if (table === failingTable) {
          return Promise.resolve({ data: null, error: { message: 'boom' } }).then(resolve, reject);
        }
        return Promise.resolve({ data: tables[table], error: null }).then(resolve, reject);
      },
    };
    return builder;
  },
};

registerHooks({
  resolve(specifier, context, next) {
    if (specifier.endsWith('/lib/supabase')) return { url: 'test:availability-client', shortCircuit: true };
    if (specifier.startsWith('.')) {
      const file = new URL(`${specifier}.ts`, context.parentURL);
      if (existsSync(file)) return next(file.href, context);
      const index = new URL(`${specifier}/index.ts`, context.parentURL);
      if (existsSync(index)) return next(index.href, context);
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url === 'test:availability-client') {
      return { format: 'module', source: 'export const supabase = globalThis.__availabilityClient;', shortCircuit: true };
    }
    return next(url, context);
  },
});

const content = await import('../src/services/subjects/subjectContent.ts');

test('one request per content table covers all subjects together', async () => {
  calls.length = 0;
  tables.notes = [{ subject_id: 'tma4240' }];
  tables.exams = [{ subject_id: 'tdt4109' }, { subject_id: 'tma4240' }];
  const found = await content.getSubjectIdsWithDatabaseContent(['tma4240', 'tdt4109', 'tma4400']);

  assert.deepEqual([...found].sort(), ['tdt4109', 'tma4240']);
  assert.equal(calls.length, 8);
  assert.deepEqual(calls.map((call) => call.table).sort(), ['books', 'exams', 'flashcards', 'notes', 'pdfs', 'study_topics', 'topics', 'videos']);
  for (const call of calls) {
    assert.equal(call.select, 'subject_id');
    assert.deepEqual(call.filters, [['subject_id', ['tma4240', 'tdt4109', 'tma4400']]]);
  }
  tables.notes = [];
  tables.exams = [];
});

test('no subjects means no requests', async () => {
  calls.length = 0;
  const found = await content.getSubjectIdsWithDatabaseContent([]);
  assert.equal(found.size, 0);
  assert.equal(calls.length, 0);
});

test('a failed table makes the whole check unknown instead of empty', async () => {
  failingTable = 'pdfs';
  assert.equal(await content.getSubjectIdsWithDatabaseContent(['tma4240']), null);
  failingTable = null;
});

test('a subject is available with database content, static content, or when the check is unknown', () => {
  assert.equal(content.isSubjectAvailable('tma4240', new Set(['tma4240'])), true);
  assert.equal(content.isSubjectAvailable('tma4240', new Set()), false);
  assert.equal(content.isSubjectAvailable('tma4240', null), true);
  // Static content: lectures for tdt4120, practice questions for tma4412.
  assert.equal(content.isSubjectAvailable('tdt4120', new Set()), true);
  assert.equal(content.isSubjectAvailable('tma4412', new Set()), true);
});

test('empty cards are moved last and keep their relative order', () => {
  const cards = [
    { title: 'A', isEmpty: true },
    { title: 'B', isEmpty: false },
    { title: 'C', isEmpty: true },
    { title: 'D', isEmpty: false },
  ];
  assert.deepEqual(content.sortEmptyLast(cards).map((card) => card.title), ['B', 'D', 'A', 'C']);
  assert.deepEqual(cards.map((card) => card.title), ['A', 'B', 'C', 'D']);
});
