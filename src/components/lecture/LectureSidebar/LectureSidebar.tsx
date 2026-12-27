import { BookOpen, Check, ChevronDown, Lock } from "lucide-react";
import { AccessMarker } from "../../content/AccessMarker/AccessMarker";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import type { Progress } from "../../../services/progress/progressService";
import "./LectureSidebar.css";

export type SidebarLecture = { key: string; heading: string; title: string; href: string; locked?: boolean; free?: boolean };
export type SidebarTheme = { id: number; title: string; href: string; progress?: Progress; locked?: boolean };

type Props = {
  subjectCode: string;
  lectures: SidebarLecture[];
  currentLectureKey: string;
  overviewHref: string;
  themes: SidebarTheme[];
  // null when the overview page is shown.
  activeThemeId: number | null;
};

// Body of the lecture sidebar: lecture switcher, overview, progress and theme list. The back link and hide button are in LectureLayout.
export function LectureSidebar({ subjectCode, lectures, currentLectureKey, overviewHref, themes, activeThemeId }: Props) {
  const current = lectures.find(lecture => lecture.key === currentLectureKey);
  const done = themes.filter(theme => theme.progress?.completed).length;
  const total = themes.length;
  const percent = total ? Math.round((done / total) * 100) : 0;
  // A lecture the user has not bought has no reading progress to show.
  const allLocked = total > 0 && themes.every(theme => theme.locked);
  const navRef = useRef<HTMLElement>(null);
  useRevealActiveTheme(navRef, [activeThemeId, currentLectureKey]);

  return (
    <>
      <LectureMenu subjectCode={subjectCode} lectures={lectures} current={current} />
      <a href={overviewHref} className={`lec-item lec-overview${activeThemeId === null ? " is-current" : ""}`}
        aria-current={activeThemeId === null ? "page" : undefined}>
        <BookOpen size={16} aria-hidden="true" />
        <span>Oversikt og læringsmål</span>
      </a>
      {!allLocked && <div className="lec-progress">
        <p className="lec-progress-row"><span aria-hidden="true">Temaer</span> <span>{done} av {total} lest</span></p>
        <div className="lec-progress-bar" role="progressbar" aria-label="Lest i forelesningen"
          aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}>
          <span style={{ width: `${percent}%` }} />
        </div>
      </div>}
      <div className="lec-scroll">
        <nav ref={navRef} aria-label="Temaer i forelesningen">
          <ol className="lec-list">
            {themes.map(theme => (
              <li key={theme.id}>
                <ThemeLink href={theme.href} current={theme.id === activeThemeId} progress={theme.progress} locked={theme.locked}>
                  {theme.title}
                </ThemeLink>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </>
  );
}

// Keeps the current theme in view inside the panel's own scroll area. It centres the theme when the theme changes,
// and again when the panel becomes visible (it is hidden on phones until opened). It never scrolls the page.
function useRevealActiveTheme(navRef: RefObject<HTMLElement | null>, deps: unknown[]) {
  useEffect(() => {
    const nav = navRef.current;
    const panel = nav?.closest<HTMLElement>(".lec-sidebar");
    const scrollArea = nav?.closest<HTMLElement>(".lec-scroll");
    if (!nav || !panel || !scrollArea) return;
    // On wide screens the theme list scrolls. On phones the whole panel scrolls.
    const container = getComputedStyle(scrollArea).overflowY === "visible" ? panel : scrollArea;
    // Only scrolls when the current theme is not fully visible. A theme that is already in view is left alone.
    const reveal = () => {
      const active = nav.querySelector<HTMLElement>(".lec-item.is-current");
      if (!active || container.clientHeight === 0) return;
      const box = container.getBoundingClientRect();
      const item = active.getBoundingClientRect();
      const visible = item.top >= box.top && item.bottom <= box.bottom;
      if (visible) return;
      container.scrollBy({ top: item.top - box.top - (container.clientHeight - item.height) / 2 });
    };
    reveal();
    if (typeof ResizeObserver === "undefined") return;
    let lastHeight = container.clientHeight;
    const observer = new ResizeObserver(() => {
      if (lastHeight === 0 && container.clientHeight > 0) reveal();
      lastHeight = container.clientHeight;
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps -- the deps are the values that change which theme is current.
}

// The lecture switcher. A native disclosure, so it works with keyboard and without script.
// The summary shows the subject and lecture number above the full name. The list shows number and name on separate lines.
function LectureMenu({ subjectCode, lectures, current }: { subjectCode: string; lectures: SidebarLecture[]; current?: SidebarLecture }) {
  return (
    <details className="lec-menu">
      <summary className="lec-menu-summary">
        <span className="lec-menu-text">
          <span className="lec-menu-heading">{subjectCode} · {current?.heading}</span>
          <span className="lec-menu-title">{current?.title}</span>
        </span>
        <ChevronDown size={18} aria-hidden="true" />
      </summary>
      <ul className="lec-menu-list">
        {lectures.map(lecture => (
          <li key={lecture.key}>
            <a href={lecture.href} aria-current={lecture.key === current?.key ? "true" : undefined}
              onClick={event => event.currentTarget.closest("details")?.removeAttribute("open")}>
              <span className="lec-menu-heading">{lecture.heading}</span>
              <span className="lec-menu-title">{lecture.title}</span>
              <AccessMarker locked={Boolean(lecture.locked)} free={Boolean(lecture.free)} labelled />
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

// One status circle per theme. The fill is the reading rating and the check is «lest». Both are shown independently:
// a rated but unread theme has a filled circle without a check, and a read but unrated theme has a grey circle with a check.
function StatusCircle({ progress }: { progress?: Progress }) {
  const rating = progress?.rating ?? 0;
  const completed = Boolean(progress?.completed);
  const classes = ["lec-status", rating ? `rating-stars-${rating}` : "", completed ? "is-read" : ""].filter(Boolean).join(" ");
  const label = [completed ? "Lest" : "Ikke lest", rating ? `vurdering ${rating}` : "ikke vurdert"].join(", ");
  return (
    <span className={classes} role="img" aria-label={label}>
      {completed && <Check size={10} strokeWidth={3.2} aria-hidden="true" />}
    </span>
  );
}

function ThemeLink({ href, current, progress, locked, children }: {
  href: string;
  current: boolean;
  progress?: Progress;
  locked?: boolean;
  children: ReactNode;
}) {
  const classes = ["lec-item", current ? "is-current" : "", locked ? "is-locked" : ""].filter(Boolean).join(" ");
  return (
    <a href={href} className={classes} aria-current={current ? "page" : undefined}>
      {locked ? <span className="lec-item-lock" role="img" aria-label="Låst"><Lock size={13} aria-hidden="true" /></span>
        : <StatusCircle progress={progress} />}
      <span className="lec-item-text">{children}</span>
    </a>
  );
}
