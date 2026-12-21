// Offline checks for exam attempt logic. Run: npm test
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

const model = await import('../src/components/exams/examSimulation/examAttemptModel.ts');

test('countdown is measured against the server clock, not the client clock', () => {
  // The server is 10 seconds ahead of the client. 60 seconds are left on the server.
  const serverNow = '2026-12-20T10:00:10.000Z';
  const deadline = '2026-12-20T10:01:10.000Z';
  assert.equal(model.remainingSeconds(deadline, serverNow, Date.parse('2026-12-20T10:00:00.000Z')), 60);
  // A client clock set far ahead does not shorten the time on its own, because the offset is taken from the server.
  assert.equal(model.remainingSeconds(deadline, '2026-12-20T10:00:00.000Z', Date.parse('2026-12-20T10:00:00.000Z')), 70);
});

test('remaining time never goes below zero', () => {
  assert.equal(model.remainingSeconds('2026-12-20T10:00:00.000Z', '2026-12-20T10:05:00.000Z', Date.parse('2026-12-20T10:05:00.000Z')), 0);
});

test('countdown formatting', () => {
  assert.equal(model.formatCountdown(0), '0:00');
  assert.equal(model.formatCountdown(59), '0:59');
  assert.equal(model.formatCountdown(3725), '1:02:05');
  assert.equal(model.formatCountdown(-4), '0:00');
});

test('answered means a choice or non-blank text, and marking does not count as answered', () => {
  assert.equal(model.isAnswered({ kind: 'choice', choiceKey: '0', answerText: null }), true);
  assert.equal(model.isAnswered({ kind: 'choice', choiceKey: null, answerText: null }), false);
  assert.equal(model.isAnswered({ kind: 'text', choiceKey: null, answerText: '   ' }), false);
  assert.equal(model.isAnswered({ kind: 'text', choiceKey: null, answerText: 'Svar' }), true);
});

test('navigation counts separate answered, unanswered and marked tasks', () => {
  const tasks = [
    { kind: 'choice', choiceKey: '1', answerText: null, marked: true, isCorrect: null, selfAssessment: 'unrated' },
    { kind: 'choice', choiceKey: null, answerText: null, marked: false, isCorrect: null, selfAssessment: 'unrated' },
    { kind: 'text', choiceKey: null, answerText: 'Forklaring', marked: true, isCorrect: null, selfAssessment: 'unrated' },
  ];
  assert.deepEqual(model.countAttemptTasks(tasks), { total: 3, answered: 2, unanswered: 1, marked: 2 });
});

test('automatic scoring only counts choice tasks and shows no grade', () => {
  const tasks = [
    { kind: 'choice', choiceKey: '0', answerText: null, marked: false, isCorrect: true, selfAssessment: 'unrated' },
    { kind: 'choice', choiceKey: '2', answerText: null, marked: false, isCorrect: false, selfAssessment: 'unrated' },
    { kind: 'choice', choiceKey: null, answerText: null, marked: false, isCorrect: null, selfAssessment: 'unrated' },
    { kind: 'text', choiceKey: null, answerText: 'x', marked: false, isCorrect: null, selfAssessment: 'correct' },
  ];
  assert.deepEqual(model.autoScore(tasks), { correct: 1, graded: 3 });
});

test('self assessment counts use the four agreed values and only text tasks', () => {
  const tasks = [
    { kind: 'text', choiceKey: null, answerText: 'a', marked: false, isCorrect: null, selfAssessment: 'correct' },
    { kind: 'text', choiceKey: null, answerText: 'b', marked: false, isCorrect: null, selfAssessment: 'partial' },
    { kind: 'text', choiceKey: null, answerText: null, marked: false, isCorrect: null, selfAssessment: 'unrated' },
    { kind: 'choice', choiceKey: '0', answerText: null, marked: false, isCorrect: true, selfAssessment: 'wrong' },
  ];
  assert.deepEqual(model.countSelfAssessments(tasks), { unrated: 1, correct: 1, partial: 1, wrong: 0 });
  assert.deepEqual(
    model.SELF_ASSESSMENT_OPTIONS.map((option) => option.label),
    ['Ikke vurdert', 'Riktig', 'Delvis riktig', 'Feil'],
  );
});

test('choice letters and status labels', () => {
  assert.equal(model.choiceLetter('0'), 'A');
  assert.equal(model.choiceLetter('3'), 'D');
  assert.equal(model.attemptStatusLabel('in_progress'), 'Pågår');
  assert.equal(model.attemptStatusLabel('expired'), 'Tiden utløp');
  assert.equal(model.attemptStatusLabel('submitted'), 'Levert');
});
