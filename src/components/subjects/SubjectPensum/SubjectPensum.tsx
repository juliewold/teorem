import "./SubjectPensum.css";
import { useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Check, ChevronDown } from "lucide-react";
import { ContentLink } from "../../auth/ContentAccess/ContentAccess";
import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";
import type { PensumGroup, PensumItem } from "../../../hooks/useSubjectPensum";

type Progress = { completed: number; total: number };

type SubjectPensumProps = {
  groups: PensumGroup[];
  loading: boolean;
  error: boolean;
  /** The full structure view, such as the lecture overview or the tema page. */
  allHref: string;
  /** Label for the link to the full structure view. */
  allLabel: string;
  link: (path: string) => string;
  /** Units that are marked as reviewed by the signed-in user. */
  reviewed?: Set<string>;
  /** Resource progress per database topic. */
  topicProgress?: Map<string, Progress>;
};

function itemProgress(item: PensumItem, topicProgress?: Map<string, Progress>): Progress | undefined {
  if (!item.topicIds || !topicProgress) return undefined;
  let completed = 0;
  let total = 0;
  for (const id of item.topicIds) {
    const progress = topicProgress.get(id);
    if (progress) { completed += progress.completed; total += progress.total; }
  }
  return total > 0 ? { completed, total } : undefined;
}

/**
 * The table of contents of a subject: the lectures (or curriculum units) grouped by main topic.
 * Every group is visible, so the whole course reads as one list. A lecture opens to show its themes,
 * and each theme links straight to its page. Supporting material comes last, apart from the pensum.
 */
export function SubjectPensum({ groups, loading, error, allHref, allLabel, link, reviewed, topicProgress }: SubjectPensumProps) {
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set());
  const toggle = (id: string) => setOpen(current => {
    const next = new Set(current);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  const pensum = groups.filter(group => !group.supporting);
  const supporting = groups.filter(group => group.supporting);
  // A single group needs no heading: the section title already says what the list is.
  const showGroupTitles = pensum.length > 1;

  const renderGroup = (group: PensumGroup) => <div key={group.id} className="subject-toc-group"
    style={group.color ? { "--tone": group.color } as CSSProperties : undefined}>
    {(showGroupTitles || group.supporting) && <h3 className="subject-toc-group-title">{group.title}</h3>}
    {group.supporting && <p className="subject-toc-note">Ikke ordinært eksamenspensum.</p>}
    <ol className="subject-toc-items">
      {group.items.map(item => <SubjectTocItem key={item.id} item={item} link={link}
        done={reviewed?.has(item.id) ?? false} progress={itemProgress(item, topicProgress)}
        open={open.has(item.id)} onToggle={() => toggle(item.id)} />)}
    </ol>
  </div>;

  return <section className="subject-toc" id="pensum" aria-labelledby="subject-toc-title">
    <header className="subject-toc-header">
      <h2 id="subject-toc-title">Innhold</h2>
      {groups.length > 0 && <Link to={link(allHref)} className="subject-toc-all">{allLabel}</Link>}
    </header>

    {error ? <p role="alert" className="subject-toc-message">Kunne ikke hente pensumstrukturen.</p>
      : loading ? <LoadingPlaceholder label="Laster pensum…" />
      : groups.length === 0 ? <p className="subject-toc-message">Pensumet er ikke publisert ennå.</p>
      : <>
        {pensum.map(renderGroup)}
        {supporting.length > 0 && <div className="subject-toc-supporting">{supporting.map(renderGroup)}</div>}
      </>}
  </section>;
}

function SubjectTocItem({ item, link, done, progress, open, onToggle }: {
  item: PensumItem;
  link: (path: string) => string;
  done: boolean;
  progress?: Progress;
  open: boolean;
  onToggle: () => void;
}) {
  const themes = item.themes ?? [];
  const panelId = `subject-toc-themes-${item.id}`;
  return <li className={open ? "subject-toc-item is-open" : "subject-toc-item"}>
    <div className="subject-toc-row">
      <ContentLink to={link(item.path)} className={done ? "subject-toc-link is-done" : "subject-toc-link"}>
        {item.code && <span className="subject-toc-code">{item.code}</span>}
        <span className="subject-toc-title">{item.title}</span>
        {progress && <span className="subject-toc-count" aria-label={`${progress.completed} av ${progress.total} ressurser fullført`}>
          {progress.completed}/{progress.total}
        </span>}
        {done && <Check className="subject-toc-check" size={15} aria-label="Gjennomgått" />}
      </ContentLink>
      {themes.length > 0 && <button type="button" className="subject-toc-toggle" aria-expanded={open} aria-controls={panelId}
        aria-label={`${open ? "Skjul" : "Vis"} temaer i ${item.code ? `${item.code}: ` : ""}${item.title}`} onClick={onToggle}>
        <span className="subject-toc-toggle-count" aria-hidden="true">{themes.length}</span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>}
    </div>
    {open && themes.length > 0 && <ul id={panelId} className="subject-toc-themes">
      {themes.map(theme => <li key={theme.path}>
        <ContentLink to={link(theme.path)} className="subject-toc-theme">
          <span className="subject-toc-theme-label">{theme.label}</span>
          <span>{theme.title}</span>
        </ContentLink>
      </li>)}
    </ul>}
  </li>;
}
