// Offline checks for the flashcard count; no Supabase or network access.
// Run: node --experimental-vm-modules --test tests/flashcard-count.test.mjs
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { registerHooks } from 'node:module';
import { existsSync } from 'node:fs';

const counts = { flashcards: 7 };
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
const { countFlashcards } = await import('../src/services/study/flashcardsService.ts');

test('counts the cards of a subject without downloading them, and leaves out inactive cards', async () => {
  for (const [subjectId, filters] of [
    ['tma4240', [['subject_id', 'tma4240']]],
    ['tdt4120', [['subject_id', 'tdt4120'], ['id', 'in', notInList(inactiveTdt4120CardIds)]]],
  ]) {
    calls.length = 0;
    assert.equal(await countFlashcards(subjectId), 7);
    assert.equal(calls.length, 1);
    assert.deepEqual(calls[0].options, { count: 'exact', head: true });
    assert.deepEqual(calls[0].filters, filters);
  }
});

test('a failed or missing count is an error, never zero cards', async () => {
  failingTable = 'flashcards';
  await assert.rejects(countFlashcards('tdt4120'), { message: 'boom' });
  failingTable = null;
  counts.flashcards = null;
  await assert.rejects(countFlashcards('tdt4120'), /antall flashcards/);
});
