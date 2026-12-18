import { conceptSubjectSource } from "../../../services/subjects/conceptSubjectSource";
import { subjectConfig } from "../../../services/subjects/subjectConfig";
import { subjectParent } from "../../../services/subjects/subjectParent";
import { useRegisteredSubjectBack } from "./subjectBackRegistry";
import { ArrowLeft } from "lucide-react";
import { ContentLink } from "../../auth/ContentAccess/ContentAccess";
import { useContext, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { Link, useLocation, useMatch, useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import { prepareNotesNavigation } from "../../../services/notes/notesNavigationEvents";
import { withSubjectOrigin } from "../../../services/subjects/subjectOrigin";
import "./SubjectNavigation.css";

const sections = [
  { label: "Faginnhold", path: "" },
  { label: "Studieplan", path: "fremdrift" },
];
const progressRoutes = ["fremdrift", "studieplan", "bok"];
const lectureSegmentPattern = /^forelesninger\/(f\d+[ab]?|e\d+)(\/|$)/;

export const SubjectNavigation = () => {
  const { user, isLoading } = useContext(AuthContext);
  const { needsSubjectSetup, isLoadingSemesterSubjects } = useSemesterSubjects();
  const match = useMatch("/fag/:subjectId/*");
  const { pathname, search, hash, state } = useLocation();
  const navigate = useNavigate();
  const registeredBack = useRegisteredSubjectBack();
  const [previous, setPrevious] = useState<{ subjectId?: string; search: string }>();
  const pendingNavigation = useRef(false);
  const [saveErrorRoute, setSaveErrorRoute] = useState("");
  const conceptSource = pathname.startsWith("/concepts/") ? conceptSubjectSource(search) : undefined;
  const isConcept = Boolean(conceptSource);
  const subjectId = match?.params.subjectId ?? conceptSource?.subjectId;
  const explicitOrigin = new URLSearchParams(search).has("fra");
  const inheritedSearch = subjectId && previous?.subjectId === subjectId
    ? previous.search
    : "";
  const originSearch = conceptSource?.search ?? (explicitOrigin ? search : inheritedSearch);

  useLayoutEffect(() => {
    // Remembers the origin for the next render, so a subject keeps its ?fra= origin when
    // navigating within it. The state only changes when the origin changes, so this does
    // not cascade. Deriving it from the URL instead would change navigation behaviour.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPrevious(current => current !== undefined && current.subjectId === subjectId && current.search === originSearch
      ? current
      : { subjectId, search: originSearch });
    if (!isConcept && subjectId && !explicitOrigin && originSearch) {
      navigate(withSubjectOrigin(pathname + search + hash, originSearch), { replace: true, state });
    }
  }, [subjectId, explicitOrigin, originSearch, pathname, search, hash, state, navigate, isConcept]);

  if (isLoading || (user && (needsSubjectSetup || isLoadingSemesterSubjects)) || !subjectId) return null;

  const current = match?.params["*"]?.split("/")[0] ?? "";
  const base = `/fag/${encodeURIComponent(subjectId)}`;
  const backSearch = explicitOrigin ? search : new URL(withSubjectOrigin(pathname + search, originSearch), "https://teorem.invalid").search;
  const back = registeredBack
    ? { ...registeredBack, to: withSubjectOrigin(registeredBack.to, originSearch) }
    : conceptSource ? { to: conceptSource.to, label: conceptSource.to.includes("/notater/") ? "Notat" : "Fagressurs" }
    : subjectParent(subjectId, match?.params["*"] ?? "", backSearch);

  // The overview has no section tabs. A plain link back to the reader's subjects replaces them.
  if (match && !match.params["*"] && !isConcept) {
    // Signed-in readers go back to their subjects. Everyone else goes to the catalogue, with the same label as elsewhere.
    const overviewBack = user ? { to: "/min-side", label: "Mine fag" } : { to: back.to, label: "Tilbake til fagkatalogen" };
    return (
      <div className="subject-navigation is-overview">
        <nav className="site-container" aria-label="Fagnavigasjon">
          <Link className="subject-navigation-return" to={overviewBack.to}>
            <ArrowLeft size={17} aria-hidden="true" />
            {overviewBack.label}
          </Link>
        </nav>
      </div>
    );
  }

  // A single lecture has its own side panel with a back link, so the subject row is hidden there.
  // The lecture overview, pensum and other lecture-app pages keep it.
  if (!isConcept && lectureSegmentPattern.test(match?.params["*"] ?? "")) return null;

  const returningToAlgorithmBank = Boolean(subjectConfig(subjectId).algorithmBankSegment) && back.label === "Algoritmebanken";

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
      <nav className="site-container" aria-label="Fagnavigasjon">
        <Link className="subject-navigation-return" to={returningToAlgorithmBank ? back.to + hash : back.to} state={returningToAlgorithmBank ? state : undefined} onClick={event => {
          if (registeredBack?.onBack && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
            event.preventDefault();
            registeredBack.onBack();
          } else void changeSection(event, back.to);
        }}>
          <ArrowLeft size={17} aria-hidden="true" />
          {back.label}
        </Link>
        <span className="subject-navigation-divider" aria-hidden="true" />
        {sections.map(({ label, path }) => {
          const target = path ? `${base}/${path}` : base;
          const to = withSubjectOrigin(target, originSearch);
          const TabLink = path === "fremdrift" ? ContentLink : Link;
          return <TabLink key={label} to={to} onClick={event => void changeSection(event, to)} aria-current={pathname === target ? "page" : (path === "fremdrift" ? progressRoutes.includes(current) : !progressRoutes.includes(current)) ? "location" : undefined}>{label}</TabLink>;
        })}
        {saveErrorRoute === pathname && <p role="alert">Notatet kunne ikke lagres. Rett feilen før du bytter side.</p>}
      </nav>
    </div>
  );
};
