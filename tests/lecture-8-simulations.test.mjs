import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import vm from "node:vm";
import ts from "typescript";

const source = await readFile(new URL("../src/subjects/tdt4120/lectures/forelesning-08/lec8-slide-sim.tsx", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.React },
});
const module = new vm.SourceTextModule(outputText);
await module.link(specifier => {
  const exports = specifier === "./lec8-farger"
    ? { CHIP8: {}, WIN8: {}, NodeVerdier: null, Rekke8: null, chip8: null, txt8: null }
    : specifier === "react" ? { useId: null, useState: null } : { Sim8: null };
  return new vm.SyntheticModule(Object.keys(exports), function () {
    for (const [key, value] of Object.entries(exports)) this.setExport(key, value);
  });
});
await module.evaluate();
const { BFS_STEPS, PRINT_PATH_STEPS, PRINT_PATH_UNREACHABLE_STEPS, DFS_STEPS, H9_STEPS, TOPO_STEPS, TOPO_EDGES, SCC_STEPS, SCC_WRONG_STEPS } = module.namespace;
const data = value => JSON.parse(JSON.stringify(value));

test("BFS computes distances and Print-Path writes nodes on recursive return", () => {
  assert.deepEqual(data(BFS_STEPS.at(-1).view.d), { A: 0, B: 1, C: 1, D: 2, E: 1, F: "∞" });
  assert.deepEqual(data(PRINT_PATH_STEPS.map(step => step.view.v)), ["D", "C", "A", "C", "D"]);
  assert.deepEqual(data(PRINT_PATH_STEPS.at(-1).view.output), ["A", "C", "D"]);
  assert.deepEqual(data(PRINT_PATH_UNREACHABLE_STEPS.at(-1).view.output), ["no path from A to F"]);
});

test("DFS classifies all four edge types and finishes with an empty stack", () => {
  const view = DFS_STEPS.at(-1).view;
  assert.equal(view.ek["A>C"], "fwd");
  assert.equal(view.ek["D>A"], "back");
  assert.equal(view.ek["E>D"], "cross");
  assert.equal(view.ek["C>D"], "tree");
  assert.equal(view.stack.length, 0);
  assert.equal(view.pi.F, "nil");
  assert.equal(view.d.F, 11);
  assert.equal(view.f.F, 12);
});

test("priority traversal uses its priority order and discovers each node once", () => {
  const view = H9_STEPS.at(-1).view;
  assert.deepEqual(data(view.order), { A: 1, C: 2, E: 3, B: 4, D: 5 });
  assert.equal(view.tree.size, 4);
  assert.equal(view.pq.length, 0);
  assert.equal(view.color.F, "w");
});

test("topological order respects each edge", () => {
  const { list } = TOPO_STEPS.at(-1).view;
  assert.equal(new Set(list).size, 9);
  for (const [u, v] of TOPO_EDGES) assert.ok(list.indexOf(u) < list.indexOf(v));
});

test("SCC preserves its first-pass root order throughout the second pass", () => {
  const roots = SCC_STEPS.filter(step => step.phase.n === 4);
  const { firstFinish, order } = roots[0].view;
  assert.deepEqual(data(order), Object.keys(firstFinish).sort((a, b) => firstFinish[b] - firstFinish[a]));
  assert.ok(roots.every(step => step.view.firstFinish === firstFinish));
  assert.deepEqual(data(SCC_STEPS.at(-1).view.groups.map(group => group.members)), [
    ["1", "2", "5"], ["3", "4"], ["6", "7"], ["8"],
  ]);
});

test("SCC announces each second-pass tree, finishes it as one component and keeps a running list", () => {
  const phaseFour = SCC_STEPS.filter(step => step.phase.n === 4);
  const starts = phaseFour.filter(step => step.banner.startsWith("Nytt DFS-tre"));
  assert.equal(starts.length, 4);
  const finished = SCC_STEPS.filter(step => step.view.treeDone);
  assert.deepEqual(finished.map(step => step.view.treeDone), [1, 2, 3, 4]);
  assert.deepEqual(data(finished.at(-1).view.groups.map(group => group.members)), [
    ["1", "2", "5"], ["3", "4"], ["6", "7"], ["8"],
  ]);
  const sizes = phaseFour.map(step => step.view.groups.length);
  assert.deepEqual(sizes, [...sizes].sort((a, b) => a - b));
  for (const step of phaseFour) {
    if (!step.view.tree) continue;
    const done = new Set(step.view.groups.flatMap(group => group.members));
    for (const member of step.view.tree.members) assert.ok(!done.has(member), member);
  }
});

test("the DFS forest of the second pass has one tree per component and only tree edges", () => {
  const { SCC_V } = module.namespace;
  const forest = SCC_STEPS.at(-1);
  assert.equal(forest.final, true);
  const treeEdges = Object.keys(forest.view.ek).filter(edge => forest.view.ek[edge] === "tree").sort();
  assert.deepEqual(treeEdges, ["1>5", "3>4", "5>2", "7>6"]);
  assert.equal(treeEdges.length, SCC_V.length - forest.view.groups.length);
});

