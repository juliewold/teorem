// Regresjonstest: eksamensoversikten skal aldri vise eksamener fra forrige fag etter et fagbytte.
// Rendrer ExamHubPage i jsdom med en Supabase-stub der svartiden per fag styres. Ingen nettverkskall.
import assert from 'node:assert/strict';
import { test, beforeEach, afterEach } from 'node:test';
import { registerHooks } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import ts from 'typescript';
import { JSDOM } from 'jsdom';

const stubUrl = new URL('./fixtures/exam-hub-supabase-stub.mjs', import.meta.url).href;
const emptyUrl = new URL('./fixtures/empty-module.mjs', import.meta.url).href;

// Oversetter TSX/TS og fjerner Vite-spesifikke ting, slik at siden kan importeres i Node.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.endsWith('lib/supabase')) return next(stubUrl, context);
    if (specifier.endsWith('.css')) return next(emptyUrl, context);
    if (specifier.startsWith('.')) {
      for (const extension of ['.ts', '.tsx']) {
        const url = new URL(`${specifier}${extension}`, context.parentURL);
        if (existsSync(url)) return next(url.href, context);
      }
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url.endsWith('.ts') || url.endsWith('.tsx')) {
      const source = readFileSync(new URL(url), 'utf8');
      const { outputText } = ts.transpileModule(source, {
        fileName: url,
        compilerOptions: {
          module: ts.ModuleKind.ESNext,
          target: ts.ScriptTarget.ES2022,
          jsx: ts.JsxEmit.ReactJSX,
        },
      });
      return { format: 'module', source: outputText.replaceAll('import.meta.env', '({})'), shortCircuit: true };
    }
    return next(url, context);
  },
});

const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: 'https://teorem.test/' });
for (const key of ['window', 'document', 'HTMLElement', 'Element', 'Node', 'localStorage', 'MutationObserver']) {
  Object.defineProperty(globalThis, key, { value: dom.window[key] ?? dom.window, configurable: true, writable: true });
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const React = await import('react');
const { createRoot } = await import('react-dom/client');
const { MemoryRouter, Routes, Route, useNavigate } = await import('react-router-dom');
const { ExamHubPage } = await import('../src/pages/exams/ExamHubPage/ExamHubPage.tsx');
const { SemesterSubjectsProvider } = await import('../src/context/SemesterSubjectsProvider.tsx');
const act = React.act ?? (await import('react-dom/test-utils')).act;

const { createElement: h } = React;
const container = () => document.getElementById('root');

// Eksamen i stubben. Feltnavnene speiler tabellen `exams`, så mapDatabaseExam leser dem riktig.
const exam = (id, subjectId, title, year) => ({
  id, subject_id: subjectId, title, semester: 'Høst', year,
  relevant_tasks: ['1', '2'], duration_minutes: 240, exam_file_path: `${id}.pdf`,
  solution_file_path: null, my_solution_file_path: null, created_at: '2026-01-01T00:00:00Z',
});

let root;

function Harness() {
  const navigate = useNavigate();
  globalThis.__navigate = navigate;
  return h(Routes, null,
    h(Route, { path: '/fag/:subjectId/eksamen', element: h(ExamHubPage, { tab: 'sett' }) }),
  );
}

async function render(path) {
  root = createRoot(container());
  await act(async () => {
    root.render(h(MemoryRouter, { initialEntries: [path] }, h(SemesterSubjectsProvider, null, h(Harness))));
  });
}

async function navigateTo(path) {
  await act(async () => {
    globalThis.__navigate(path);
  });
}

async function settle(ms) {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, ms));
  });
}

async function waitForText(text, timeoutMs = 3000) {
  const start = Date.now();
  while (!container().textContent.includes(text)) {
    if (Date.now() - start > timeoutMs) {
      throw new Error(`Fant ikke «${text}». Innhold: ${container().textContent.slice(0, 300)}`);
    }
    await settle(10);
  }
}

beforeEach(() => {
  globalThis.__examHub = {
    exams: {
      tma4240: [exam('e-tma4240', 'tma4240', 'Sannsynlighet Høst 2025', 2025)],
      tma4422: [exam('e-tma4422', 'tma4422', 'TMA4100 Eksamen Høst 2025', 2025)],
    },
    delays: {},
    failSubjects: [],
  };
  document.body.innerHTML = '<div id="root"></div>';
});

afterEach(async () => {
  if (root) {
    await act(async () => root.unmount());
    root = null;
  }
});

test('gamle eksamener fra forrige fag vises ikke mens nytt fag lastes', async () => {
  globalThis.__examHub.delays.tma4240 = 200;
  await render('/fag/tma4422/eksamen');
  await waitForText('TMA4100 Eksamen Høst 2025');

  await navigateTo('/fag/tma4240/eksamen');
  // Det nye faget er fortsatt forsinket. Rader fra forrige fag skal ikke være synlige nå.
  assert.equal(container().textContent.includes('TMA4100 Eksamen'), false);
  assert.equal(container().textContent.includes('Laster eksamen'), true);

  await waitForText('Sannsynlighet Høst 2025');
  assert.equal(container().textContent.includes('TMA4100'), false);
  assert.equal(container().innerHTML.includes('tma4422'), false);
});

test('feil for nytt fag viser ikke rader fra forrige fag', async () => {
  // Siden logger den forventede feilen. Loggen dempes her, så testutdata forblir lesbar.
  const logError = console.error;
  console.error = () => {};
  try {
    globalThis.__examHub.failSubjects = ['tma4240'];
    await render('/fag/tma4422/eksamen');
    await waitForText('TMA4100 Eksamen Høst 2025');

    await navigateTo('/fag/tma4240/eksamen');
    await waitForText('Kunne ikke hente eksamen.');
    assert.equal(container().textContent.includes('TMA4100'), false);
    assert.equal(container().innerHTML.includes('tma4422'), false);
  } finally {
    console.error = logError;
  }
});

test('rask navigering mellom fag ender på siste fag, og sen respons fra et tidligere fag brukes ikke', async () => {
  globalThis.__examHub.delays.tma4240 = 250;
  await render('/fag/tma4240/eksamen');
  await navigateTo('/fag/tma4422/eksamen');
  await waitForText('TMA4100 Eksamen Høst 2025');

  // Vent til det forsinkede svaret for tma4240 er ankommet. Det skal ikke erstatte tma4422.
  await settle(400);
  assert.equal(container().textContent.includes('Sannsynlighet'), false);
  assert.equal(container().innerHTML.includes('tma4240'), false);
  assert.equal(container().textContent.includes('TMA4100 Eksamen Høst 2025'), true);
});
