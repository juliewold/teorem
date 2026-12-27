import "./SubjectPensum.css";
import { useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Check, ChevronDown } from "lucide-react";
import { ContentLink } from "../../auth/ContentAccess/ContentAccess";
import { AccessMarker } from "../../content/AccessMarker/AccessMarker";
import type { LectureAccess } from "../../../services/content/contentAccess.ts";
import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";
import type { PensumGroup, PensumItem } from "../../../hooks/useSubjectPensum";

type Progress = { completed: number; total: number };

type SubjectPensumProps = {
  groups: PensumGroup[];
  loading: boolean;
  error: boolean;
  /** A fuller structure view, such as the tema page with formulas and concepts. Lecture subjects have none:
   * this list is their table of contents. */
  all?: { href: string; label: string };
  link: (path: string) => string;
  /** Units that are marked as reviewed by the signed-in user. */
  reviewed?: ReadonlySet<string>;
  /** Resource progress per database topic. */
  topicProgress?: Map<string, Progress>;
  /** Which lectures are locked, and which are free samples. Units without offers have no marks. */
  access?: LectureAccess;
};

// The card shows the first few teaching themes as a preview. The rest open on request.
const PREVIEW_THEMES = 3;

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
 * The table of contents of a subject: two columns of lectures (or curriculum units) in pensum order,
 * separated by thin lines like the contents page of a book.
 * The cards are numbered 1, 2, 3 in pensum order. The lecture codes (F1, E1) stay in the addresses and data.
 * Each card previews its first teaching themes and can open the full list. Supporting material comes last,
 * unnumbered and apart from the pensum.
 */
export function SubjectPensum({ groups, loading, error, all, link, reviewed, topicProgress, access }: SubjectPensumProps) {
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set());
  const toggle = (id: string) => setOpen(current => {
    const next = new Set(current);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  const pensum = groups.filter(group => !group.supporting);
  const supporting = groups.filter(group => group.supporting);
  // The pensum is one continuous grid in pensum order. The main topic shows only as the colour of the number.

  const card = (item: PensumItem, group: PensumGroup, number?: number) => <SubjectTocLecture key={item.id} item={item} link={link}
    number={number} tone={group.supporting ? undefined : group.color}
    done={reviewed?.has(item.id) ?? false} progress={itemProgress(item, topicProgress)}
    open={open.has(item.id)} onToggle={() => toggle(item.id)}
    locked={access?.locked.has(item.id) ?? false} free={access?.free.has(item.id) ?? false} />;

  const numbered = pensum.flatMap(group => group.items.map(item => ({ item, group })));

  return <section className="subject-toc" id="pensum" aria-labelledby="subject-toc-title">
    <header className="subject-toc-header">
      <h2 id="subject-toc-title">Innhold</h2>
      {all && groups.length > 0 && <Link to={link(all.href)} className="subject-toc-all">{all.label}</Link>}
    </header>

    {error ? <p role="alert" className="subject-toc-message">Kunne ikke hente pensumstrukturen.</p>
      : loading ? <LoadingPlaceholder label="Laster pensum…" />
      : groups.length === 0 ? <p className="subject-toc-message">Pensumet er ikke publisert ennå.</p>
      : <>
        <ol className="subject-toc-grid">{numbered.map(({ item, group }, index) => card(item, group, index + 1))}</ol>
        {supporting.map(group => <div key={group.id} className="subject-toc-supporting">
          <h3 className="subject-toc-group-title">{group.title} {group.note && <span className="subject-toc-note">{group.note}</span>}</h3>
          <ul className="subject-toc-grid">{group.items.map(item => card(item, group))}</ul>
        </div>)}
      </>}
  </section>;
}

function SubjectTocLecture({ item, link, number, tone, done, progress, open, onToggle, locked, free }: {
  item: PensumItem;
  link: (path: string) => string;
  /** Course numbering in pensum order. Supporting material has none. */
  number?: number;
  /** The main topic's colour, used only in the number. */
  tone?: string;
  done: boolean;
  progress?: Progress;
  open: boolean;
  onToggle: () => void;
  locked: boolean;
  free: boolean;
}) {
  const themes = item.themes ?? [];
  // The preview shows teaching themes. Unnumbered themes, such as the summary, only appear in the full list.
  const preview = themes.filter(theme => theme.label).slice(0, PREVIEW_THEMES);
  const shown = open ? themes : preview;
  const listId = `subject-toc-themes-${item.id}`;
  return <li className={["subject-toc-lecture", done && "is-done", open && "is-open"].filter(Boolean).join(" ")} style={tone ? { "--tone": tone } as CSSProperties : undefined}>
    {number !== undefined && <span className="subject-toc-number">{number}.</span>}
    <div className="subject-toc-lecture-head">
      <ContentLink to={link(item.path)} className="subject-toc-lecture-title">{item.title}</ContentLink>
      <AccessMarker locked={locked} free={free} />
      {done && <Check className="subject-toc-check" size={16} aria-label="Gjennomgått" />}
    </div>

    {shown.length > 0 && <ul id={listId} className={open ? "subject-toc-themes is-full" : "subject-toc-themes"}>
      {shown.map(theme => <li key={theme.path}>
        <ContentLink to={link(theme.path)} className="subject-toc-theme">{theme.title}</ContentLink>
      </li>)}
    </ul>}

    {(themes.length > preview.length || progress) && <div className="subject-toc-lecture-foot">
      {themes.length > preview.length && <button type="button" className="subject-toc-more" aria-expanded={open}
        aria-controls={listId} onClick={onToggle}>
        {open ? "Vis færre temaer" : `Vis alle ${themes.length} temaer`}
        <ChevronDown size={14} aria-hidden="true" />
      </button>}
      {progress && <span className="subject-toc-count" aria-label={`${progress.completed} av ${progress.total} ressurser fullført`}>
        {progress.completed}/{progress.total}
      </span>}
    </div>}
  </li>;
}
