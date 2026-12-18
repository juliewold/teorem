import type { ReactNode } from "react";
import "./LectureTopicFooter.css";

type Link = { href: string; label: string };

type Props = {
  // Lesestatus and egenvurdering for the current theme. Omit it where a theme has no progress, for example the overview.
  progress?: ReactNode;
  previous?: Link;
  next?: Link;
};

// Bottom of a learning page: read status and rating first, then previous and next theme.
export function LectureTopicFooter({ progress, previous, next }: Props) {
  return (
    <footer className="lec-footer" aria-label="Lesestatus og navigasjon mellom temaer">
      {progress}
      <nav className="nav-bottom lec-pager" aria-label="Bla mellom temaer">
        {previous
          ? <a href={previous.href} className="lec-pager-link">◀ {previous.label}</a>
          : <span />}
        {next
          ? <a href={next.href} className="lec-pager-link is-primary">{next.label} ▶</a>
          : <span />}
      </nav>
    </footer>
  );
}
