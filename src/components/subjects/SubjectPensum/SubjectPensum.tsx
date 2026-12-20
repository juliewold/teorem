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
 * The table of contents of a subject: a grid of lecture (or curriculum unit) cards, grouped by main topic.
 * The cards are numbered 1, 2, 3 in pensum order. The lecture codes (F1, E1) stay in the addresses and data.
 * Each card previews its first teaching themes and can open the full list. Supporting material comes last,
 * unnumbered and apart from the pensum.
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
  // The pensum is one continuous grid in pensum order, so main topics do not leave gaps in it.
  // Each card names its main topic instead, when the subject has more than one.
  const showTopics = pensum.length > 1;

  const card = (item: PensumItem, group: PensumGroup, number?: number) => <SubjectTocCard key={item.id} item={item} link={link}
    number={number} topic={showTopics && !group.supporting ? group.title : undefined}
    tone={group.supporting ? undefined : group.color}
    done={reviewed?.has(item.id) ?? false} progress={itemProgress(item, topicProgress)}
    open={open.has(item.id)} onToggle={() => toggle(item.id)} />;

  const numbered = pensum.flatMap(group => group.items.map(item => ({ item, group })));

  return <section className="subject-toc" id="pensum" aria-labelledby="subject-toc-title">
    <header className="subject-toc-header">
      <h2 id="subject-toc-title">Innhold</h2>
      {groups.length > 0 && <Link to={link(allHref)} className="subject-toc-all">{allLabel}</Link>}
    </header>

    {error ? <p role="alert" className="subject-toc-message">Kunne ikke hente pensumstrukturen.</p>
      : loading ? <LoadingPlaceholder label="Laster pensum…" />
      : groups.length === 0 ? <p className="subject-toc-message">Pensumet er ikke publisert ennå.</p>
      : <>
        <ol className="subject-toc-grid">{numbered.map(({ item, group }, index) => card(item, group, index + 1))}</ol>
        {supporting.map(group => <div key={group.id} className="subject-toc-supporting">
          <h3 className="subject-toc-group-title">{group.title} <span className="subject-toc-note">Ikke ordinært eksamenspensum</span></h3>
          <ul className="subject-toc-grid">{group.items.map(item => card(item, group))}</ul>
        </div>)}
      </>}
  </section>;
}

function SubjectTocCard({ item, link, number, topic, tone, done, progress, open, onToggle }: {
  item: PensumItem;
  link: (path: string) => string;
  /** Course numbering in pensum order. Supporting material has none. */
  number?: number;
  /** The main topic the lecture belongs to. */
  topic?: string;
  /** The main topic's colour, used sparingly in the card. */
  tone?: string;
  done: boolean;
  progress?: Progress;
  open: boolean;
  onToggle: () => void;
}) {
  const themes = item.themes ?? [];
  // The preview shows teaching themes. Unnumbered themes, such as the summary, only appear in the full list.
  const preview = themes.filter(theme => theme.label).slice(0, PREVIEW_THEMES);
  const shown = open ? themes : preview;
  const listId = `subject-toc-themes-${item.id}`;
  return <li className={["subject-toc-card", done && "is-done", open && "is-open"].filter(Boolean).join(" ")} style={tone ? { "--tone": tone } as CSSProperties : undefined}>
    {topic && <p className="subject-toc-topic"><span className="subject-toc-topic-dot" aria-hidden="true" />{topic}</p>}
    <div className="subject-toc-card-head">
      {number !== undefined && <span className="subject-toc-number">{number}.</span>}
      <ContentLink to={link(item.path)} className="subject-toc-card-title">{item.title}</ContentLink>
      {done && <Check className="subject-toc-check" size={16} aria-label="Gjennomgått" />}
    </div>

    {shown.length > 0 && <ul id={listId} className={open ? "subject-toc-themes is-full" : "subject-toc-themes"}>
      {shown.map(theme => <li key={theme.path}>
        <ContentLink to={link(theme.path)} className="subject-toc-theme">{theme.title}</ContentLink>
      </li>)}
    </ul>}

    {(themes.length > preview.length || progress) && <div className="subject-toc-card-foot">
      {themes.length > preview.length && <button type="button" className="subject-toc-more" aria-expanded={open}
        aria-controls={listId} onClick={onToggle}>
        {open ? "Vis færre" : `Alle ${themes.length} temaer`}
        <ChevronDown size={14} aria-hidden="true" />
      </button>}
      {progress && <span className="subject-toc-count" aria-label={`${progress.completed} av ${progress.total} ressurser fullført`}>
        {progress.completed}/{progress.total}
      </span>}
    </div>}
  </li>;
}
