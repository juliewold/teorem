import type { ReactNode } from "react";
import { rt } from "../teachingText";
import "./LessonNote.css";

// A short text stands on the same line as the name. Lists and paragraphs inside `children` go below it.

/** «Husk»: a rule the student should remember and use without looking it up. */
export function Reminder({ children }: { children: ReactNode }) {
  return <div className="teaching-note"><strong>Husk:</strong> {rt(children)}</div>;
}

/** «Vanlig feil»: first what students do wrong, then what is right. */
export function CommonMistake({ several = false, children }: { several?: boolean; children: ReactNode }) {
  return <div className="teaching-note is-mistake"><strong>{several ? "Vanlige feil:" : "Vanlig feil:"}</strong> {rt(children)}</div>;
}
