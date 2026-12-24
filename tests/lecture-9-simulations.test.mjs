import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import vm from "node:vm";
import ts from "typescript";

const base = new URL("../src/subjects/tdt4120/lectures/forelesning-09/", import.meta.url);
const modules = new Map();
for (const name of ["lec9-farger", "lec9-felles", "lec9-sim"]) {
  const source = await readFile(new URL(name + ".tsx", base), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.React },
  });
  modules.set("./" + name, new vm.SourceTextModule(outputText));
}

const renderOnlyImports = {
  react: ["useContext", "useId"],
  "../../../../components/lesson/StepPlayer/simulationPresentation": ["SimulationPresentation"],
  "../../../../components/lesson/PseudocodeWindow/PseudocodeWindow": ["PseudocodeWindow"],
  "../../../../components/lesson/StepPlayer/useSteps": ["useSteps"],
  "../forelesning-04/lec4-felles": ["FitFig"],
  "../../../../components/lesson/StepPlayer/ReservertHoyde": ["ReservertHoyde"],
  "../shared/felles-gul-boks": ["GUL_BOKS"],
  "../../../../components/lecture/LectureContent/LectureContent": ["SimPlayLabel"],
};
const sim = modules.get("./lec9-sim");
await sim.link(path => modules.get(path) ?? new vm.SyntheticModule(renderOnlyImports[path], () => {}));
await sim.evaluate();
const { EX_E, EX_V } = modules.get("./lec9-felles").namespace;
const { genSteps, kruskalSteps, primSteps } = sim.namespace;
const tree = ["AB", "BC", "CD", "DE"];
const weight = (u, v) => EX_E.find(([a, b]) => a === u && b === v || a === v && b === u)[2];

test("Prim fills Q after initialization and extracts its minimum at every iteration", () => {
  const steps = primSteps();
  assert.equal(steps[0].q.length, 0);
  assert.equal(steps[1].q.length, EX_V.length);
  for (const [i, step] of steps.entries()) {
    if (!step.line.includes("9")) continue;
    const before = steps[i - 1];
    assert.ok(before.inQ[step.u]);
    assert.equal(step.key[step.u], Math.min(...EX_V.filter(v => before.inQ[v]).map(v => before.key[v])));
    assert.equal(step.inQ[step.u], false);
  }
  for (const { changed, key, pi, cur } of steps) {
    if (!changed) continue;
    assert.equal(pi[changed], cur[0]);
    assert.equal(key[changed], weight(...cur));
  }
  assert.deepEqual(Array.from(steps.at(-1).tree), tree);
});

test("Kruskal marks every rejected edge and reports the selected forest", () => {
  const steps = kruskalSteps();
  assert.deepEqual(Array.from(steps.filter(s => s.vis === "skip"), s => s.kant), ["BD", "AC", "CE"]);
  const last = steps.at(-1);
  assert.deepEqual(Object.keys(last.st).filter(e => last.st[e] === "tree"), tree);
  assert.equal(new Set(Object.values(last.comp)).size, 1);
  assert.equal(last.vars.find(([name]) => name === "w(A)")[1], 16);
});

test("Generic-MST picks a light edge across a cut respecting the selected edges", () => {
  const steps = genSteps();
  for (const { st } of steps.filter(step => step.st.cur)) {
    const sides = new Set(st.S);
    const crosses = ([u, v]) => sides.has(u) !== sides.has(v);
    assert.ok(st.A.every(edge => !crosses(edge)));
    assert.ok(crosses(st.cur));
    assert.equal(weight(...st.cur), Math.min(...EX_E.filter(crosses).map(edge => edge[2])));
  }
  assert.deepEqual(Array.from(steps.at(-1).st.A), tree);
});
