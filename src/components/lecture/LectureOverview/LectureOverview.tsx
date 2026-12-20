import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import "./LectureOverview.css";

// Shared building blocks for the lecture pages in every subject: the first page («Oversikt og læringsmål») and the
// heading and learning goals of each topic page.
// Order on the page: header, short introduction, one compact figure where it helps, then closed sections for
// learning goals, curriculum and other reference material. No cards or frames: sections are separated by thin lines.

export function LectureOverviewHeader({ kicker, title }: { kicker: string; title: string }) {
  return (
    <header className="lec-ov-head">
      <p className="lec-ov-kicker">{kicker}</p>
      <h1 className="lec-ov-title">{title}</h1>
    </header>
  );
}

export function LectureOverviewIntro({ children }: { children: ReactNode }) {
  return <div className="lec-ov-intro">{children}</div>;
}

// One teaching figure, kept compact: it never grows wider than the text column and scrolls sideways on phones.
export function LectureOverviewFigure({ children, caption }: { children: ReactNode; caption?: ReactNode }) {
  return (
    <figure className="lec-ov-figure">
      <div className="lec-ov-figure-body">{children}</div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

// A closed-by-default section. A group of them reads as one list separated by thin lines.
export function LectureOverviewSection({ title, meta, children }: { title: string; meta?: string; children: ReactNode }) {
  return (
    <details className="lec-ov-section">
      <summary>
        <ChevronRight className="lec-ov-chevron" size={16} aria-hidden="true" />
        <span className="lec-ov-section-title">{title}</span>
        {meta && <span className="lec-ov-section-meta">{meta}</span>}
      </summary>
      <div className="lec-ov-section-body">{children}</div>
    </details>
  );
}

export function LectureOverviewSections({ children }: { children: ReactNode }) {
  return <div className="lec-ov-sections">{children}</div>;
}

export type LectureGoal = {
  code: string;
  text: ReactNode;
  priority?: boolean; // Shown as «!» before the code, as in the curriculum booklet.
  note?: ReactNode;
  links: { href: string; label: string }[];
};

// Learning goals as a plain list: code, the full goal text with any note, and links to the topics that teach it.
export function LectureGoalList({ goals }: { goals: LectureGoal[] }) {
  return (
    <ol className="lec-goals">
      {goals.map((goal, i) => (
        <li key={goal.code + "-" + i} className="lec-goal">
          <span className="lec-goal-code">
            {goal.priority && <span className="lec-goal-prio" title="Prioritert mål">!</span>}
            {goal.code}
          </span>
          <div className="lec-goal-main">
            <p className="lec-goal-text">{goal.text}</p>
            {goal.note && <p className="lec-goal-note">{goal.note}</p>}
            {goal.links.length > 0 && (
              <p className="lec-goal-links">
                {goal.links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

// The learning goals of one topic page: one closed section above the teaching, with the full original goals.
export function LectureTopicGoals({ goals }: { goals: Omit<LectureGoal, "links">[] }) {
  if (goals.length === 0) return null;
  return (
    <div className="lec-topic-goals">
      <LectureOverviewSections>
        <LectureOverviewSection title="Læringsmål" meta={goals.length === 1 ? "1 mål" : `${goals.length} mål`}>
          <LectureGoalList goals={goals.map(goal => ({ ...goal, links: [] }))} />
          {goals.some(goal => goal.priority) && <p className="lec-ov-small">! markerer prioriterte mål i pensumheftet.</p>}
        </LectureOverviewSection>
      </LectureOverviewSections>
    </div>
  );
}
