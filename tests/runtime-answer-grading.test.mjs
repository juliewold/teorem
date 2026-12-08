import assert from "node:assert/strict";
import test from "node:test";

import { runtimeCards } from "../src/components/flashcards/Tdt4120LearningAids/runtimeCards.ts";
import { gradeRuntimeAnswer, isAsymptoticAnswer } from "../src/services/study/runtimeAnswerGrading.ts";

const accepts = (expected, inputs) => {
  for (const input of inputs) assert.equal(gradeRuntimeAnswer(input, expected).correct, true, `${input} ≠ ${expected}`);
};
const rejects = (expected, inputs) => {
  for (const input of inputs) assert.equal(gradeRuntimeAnswer(input, expected).correct, false, `${input} = ${expected}`);
};

test("accepts spelling variants of the same running time", () => {
  accepts("$\\Theta(n^2)$", ["Theta(n^2)", "Theata(n²)", "theta(n*n)", "Θ(n²)", "θ( n^{2} )", "Thetha(2n^2)", "Θ(n^2+n)"]);
  accepts("$\\Theta(n\\lg n)$", ["Theta(nlgn)", "theta(n log n)", "Θ(n lg n)", "Θ(n log_2 n)", "Θ(lg(n) * n)"]);
  accepts("$O(n^2)$", ["O(n^2)", "O(n²)"]);
  accepts("$\\Omega(n)$", ["Omega(n)", "Ω(n)"]);
  accepts("$\\Theta(V+E)$", ["Theta(V+E)", "Theta(E+V)", "theta(e + v)"]);
  accepts("$\\Theta(d(n+k))$", ["Θ(dn+dk)", "Θ((k+n)d)"]);
  accepts("$O((V+E)\\lg V)$", ["O(E lg V + V lg V)", "O((E+V) log V)"]);
  accepts("$\\Theta(1+\\min(k,s))$", ["Θ(min(s,k))", "Θ(1 + min(k, s))"]);
  accepts("$\\Theta(2^n)$", ["Theta(2^n)"]);
  accepts("$O(\\alpha(n))$", ["O(α(n))", "O(alpha(n))"]);
  accepts("$\\Theta(1+\\alpha)$", ["Θ(1+α)", "theta(alpha + 1)"]);
});

test("keeps O, Ω and Θ apart and does not accept loose bounds", () => {
  rejects("$\\Theta(n^2)$", ["O(n^2)", "Ω(n^2)", "n^2", "Θ(n^3)", "Θ(n)", ""]);
  rejects("$O(n^2)$", ["Θ(n^2)", "O(n^3)", "O(n)"]);
  rejects("$\\Theta(n\\lg n)$", ["Θ(n)", "Θ(n^2)", "Θ(lg n)"]);
  rejects("$\\Theta(V+E)$", ["Θ(V*E)", "Θ(V)", "Θ(V^2+E)"]);
  rejects("$O(VE^2)$", ["O(V^2E)", "O(VE)"]);
  rejects("$O(E\\lg V)$", ["O(E lg E + V)", "O(V lg E)"]);
  assert.equal(gradeRuntimeAnswer("O(n)", "$\\Theta(n)$").reason, "wrong-notation");
  assert.equal(gradeRuntimeAnswer("n", "$\\Theta(n)$").reason, "missing-notation");
});

test("every asymptotic fasit in the card list grades itself as correct", () => {
  const asymptotic = runtimeCards.filter(({ answer }) => isAsymptoticAnswer(answer));
  assert.equal(asymptotic.length, runtimeCards.length - 4);
  for (const { slug, answer } of asymptotic) assert.equal(gradeRuntimeAnswer(answer, answer).correct, true, slug);
});
