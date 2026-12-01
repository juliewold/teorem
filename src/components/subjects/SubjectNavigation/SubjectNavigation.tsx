import { useContext, useRef, useState, type MouseEvent } from "react";
import { Link, useLocation, useMatch, useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import { prepareNotesNavigation } from "../../../services/notes/notesNavigationEvents";
import "./SubjectNavigation.css";

const sections = [
  { label: "Oversikt", path: "", matches: [""] },
  { label: "Pensum", path: "pensum", matches: ["pensum", "tema", "forelesninger", "studieplan", "bok"] },
  { label: "Ressurser", path: "ressurser", matches: ["ressurser", "notater", "pdfs", "videoer"] },
  { label: "Øving", path: "oving", matches: ["oving", "flashcards", "oppgaver"] },
  { label: "Eksamen", path: "eksamen", matches: ["eksamen"] },
];

export const SubjectNavigation = () => {
  const { user } = useContext(AuthContext);
  const { needsSubjectSetup, isLoadingSemesterSubjects } = useSemesterSubjects();
  const match = useMatch("/fag/:subjectId/*");
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const pendingNavigation = useRef(false);
  const [saveErrorRoute, setSaveErrorRoute] = useState("");
  if (!user || needsSubjectSetup || isLoadingSemesterSubjects || !match?.params.subjectId) return null;

  const current = match.params["*"]?.split("/")[0] ?? "";
  const base = `/fag/${encodeURIComponent(match.params.subjectId)}`;

  const changeSection = async (event: MouseEvent<HTMLAnchorElement>, to: string) => {
    if (current !== "notater" || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (pendingNavigation.current) return;
    pendingNavigation.current = true;
    try {
      if (await prepareNotesNavigation()) {
        setSaveErrorRoute("");
        navigate(to);
      } else {
        setSaveErrorRoute(pathname);
      }
    } finally {
      pendingNavigation.current = false;
    }
  };

  return (
    <nav className="subject-navigation" aria-label="Fagnavigasjon">
      <div className="site-container">
        {sections.map(({ label, path, matches }) => {
          const to = path ? `${base}/${path}` : base;
          return <Link key={label} to={to} onClick={event => void changeSection(event, to)} aria-current={pathname === to ? "page" : matches.includes(current) ? "location" : undefined}>{label}</Link>;
        })}
        {saveErrorRoute === pathname && <p role="alert">Notatet kunne ikke lagres. Rett feilen før du bytter side.</p>}
      </div>
    </nav>
  );
};
