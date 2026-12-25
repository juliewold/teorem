// Browser harness for the lecture pages of TDT4109. It renders the real subject route (ForelesningerApp) and
// DefinedLecturePage directly, for an administrator and for a visitor, and a small example lecture with the standard
// overview. No user is signed in, so the harness saves no progress.
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { MemoryRouter } from 'react-router-dom';
import { AuthContext } from '../src/context/AuthContext/AuthContext';
import { DefinedLecturePage } from '../src/components/lecture/LectureDefinition/DefinedLecturePage';
import type { DefinedLecture } from '../src/components/lecture/LectureDefinition/defineLecture';
import { DEFINED_LECTURES } from '../src/subjects/tdt4109/lectures/course.ts';
import { READY_LECTURES } from '../src/subjects/tdt4109/lectures/lectureIndex.ts';
import { ForelesningerApp } from '../src/subjects/tdt4109/lectures/forside-oppstart';
import '../src/subjects/tdt4109/lectures/tdt4109.css';

const results = document.querySelector('#results')!;
const report = (ok: boolean, text: string) => { results.textContent += `${ok ? 'PASS' : 'FAIL'}: ${text}\n`; };
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const hasText = (el: HTMLElement, text: string) => el.textContent?.includes(text) ?? false;

const demo: DefinedLecture = {
  key: 'demo', heading: 'Demo 1', title: 'Demoforelesning', status: 'ready', intro: 'Kort ingress.',
  topics: [{ id: 1, label: '1.1', title: 'Første tema' }, { id: 2, label: '', title: 'Oppsummering' }],
  loadContent: async () => ({
    topics: { 1: () => <p>Innhold i tema 1</p>, 2: () => <p>Innhold i oppsummeringen</p> },
    goals: [{ code: '1.1', text: 'Et læringsmål.', topics: [1], note: 'Merknad.' }],
  }),
};
const broken: DefinedLecture = { ...demo, key: 'broken', loadContent: async () => ({ topics: { 1: () => <p>Bare ett tema</p> } }) };

const keep = new URLSearchParams(location.search).has('keep');

// Renders the tree, waits until the check passes or the time runs out, and reports the result.
async function render(name: string, role: 'admin' | 'user' | null, tree: (value: { role: 'admin' | 'user' }) => JSX.Element, ready: (el: HTMLElement) => boolean, keepOnPage = false) {
  const element = document.createElement('div');
  document.body.append(element);
  const root = createRoot(element);
  const effectiveRole = role ?? 'user';
  const isAdmin = effectiveRole === 'admin';
  flushSync(() => root.render(
    <AuthContext.Provider value={{ user: null, role: effectiveRole, isAdmin, canEditCourseContent: isAdmin, isLoading: false, signOut: async () => {} }}>
      <MemoryRouter>{tree({ role: effectiveRole })}</MemoryRouter>
    </AuthContext.Provider>,
  ));
  let ok = false;
  for (let i = 0; i < 60 && !ok; i++) { await sleep(100); ok = ready(element); }
  report(ok, name);
  if (keepOnPage && keep) { element.id = 'kept'; return; }
  root.unmount();
  element.remove();
}

const lecturePage = (lecture: DefinedLecture, theme: number) => () => (
  <div className="fl-root itgk"><main className="wrap">
    <DefinedLecturePage lecture={lecture} subjectId="tdt4109" subjectCode="TDT4109" subjectHref="#/fag/tdt4109"
      base={`#/fag/tdt4109/forelesninger/${lecture.key}`} lectures={[]} theme={theme} />
  </main></div>
);

const lecture1 = DEFINED_LECTURES.find(item => item.key === 'f1')!;
for (const role of ['admin', 'user'] as const) {
  await render(`lecture 1 overview renders (${role})`, role, lecturePage(lecture1, 0),
    el => hasText(el, 'Verdier, typer og variabler') && hasText(el, 'Læringsmål'));
  await render(`lecture 1 topic 1.1 renders its body (${role})`, role, lecturePage(lecture1, 1),
    el => el.querySelector('.lec-body') !== null && el.querySelector('.lec-body')!.textContent!.length > 50);
  await render(`lecture 1 topic 8 renders its body (${role})`, role, lecturePage(lecture1, 8),
    el => el.querySelector('.lec-body') !== null && el.querySelector('.lec-body')!.textContent!.length > 50);
  await render(`lecture 1 summary renders (${role})`, role, lecturePage(lecture1, 9),
    el => el.querySelector('.lec-body') !== null && hasText(el, 'Reglene du må kunne'));
}

await render('example lecture: standard overview shows topics and goals', null, lecturePage(demo, 0),
  el => el.querySelectorAll('.lec-ov-topics li').length === 2 && el.querySelectorAll('.lec-goal').length === 1 && hasText(el, 'Kort ingress.'), true);
await render('example lecture: topic shows its component and goal', null, lecturePage(demo, 1),
  el => hasText(el, 'Innhold i tema 1') && hasText(el, 'Et læringsmål.'));
await render('example lecture: a missing component shows the load error', null, lecturePage(broken, 0),
  el => hasText(el, 'Kunne ikke laste forelesningen'));

// The real subject route: lecture 1 is defined in its folder, lecture 2 still uses the legacy page.
const f2Title = READY_LECTURES.find(item => item.key === 'f2')?.title ?? '';
for (const role of ['admin', 'user'] as const) {
  await render(`route f1 (lecture 1, defined) (${role})`, role, () => <ForelesningerApp path="f1" />,
    el => hasText(el, 'Verdier, typer og variabler') && el.querySelectorAll('a[href*="/f1/"]').length >= 9);
  await render(`route f1/1 (${role})`, role, () => <ForelesningerApp path="f1/1" />,
    el => el.querySelector('.lec-body') !== null && el.querySelector('.lec-body')!.textContent!.length > 50);
  await render(`route f2 (lecture 2, not migrated) (${role})`, role, () => <ForelesningerApp path="f2" />,
    el => f2Title !== '' && hasText(el, f2Title));
}
results.textContent += 'DONE\n';
