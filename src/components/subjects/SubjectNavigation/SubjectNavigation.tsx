import { useContext, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { Link, useLocation, useMatch, useNavigate, useNavigationType } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import { prepareNotesNavigation } from "../../../services/notes/notesNavigationEvents";
import { subjectOrigin, withSubjectOrigin } from "../../../services/subjects/subjectOrigin";
import "./SubjectNavigation.css";

const sections = [
  { label: "Oversikt", path: "", matches: [""] },
  { label: "Pensum", path: "pensum", matches: ["pensum", "tema", "forelesninger", "studieplan", "bok"] },
  { label: "Ressurser", path: "ressurser", matches: ["ressurser", "notater", "pdfs", "videoer"] },
  { label: "Øving", path: "oving", matches: ["oving", "flashcards", "oppgaver"] },
  { label: "Eksamen", path: "eksamen", matches: ["eksamen"] },
];

export const SubjectNavigation = () => {
  const { user, isLoading } = useContext(AuthContext);
  const { needsSubjectSetup, isLoadingSemesterSubjects } = useSemesterSubjects();
  const match = useMatch("/fag/:subjectId/*");
  const { pathname, search, hash, state } = useLocation();
  const navigate = useNavigate();
  const navigationType = useNavigationType();
  const previous = useRef<{ subjectId?: string; search: string }>(undefined);
  const pendingNavigation = useRef(false);
  const [saveErrorRoute, setSaveErrorRoute] = useState("");
  const subjectId = match?.params.subjectId;
  const explicitOrigin = new URLSearchParams(search).has("fra");
  const inheritedSearch = navigationType !== "POP" && subjectId && previous.current?.subjectId === subjectId
    ? previous.current.search
    : "";
  const originSearch = explicitOrigin ? search : inheritedSearch;

  useLayoutEffect(() => {
    previous.current = { subjectId, search: originSearch };
    if (subjectId && !explicitOrigin && originSearch) {
      navigate(withSubjectOrigin(pathname + search + hash, originSearch), { replace: true, state });
    }
  }, [subjectId, explicitOrigin, originSearch, pathname, search, hash, state, navigate]);

  if (isLoading || (user && (needsSubjectSetup || isLoadingSemesterSubjects)) || !subjectId) return null;

  const current = match.params["*"]?.split("/")[0] ?? "";
  const base = `/fag/${encodeURIComponent(subjectId)}`;
  const origin = subjectOrigin(originSearch);

  const changeSection = async (event: MouseEvent<HTMLAnchorElement>, to: string) => {
    if (!user || current !== "notater" || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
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
    <div className="subject-navigation">
      <div className="site-container subject-navigation-return">
        <Link to={origin.to} onClick={event => void changeSection(event, origin.to)}>← {origin.label}</Link>
      </div>
      <nav className="site-container" aria-label="Fagnavigasjon">
        {sections.map(({ label, path, matches }) => {
          const target = path ? `${base}/${path}` : base;
          const to = withSubjectOrigin(target, originSearch);
          return <Link key={label} to={to} onClick={event => void changeSection(event, to)} aria-current={pathname === target ? "page" : matches.includes(current) ? "location" : undefined}>{label}</Link>;
        })}
        {saveErrorRoute === pathname && <p role="alert">Notatet kunne ikke lagres. Rett feilen før du bytter side.</p>}
      </nav>
    </div>
  );
};
