import { useLayoutEffect, useRef, type ReactNode } from "react";
import { ChevronLeft, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import "./LectureLayout.css";

type Props = {
  // Shown beside the «Vis temaer» button. Leave it empty where the page has its own lecture heading (the overview).
  heading?: string;
  backHref: string;
  backLabel: string;
  sidebar: ReactNode;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  children: ReactNode;
};

// The lecture panel starts directly under the global top bar. Its top row holds the back link and the hide button.
// When the panel is hidden, the content takes the full width and a show button sits above the content.
// The panel is only hidden with CSS, so its links stay in the page.
export function LectureLayout({ heading, backHref, backLabel, sidebar, sidebarOpen, onToggleSidebar, children }: Props) {
  const layoutRef = useRef<HTMLDivElement>(null);

  // The panel sticks just below the global top bar. Its height is measured, so it follows wrapping on narrow screens.
  // Near the bottom the panel shrinks to the space left at the end of the rail, so its top never goes behind the top bar.
  useLayoutEffect(() => {
    const layout = layoutRef.current;
    const topbar = document.querySelector<HTMLElement>(".app-topbar");
    const rail = layout?.querySelector<HTMLElement>(".lec-rail");
    if (!layout || !topbar || !rail) return;
    const applyTop = () => layout.style.setProperty("--lec-top", `${topbar.offsetHeight}px`);
    // The panel is as tall as the space between the top bar and the end of the rail. Only the theme list gives up space.
    // Only writes when the value changes, so scrolling does not restyle the panel on every frame.
    let lastHeight = "";
    const applyHeight = () => {
      const top = topbar.offsetHeight;
      const full = window.innerHeight - top;
      const available = Math.max(0, Math.min(full, rail.getBoundingClientRect().bottom - top));
      const next = `${Math.floor(available)}px`;
      if (next === lastHeight) return;
      lastHeight = next;
      layout.style.setProperty("--lec-panel-h", next);
    };
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(applyHeight);
    };
    const onResize = () => { applyTop(); applyHeight(); };
    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(onResize);
    observer?.observe(topbar);
    // The rail also changes size when the panel is shown or hidden, and when the content grows or shrinks.
    observer?.observe(rail);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
    };
  }, []);

  return (
    <div ref={layoutRef} className={`lec-layout ${sidebarOpen ? "is-sidebar-open" : "is-sidebar-closed"}`}>
      <div className="lec-rail">
        <aside id="lec-sidebar" className="lec-sidebar" aria-label="Forelesning og temaer">
          <div className="lec-sidebar-top">
            <a className="back-link lec-back" href={backHref}>
              <ChevronLeft size={16} aria-hidden="true" />
              {backLabel}
            </a>
            <button type="button" className="lec-icon-btn" aria-label="Skjul temaer" aria-expanded={sidebarOpen}
              aria-controls="lec-sidebar" onClick={onToggleSidebar}>
              <PanelLeftClose size={18} aria-hidden="true" />
            </button>
          </div>
          {sidebar}
        </aside>
      </div>
      <div className="lec-main">
        {!sidebarOpen && (
          <div className="lec-toolbar">
            <button type="button" className="lec-toggle" aria-expanded={false} aria-controls="lec-sidebar" onClick={onToggleSidebar}>
              <PanelLeftOpen size={18} aria-hidden="true" />
              <span>Vis temaer</span>
            </button>
            {heading && <p className="lec-kicker">{heading}</p>}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
