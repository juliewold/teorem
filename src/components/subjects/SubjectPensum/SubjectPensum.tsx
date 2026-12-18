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
  link: (path: string) => string;
  /** Units that are marked as reviewed by the signed-in user. */
  reviewed?: Set<string>;
  /** Resource progress per database topic. */
  topicProgress?: Map<string, Progress>;
};

// Lecture groups show their span, such as F1–F2, which tells the reader what the group covers.
function groupRange(group: PensumGroup) {
  const first = group.items[0]?.code;
  const last = group.items.at(-1)?.code;
  if (!first || !last) return `${group.items.length}`;
  return first === last ? first : `${first}–${last}`;
}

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

export function SubjectPensum({ groups, loading, error, allHref, link, reviewed, topicProgress }: SubjectPensumProps) {
  // Groups start closed, so the overview stays short. The reader opens the part they need.
  const [openState, setOpenState] = useState<Record<string, boolean>>({});
  const isOpen = (id: string) => openState[id] ?? false;
  const toggle = (id: string) => setOpenState(current => ({ ...current, [id]: !isOpen(id) }));

  return <section className="subject-pensum" id="pensum" aria-labelledby="subject-pensum-title">
    <header className="subject-pensum-header">
      <h2 id="subject-pensum-title">Pensum</h2>
      {groups.length > 0 && <Link to={link(allHref)} className="subject-pensum-all">Vis alle →</Link>}
    </header>

    {error ? <p role="alert" className="subject-pensum-message">Kunne ikke hente pensumstrukturen.</p>
      : loading ? <LoadingPlaceholder label="Laster pensum…" />
      : groups.length === 0 ? <p className="subject-pensum-message">Pensumet er ikke publisert ennå.</p>
      : <div className="subject-pensum-groups">
        {groups.map((group, index) => {
          const open = isOpen(group.id);
          const panelId = `pensum-group-${index}`;
          const doneCount = reviewed ? group.items.filter(item => reviewed.has(item.id)).length : 0;
          return <div key={group.id} className="subject-pensum-group" style={group.color ? { "--tone": group.color } as CSSProperties : undefined}>
            <button type="button" className="subject-pensum-group-toggle" aria-expanded={open} aria-controls={panelId}
              onClick={() => toggle(group.id)}>
              <span className="subject-pensum-group-bar" aria-hidden="true" />
              <span className="subject-pensum-group-title">{group.title}</span>
              <span className="subject-pensum-group-count">
                {reviewed ? `${doneCount}/${group.items.length}` : groupRange(group)}
              </span>
              <ChevronDown className={open ? "subject-pensum-chevron is-open" : "subject-pensum-chevron"} size={16} aria-hidden="true" />
            </button>
            {open && <ul id={panelId} className="subject-pensum-items">
              {group.items.map(item => {
                const done = reviewed?.has(item.id) ?? false;
                const progress = itemProgress(item, topicProgress);
                return <li key={item.id}>
                  <ContentLink to={link(item.path)} className={done ? "subject-pensum-item is-done" : "subject-pensum-item"}>
                    <span className="subject-pensum-code">{item.code}</span>
                    <span className="subject-pensum-item-title">{item.title}</span>
                    {progress && <span className="subject-pensum-item-count" aria-label={`${progress.completed} av ${progress.total} ressurser fullført`}>
                      {progress.completed}/{progress.total}
                    </span>}
                    {done && <Check className="subject-pensum-check" size={15} aria-label="Gjennomgått" />}
                  </ContentLink>
                </li>;
              })}
            </ul>}
          </div>;
        })}
      </div>}
  </section>;
}
