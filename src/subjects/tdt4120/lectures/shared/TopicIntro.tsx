// The opening of a topic: what the student must be able to do, and the problem an algorithm solves.
import type { ReactNode } from "react";
import { rt } from "../../../../components/lesson/teachingText";

/** What the student must be able to do in the topic, and why. */
export function TopicGoal({ goal, why }: { goal: ReactNode; why: ReactNode }) {
  return (
    <>
      <p><b>Må kunne:</b> {rt(goal)}</p>
      <p><b>Hvorfor:</b> {rt(why)}</p>
    </>
  );
}

/** Short introduction before a simulation. */
export function Problem({ problem, input, result }: { problem: ReactNode; input: ReactNode; result: ReactNode }) {
  return (
    <>
      <p><b>Problem:</b> {rt(problem)}</p>
      <p><b>Input:</b> {rt(input)}</p>
      <p><b>Resultat:</b> {rt(result)}</p>
    </>
  );
}
