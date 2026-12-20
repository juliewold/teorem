import type { ReactNode } from "react";
import "./LectureContent.css";

// Shared pieces for the teaching on a topic page. The styles in LectureContent.css apply to every subject.

// A collapsible section in the calm overview style: a title row with a chevron and thin lines above and below.
// `tag` labels the source, for example «Eksamen 2023, oppgave 1e». `ownTag` marks own material, such as an illustration.
export function LectureFold({ title, tag, ownTag, open, className, children }: {
  title: ReactNode;
  tag?: ReactNode;
  ownTag?: boolean;
  open?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <details className={["lec-fold", className].filter(Boolean).join(" ")} open={open}>
      <summary>
        <span className="lec-fold-title">
          {tag && <span className={ownTag ? "lec-fold-tag is-own" : "lec-fold-tag"}>{tag}</span>}
          <span>{title}</span>
        </span>
      </summary>
      <div className="lec-fold-body">{children}</div>
    </details>
  );
}

// The label of a play/pause button. Both labels take up room, so the button keeps its width and the buttons after it
// stay in place between steps.
export function SimPlayLabel({ playing, play = "▶ Spill av", pause = "⏸ Pause" }: { playing: boolean; play?: string; pause?: string }) {
  return (
    <span className="lec-sim-toggle">
      <span aria-hidden={playing ? "true" : undefined}>{play}</span>
      <span aria-hidden={playing ? undefined : "true"}>{pause}</span>
    </span>
  );
}
