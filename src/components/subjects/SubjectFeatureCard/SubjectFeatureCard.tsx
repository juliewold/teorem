import "./SubjectFeatureCard.css";
import { ContentLink } from "../../auth/ContentAccess/ContentAccess";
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
  type LucideIcon,
} from "lucide-react";

type SubjectFeatureCardProps = {
  title: string;
  description: string;
  link: string;
  isEmpty?: boolean;
  summary?: string;
  icon?: LucideIcon;
  canOpenUnpublished?: boolean;
};

export const SubjectFeatureCard = ({
  title,
  description,
  link,
  isEmpty = false,
  summary,
  icon: Icon,
  canOpenUnpublished = false,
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

      case "Eksamen":
      case "Tidligere eksamener":
        return <GraduationCap size={24} />;

      case "Forelesningsnotater":
        return <FileText size={24} />;

      case "Studieplan og bøker":
      case "Pensumgjennomgang":
      case "Pensum":
        return <ClipboardList size={24} />;

      default:
        return <BookOpen size={24} />;
    }
  };
  const content = <>
    <div className="subject-feature-icon">{Icon ? <Icon size={24} /> : getIcon()}</div>
    <div className="subject-feature-copy">
      <h3>{title}</h3>
      <p>{description}</p>
      {summary && <span className="subject-feature-count">{summary}</span>}
    </div>
  </>;

  const appearance = isEmpty ? "ui-card subject-feature-card subject-feature-card-empty" : "ui-card subject-feature-card";
  const locked = isEmpty && !canOpenUnpublished;
  const indicator = locked
    ? <Lock className="subject-feature-lock" size={14} aria-hidden="true" />
    : <ChevronRight className="subject-feature-link" size={18} aria-hidden="true" />;
  return locked
    ? <div className={appearance}>{content}{indicator}</div>
    : <ContentLink to={link} className={appearance}>{content}{indicator}</ContentLink>;
};
