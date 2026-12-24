import "./SubjectCard.css";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Check, Lock } from "lucide-react";
import { renderSubjectIcon } from "./subjectIcon";

type SubjectCardProps = {
  id: string;
  code: string;
  name: string;
  year?: number;
  color?: string;
  icon?: string;
  to?: string;
  isEmpty?: boolean;
  /** Shows the card muted without locking it. Empty subjects are always muted. */
  muted?: boolean;
  emptyText?: string;
  footer?: ReactNode;
  selection?: { selected: boolean; onToggle: () => void; disabled: boolean };
};

export const SubjectCard = ({
  id,
  code,
  name,
  year,
  color = "default",
  icon,
  to,
  isEmpty = false,
  muted = false,
  emptyText,
  footer,
  selection,
}: SubjectCardProps) => {
  const content = (
    <>
      <div className="subject-card-icon">
        {renderSubjectIcon(icon)}
      </div>

      <p className="subject-code">{code}</p>

      <h3>{name}</h3>

      {year && <p className="subject-year">{year}. år</p>}
    </>
  );

  if (selection) {
    return <button type="button" className={`ui-card subject-card subject-card-${color} subject-selection-card`}
      aria-pressed={selection.selected} onClick={selection.onToggle} disabled={selection.disabled}>
      {content}
      {selection.selected && <Check className="subject-selection-check" size={20} aria-hidden="true" />}
    </button>;
  }

  // Empty subjects are shown muted and are not links, so they cannot be opened.
  if (isEmpty) {
    return (
      <div className={`ui-card subject-card subject-card-${color} subject-card-muted subject-card-unavailable`}>
        <Lock className="subject-card-lock" size={16} aria-hidden="true" />

        {content}
        {emptyText && <p className="subject-card-empty-text">{emptyText}</p>}
        {footer}
      </div>
    );
  }

  if (footer) {
    return (
      <div className={`ui-card subject-card subject-card-${color}`}>
        <Link className="ui-card-link subject-card-link" to={to ?? `/fag/${id}`}>{content}</Link>
        {footer}
      </div>
    );
  }

  return (
    <Link
      to={to ?? `/fag/${id}`}
      className={`ui-card subject-card subject-card-${color}${muted ? " subject-card-muted" : ""}`}
    >
      {content}
    </Link>
  );
};
