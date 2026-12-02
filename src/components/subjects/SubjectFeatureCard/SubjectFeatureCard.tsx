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
} from "lucide-react";

type SubjectFeatureCardProps = {
  title: string;
  description: string;
  link: string;
  isEmpty?: boolean;
  summary?: string;
};

export const SubjectFeatureCard = ({
  title,
  description,
  link,
  isEmpty = false,
  summary,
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

      case "Studieplan og bøker":
      case "Pensumgjennomgang":
      case "Pensum":
        return <ClipboardList size={24} />;

      default:
        return <BookOpen size={24} />;
    }
  };
  const content = <>
    <div className="subject-feature-icon">{getIcon()}</div>
    <div className="subject-feature-copy">
      <h3>{title}</h3>
      <p>{description}</p>
      {summary && <span className="subject-feature-count">{summary}</span>}
    </div>
  </>;

  const appearance = isEmpty ? "subject-feature-card subject-feature-card-empty" : "subject-feature-card";
  const indicator = isEmpty
    ? <Lock className="subject-feature-lock" size={14} aria-hidden="true" />
    : <ChevronRight className="subject-feature-link" size={18} aria-hidden="true" />;
  return isEmpty
    ? <div className={appearance}>{content}{indicator}</div>
    : <ContentLink to={link} className={appearance}>{content}{indicator}</ContentLink>;
};
