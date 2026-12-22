// Offline checks for the rows in the exam overview. Run: npm test
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { registerHooks } from 'node:module';
import { existsSync } from 'node:fs';

registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith('.')) {
      const url = new URL(`${specifier}.ts`, context.parentURL);
      if (existsSync(url)) return next(url.href, context);
    }
    return next(specifier, context);
  },
});

const { formatDuration } = await import('../src/services/exams/examDuration.ts');
const { buildHubRows, groupRowsByYear, isSameSitting } = await import(
  '../src/pages/exams/ExamHubPage/examHubRows.ts'
);

const bank = (overrides = {}) => ({ id: '2026-8', year: 2026, month: 8, type: 'Kontinuasjonseksamen', coverage: 'complete', taskCount: 20, customOptions: false, ...overrides });
const pdf = (overrides = {}) => ({
  id: 'p1', subjectId: 'tma4240', title: 'Eksamen H25', semester: 'Høst', year: 2025,
  relevantTasks: ['1', '2'], durationMinutes: 240, examFilePath: 'x.pdf', solutionFilePath: null,
  mySolutionFilePath: null, createdAt: '2026-01-01', ...overrides,
});

test('a continuation paper and an ordinary paper are matched by sitting, not by name', () => {
  assert.equal(isSameSitting({ semester: 'Kont', year: 2026 }, { year: 2026, month: 8 }), true);
  assert.equal(isSameSitting({ semester: 'Kont', year: 2026 }, { year: 2026, month: 12 }), false);
  assert.equal(isSameSitting({ semester: 'Høst', year: 2025 }, { year: 2025, month: 12 }), true);
  assert.equal(isSameSitting({ semester: 'Høst', year: 2025 }, { year: 2025, month: 8 }), false);
  assert.equal(isSameSitting({ semester: 'Vår', year: 2026 }, { year: 2026, month: 12 }), false);
});

test('a PDF that is the same sitting as a structured set is shown once, on the structured row', () => {
  const rows = buildHubRows({
    subjectId: 'tdt4120',
    bankSets: [bank()],
    pdfExams: [pdf({ id: 'k26', semester: 'Kont', year: 2026, title: 'Kont 2026' })],
    pdfCompleted: {},
    simulatable: [{ examRef: 'bank:2026-8', title: 'x', durationMinutes: 240 }],
    solutions: [],
  });
  assert.equal(rows.length, 1);
  assert.equal(rows[0].kind, 'bank');
  assert.equal(rows[0].pdfAlternative?.id, 'k26');
  assert.equal(rows[0].examRef, 'bank:2026-8');
});

test('simulation is offered only with a registered duration', () => {
  const rows = buildHubRows({
    subjectId: 'tma4240',
    bankSets: [],
    pdfExams: [pdf({ durationMinutes: null }), pdf({ id: 'p2', durationMinutes: 180 })],
    pdfCompleted: { p2: 3 },
    simulatable: [],
    solutions: [],
  });
  const missing = rows.find((row) => row.pdfExamId === 'p1');
  const known = rows.find((row) => row.pdfExamId === 'p2');
  assert.equal(missing.examRef, null);
  assert.doesNotMatch(missing.meta, /Varighet/);
  assert.equal(missing.meta, 'Høst · 2 oppgaver');
  assert.equal(known.examRef, 'db:p2');
  assert.equal(known.durationMinutes, 180);
  assert.equal(known.pdfCompleted, 3);
  assert.equal(known.pdfTotal, 2);
});

test('coverage and answer form are separate, and own options make a set custom', () => {
  const rows = buildHubRows({
    subjectId: 'tdt4120',
    bankSets: [bank({ customOptions: true }), bank({ id: '2025-12', year: 2025, month: 12, coverage: 'curriculum', type: 'Ordinær eksamen' }), bank({ id: '2023-8', year: 2023, coverage: 'partial' })],
    pdfExams: [],
    pdfCompleted: {},
    simulatable: [],
    solutions: [{ key: 'eksamen-k24', title: 'Eksamen K24', year: 2024, dateLabel: '7. august 2024', taskCount: 5 }],
  });
  assert.deepEqual(rows.map((row) => row.coverage.label), ['Komplett dekning', 'Utvalg etter pensum', 'Komplett dekning', 'Ufullstendig dekning']);
  assert.deepEqual(rows.map((row) => row.form.label), ['Tilpasset svarform', 'Original svarform', 'Original svarform', 'Original svarform']);
});

test('rows are grouped by year, newest first', () => {
  const rows = buildHubRows({
    subjectId: 'tdt4160',
    bankSets: [],
    pdfExams: [pdf({ year: 2024 }), pdf({ id: 'p2', year: 2026 })],
    pdfCompleted: {},
    simulatable: [],
    solutions: [{ key: 'eksamen-h25', title: 'Eksamen H25', year: 2025, dateLabel: 'x', taskCount: 8 }],
  });
  assert.deepEqual(groupRowsByYear(rows).map((group) => group.year), [2026, 2025, 2024]);
});

test('durations read naturally in Norwegian', () => {
  assert.equal(formatDuration(240), '4 timer');
  assert.equal(formatDuration(90), '1 t 30 min');
  assert.equal(formatDuration(45), '45 min');
  assert.equal(formatDuration(60), '1 time');
});
