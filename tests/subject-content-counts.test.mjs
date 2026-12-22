// Offline checks for the subject card content counts; no Supabase or network access.
// Run: node --experimental-vm-modules --test tests/subject-content-counts.test.mjs
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { registerHooks } from 'node:module';
import { existsSync } from 'node:fs';

const counts = { topics: 2, flashcards: 0, exams: 1, study_topics: 0, books: 0 };
const calls = [];
let failingTable = null;

globalThis.__countClient = {
  from(table) {
    const call = { table, select: null, options: null, filters: [] };
    calls.push(call);
    const builder = {
      select(columns, options) { call.select = columns; call.options = options; return builder; },
      eq(column, value) { call.filters.push([column, value]); return builder; },
      not(column, operator, value) { call.filters.push([column, operator, value]); return builder; },
      then(resolve, reject) {
        if (table === failingTable) return Promise.resolve({ count: null, error: { message: 'boom' } }).then(resolve, reject);
        return Promise.resolve({ count: counts[table], error: null }).then(resolve, reject);
      },
    };
    return builder;
  },
};

registerHooks({
  resolve(specifier, context, next) {
    if (specifier.endsWith('/lib/supabase')) return { url: 'test:count-client', shortCircuit: true };
    if (specifier.startsWith('.')) {
      const url = new URL(`${specifier}.ts`, context.parentURL);
      if (existsSync(url)) return next(url.href, context);
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url === 'test:count-client') {
      return { format: 'module', source: 'export const supabase = globalThis.__countClient;', shortCircuit: true };
    }
    return next(url, context);
  },
});

const { inactiveTdt4120CardIds } = await import('../src/subjects/tdt4120/flashcards/tdt4120StudyPlan.ts');
const { notInList } = await import('../src/services/subjects/subjectConfig.ts');
const { getSubjectContentCounts } = await import('../src/services/subjects/subjectContentCountService.ts');

test('counts the five subject tables with head-only queries filtered by subject', async () => {
  calls.length = 0;
  const result = await getSubjectContentCounts('tdt4120');

  assert.deepEqual(result, { topics: 2, flashcards: 0, exams: 1, studyTopics: 0, books: 0 });
  assert.deepEqual(calls.map((call) => call.table).sort(), ['books', 'exams', 'flashcards', 'study_topics', 'topics']);
  for (const call of calls) {
    assert.deepEqual(call.options, { count: 'exact', head: true });
    assert.deepEqual(call.filters, call.table === 'flashcards'
      ? [['subject_id', 'tdt4120'], ['id', 'in', notInList(inactiveTdt4120CardIds)]]
      : [['subject_id', 'tdt4120']]);
  }
});

test('a failed count rejects, so the page keeps cards active instead of marking them empty', async () => {
  failingTable = 'exams';
  await assert.rejects(getSubjectContentCounts('tdt4120'), { message: 'boom' });
  failingTable = null;
});
