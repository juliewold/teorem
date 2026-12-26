import type { ReactNode } from "react";
import "./LectureContent.css";

// Shared pieces for the teaching on a topic page. The styles in LectureContent.css apply to every subject.

// A collapsible section in the calm overview style: a title row with a chevron and thin lines above and below.
// `tag` labels the source, for example «Eksamen 2023, oppgave 1e». `ownTag` marks own material, such as an illustration.
// `reveal` replaces the chevron with a button for answers: «Vis svar», and «Skjul svar» while it is open.
export function LectureFold({ title, tag, ownTag, open, onToggle, className, reveal, children }: {
  title: ReactNode;
  tag?: ReactNode;
  ownTag?: boolean;
  open?: boolean;
  /** Set when the caller needs to know about, or control, whether the fold is open. */
  onToggle?: (open: boolean) => void;
  className?: string;
  reveal?: { vis: string; skjul: string };
  children: ReactNode;
}) {
  return (
    <details className={["lec-fold", reveal && "is-knapp", className].filter(Boolean).join(" ")} open={open}
      onToggle={onToggle ? event => onToggle(event.currentTarget.open) : undefined}>
      <summary>
        <span className="lec-fold-title">
          {tag && <span className={ownTag ? "lec-fold-tag is-own" : "lec-fold-tag"}>{tag}</span>}
          <span>{title}</span>
        </span>
        {reveal && (
          <span className="lec-fold-knapp">
            <span className="lec-fold-knapp-vis">{reveal.vis}</span>
            <span className="lec-fold-knapp-skjul">{reveal.skjul}</span>
          </span>
        )}
      </summary>
      <div className="lec-fold-body">{children}</div>
    </details>
  );
}
