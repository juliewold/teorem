import "./SubjectCard.css";
import { Link } from "react-router-dom";
import { Lock } from "lucide-react";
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
  emptyText?: string;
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
  emptyText,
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

  // Empty subjects are shown muted and are not links, so they cannot be opened.
  if (isEmpty) {
    return (
      <div className={`subject-card subject-card-${color} subject-card-unavailable`}>
        <Lock className="subject-card-lock" size={16} aria-hidden="true" />

        {content}
        {emptyText && <p className="subject-card-empty-text">{emptyText}</p>}
      </div>
    );
  }

  return (
    <Link
      to={to ?? `/fag/${id}`}
      className={`subject-card subject-card-${color}`}
    >
      {content}
    </Link>
  );
};