test("the second pass walks the first-pass finish order and each new tree starts at the active root", () => {
  const phaseFour = SCC_STEPS.filter(step => step.phase.n === 4 && step.view.at !== null);
  const ats = phaseFour.map(step => step.view.at);
  assert.deepEqual(ats, [...ats].sort((a, b) => a - b));
  for (const step of SCC_STEPS.filter(s => s.banner.startsWith("Nytt DFS-tre"))) {
    assert.equal(step.view.order[step.view.at], step.view.u);
    assert.equal(step.view.color[step.view.u], "w");
  }
  const phaseTwo = SCC_STEPS.find(step => step.phase.n === 2).view;
  assert.deepEqual(data(phaseTwo.order), data(SCC_STEPS.find(step => step.phase.n === 4).view.order));
  assert.deepEqual(data(phaseTwo.finishOrder), [...phaseTwo.order].reverse());
});

test("starting the second pass on node 8 gives one tree with every node, which is wrong", () => {
  const { SCC_V } = module.namespace;
  const last = SCC_WRONG_STEPS.at(-1);
  assert.equal(last.final, true);
  assert.equal(last.view.order[0], "8");
  assert.equal(last.view.groups.length, 1);
  assert.deepEqual(data(last.view.groups[0].members).sort(), [...SCC_V].sort());
});

test("each highlighted line exists in the listing shown by its simulation", () => {
  const { BFS_CODE, DFS_CODE, H9_CODE, TOPO_CODE, SCC_CODE, PRINT_BFS_LINES } = module.namespace;
  const printLines = PRINT_BFS_LINES.map((_, index) => ({ n: String(index + 1) }));
  for (const [steps, code] of [
    [BFS_STEPS, BFS_CODE],
    [DFS_STEPS, DFS_CODE],
    [H9_STEPS, H9_CODE],
    [TOPO_STEPS, TOPO_CODE],
    [SCC_STEPS, SCC_CODE],
    [PRINT_PATH_STEPS, printLines],
    [PRINT_PATH_UNREACHABLE_STEPS, printLines],
  ]) {
    const labels = new Set(code.map(line => line.n));
    for (const { line } of steps) {
      for (const label of [line].flat().filter(Boolean)) assert.ok(labels.has(label), label);
    }
  }
});

test("BFS intermediate queues and predecessors match the graph", () => {
  const { EX_ADJ } = module.namespace;
  for (const { view } of BFS_STEPS) {
    assert.equal(view.Q.length, new Set(view.Q).size);
    for (const [index, u] of view.Q.entries()) {
      assert.equal(view.color[u], "g");
      if (index > 0) {
        const distanceBefore = view.d[view.Q[index - 1]];
        assert.ok(view.d[u] >= distanceBefore && view.d[u] <= view.d[view.Q[0]] + 1);
      }
    }
    for (const [v, u] of Object.entries(view.pi)) {
      if (u === "nil") continue;
      assert.ok(EX_ADJ[u].includes(v));
      assert.equal(view.d[v], view.d[u] + 1);
      assert.ok(view.tree.has(u + ">" + v));
    }
  }
});

test("DFS call stack, node colors and timestamps agree in every intermediate state", () => {
  for (const { view } of DFS_STEPS) {
    const gray = Object.keys(view.color).filter(node => view.color[node] === "g").sort();
    assert.deepEqual(gray, Array.from(view.stack).sort());
    for (const node of Object.keys(view.f)) {
      assert.equal(view.color[node], "b");
      assert.ok(view.d[node] < view.f[node]);
    }
    for (const [index, node] of view.stack.entries()) {
      if (index > 0) assert.equal(view.pi[node], view.stack[index - 1]);
    }
  }
});

test("topological simulation inserts the latest finished vertex first at every step", () => {
  for (const { view } of TOPO_STEPS) {
    const order = Object.keys(view.f).sort((u, v) => view.f[v] - view.f[u]);
    assert.deepEqual(Array.from(view.list), order);
  }
});

test("SCC transposes every edge and groups mutually reachable vertices", () => {
  const { SCC_ADJ, SCC_ADJ_T, SCC_EDGES, SCC_V } = module.namespace;
  const transposition = SCC_STEPS.find(step => step.phase.n === 3).view;
  assert.equal(transposition.gt, true);
  assert.deepEqual(data(transposition.mapping), data(SCC_EDGES.map(([u, v]) => v + "→" + u)));
  for (const v of SCC_V) {
    assert.deepEqual(Array.from(SCC_ADJ_T[v]).sort(), Array.from(SCC_V).filter(u => SCC_ADJ[u].includes(v)).sort());
  }
  const reach = start => {
    const reached = new Set([start]);
    for (const u of reached) for (const v of SCC_ADJ[u]) reached.add(v);
    return reached;
  };
  for (const { view } of SCC_STEPS.filter(step => step.view.gt && step.view.firstFinish)) {
    for (const group of view.groups) {
      const root = group.members[0];
      const reachable = reach(root);
      assert.deepEqual(Array.from(group.members).sort(), Array.from(SCC_V).filter(v => reachable.has(v) && reach(v).has(root)).sort());
    }
  }
});
