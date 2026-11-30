import "./SubjectFeatureCard.css";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Brain,
  Video,
  FileText,
  GraduationCap,
  ClipboardList,
  ListChecks,
  ChevronRight,
  Lock,
} from "lucide-react";

type SubjectFeatureCardProps = {
  title: string;
  description: string;
  link: string;
  isEmpty?: boolean;
  emptyText?: string;
};

export const SubjectFeatureCard = ({
  title,
  description,
  link,
  isEmpty = false,
  emptyText = "Ikke tilgjengelig ennå",
}: SubjectFeatureCardProps) => {
  const getIcon = () => {
    switch (title) {
      case "Notater":
        return <BookOpen size={24} />;

      case "Flashcards":
        return <Brain size={24} />;

      case "Oppgaver":
        return <ListChecks size={24} />;

      case "Videoer":
        return <Video size={24} />;

      case "Tidligere eksamener":
        return <GraduationCap size={24} />;

      case "Forelesningsnotater":
        return <FileText size={24} />;

      case "Pensum":
        return <ClipboardList size={24} />;

      default:
        return <BookOpen size={24} />;
    }
  };
  if (isEmpty) {
    return (
      <div
        className="subject-feature-card subject-feature-card-empty"
        data-tooltip="Dette området har ikke innhold ennå"
      >
        <Lock className="subject-feature-lock" size={14} aria-hidden="true" />

        <div className="subject-feature-icon">{getIcon()}</div>

        <h3>{title}</h3>

        <p>{description}</p>

        <span className="subject-feature-empty-text">{emptyText}</span>
      </div>
    );
  }

  return (
    <Link to={link} className="subject-feature-card">
      <div className="subject-feature-icon">{getIcon()}</div>

      <h3>{title}</h3>

      <p>{description}</p>

      <span className="subject-feature-link">
        Åpne
        <ChevronRight size={18} />
      </span>
    </Link>
  );
};
