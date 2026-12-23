import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./LectureTopicFooter.css";
import { buttonClass } from "../../ui/Button/buttonClass";

type Link = { href: string; label: string };

type Props = {
  // Lesestatus and egenvurdering for the current theme. Omit it where a theme has no progress, for example the overview.
  progress?: ReactNode;
  previous?: Link;
  next?: Link;
};

// Bottom of a learning page: read status and rating in one quiet row, then previous and next theme.
// Both pager buttons have the same height and an icon on the side they lead to. Next is the filled one.
export function LectureTopicFooter({ progress, previous, next }: Props) {
  return (
    <footer className="lec-footer" aria-label="Lesestatus og navigasjon mellom temaer">
      {progress}
      <nav className="nav-bottom lec-pager" aria-label="Bla mellom temaer">
        {previous
          ? <a href={previous.href} className={buttonClass("quiet")}><ChevronLeft aria-hidden="true" />{previous.label}</a>
          : <span />}
        {next
          ? <a href={next.href} className={buttonClass("primary")}>{next.label}<ChevronRight aria-hidden="true" /></a>
          : <span />}
      </nav>
    </footer>
  );
}
