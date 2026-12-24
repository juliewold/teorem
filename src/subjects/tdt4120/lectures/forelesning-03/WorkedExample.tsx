import type { ReactNode } from "react";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { LessonSteps, type LessonStep } from "../../../../components/lesson/LessonSteps/LessonSteps";
import { rt } from "../../../../components/lesson/teachingText";

type Props = {
  title: string;
  task: string;
  find: string;
  steps: readonly LessonStep[];
  answer: string;
  /** Why the answer is complete, so the student knows when to stop. */
  done: string;
  figure?: ReactNode;
};

/** A recurrence solved from start to finish. The title shows the recurrence, so the student can try it before opening. */
export function WorkedExample({ title, task, find, steps, answer, done, figure }: Props) {
  return (
    <LectureFold title={rt("Eksempel: " + title)}>
      <p><b>Oppgave:</b> {rt(task)}</p>
      <p><b>Vi skal finne:</b> {rt(find)}</p>
      {figure}
      <LessonSteps steps={steps} />
      <p><b>Svar:</b> {rt(answer)}</p>
      <p><b>Hvorfor er vi ferdige?</b> {rt(done)}</p>
    </LectureFold>
  );
}
