import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";
import { useEffect, useState } from "react";
import { NavLink, Outlet, useParams } from "react-router-dom";
import { BookOpen, Check, LayoutGrid, Pi, Sigma } from "lucide-react";
import { subjects } from "../../../subjects/registry";
import { useCurriculumProgress } from "../../../hooks/useCurriculumProgress";
import { loadCurriculumWorkspace, type CurriculumWorkspace } from "../../../services/subjects/curriculumWorkspaceService";
import { findUnitForTopic } from "../../../services/subjects/curriculumContent";
import { groupUnitsByPart, type CurriculumContext } from "./curriculumContext";
import "./CurriculumLayout.css";
import { Button } from "../../ui/Button/Button";

export function CurriculumLayout() {
  const { subjectId = "" } = useParams();
  return <SubjectCurriculum key={subjectId} subjectId={subjectId} />;
}

function SubjectCurriculum({ subjectId }: { subjectId: string }) {
  const { topicId, subtopicId, unitId } = useParams();
  const [workspace, setWorkspace] = useState<CurriculumWorkspace | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [outlineOpen, setOutlineOpen] = useState(() => window.matchMedia("(min-width: 901px)").matches);
  const progress = useCurriculumProgress(subjectId);
  const subject = subjects.find(item => item.id === subjectId);

  useEffect(() => {
    let cancelled = false;
    loadCurriculumWorkspace(subjectId).then(result => { if (!cancelled) setWorkspace(result); })
      .catch(error => {
        console.error("Kunne ikke hente pensumoversikten:", error);
        if (!cancelled) setErrorMessage("Kunne ikke hente pensumstrukturen.");
      });
    return () => { cancelled = true; };
  }, [subjectId]);

  const units = workspace?.units ?? [];
  const activeUnit = unitId ? units.find(unit => unit.id === unitId) : findUnitForTopic(units, topicId, subtopicId);
  const completedCount = units.filter(unit => progress.completed.has(unit.id)).length;
  const showCount = workspace !== null && progress.isKnown;
  const close = () => { if (window.matchMedia("(max-width: 900px)").matches) setOutlineOpen(false); };
  const base = `/fag/${subjectId}/tema`;
  const context: CurriculumContext = { subjectId, workspace, isLoading: !workspace && !errorMessage, errorMessage, progress };

  return <div className={`site-container site-workspace curriculum-layout${outlineOpen ? "" : " is-collapsed"}`}>
    <aside className="curriculum-sidebar">
      <header className="curriculum-sidebar-header">
        <h2>{subject?.name ?? "Pensum"}</h2>
        {/* Keep the row while the structure loads, so the menu does not change height when the count appears. */}
        <div className="curriculum-progress" aria-label={showCount ? `${completedCount} av ${units.length} temaer gjennomgått` : undefined} aria-hidden={showCount ? undefined : true}>
          <span>Gjennomgått</span>
          <span className="curriculum-progress-bar" aria-hidden="true"><span style={{ width: `${units.length ? (completedCount / units.length) * 100 : 0}%` }} /></span>
          <span className="curriculum-progress-count">{showCount ? `${completedCount}/${units.length}` : "\u00a0"}</span>
        </div>
      </header>
      <Button variant="quiet" size="small" className="curriculum-toggle" aria-expanded={outlineOpen} aria-controls="curriculum-navigation" onClick={() => setOutlineOpen(!outlineOpen)}>
        {outlineOpen ? "Skjul innholdsliste" : "Vis innholdsliste"}
      </Button>
      <nav id="curriculum-navigation" aria-label="Pensum" className={outlineOpen ? "curriculum-navigation is-open" : "curriculum-navigation"}>
        <ul>
          <li><NavLink end to={base} onClick={close} className="curriculum-tool"><LayoutGrid size={17} aria-hidden="true" />Oversikt</NavLink></li>
        </ul>
        <p className="curriculum-nav-heading">Verktøy</p>
        <ul>
          <li><NavLink to={`${base}/formler`} onClick={close} className="curriculum-tool"><Sigma size={17} aria-hidden="true" />Formelsamling</NavLink></li>
          <li><NavLink to={`${base}/symboler`} onClick={close} className="curriculum-tool"><Pi size={17} aria-hidden="true" />Symboler</NavLink></li>
          <li><NavLink to={`${base}/begreper`} onClick={close} className="curriculum-tool"><BookOpen size={17} aria-hidden="true" />Begreper</NavLink></li>
        </ul>
        {errorMessage ? <p role="alert" className="curriculum-nav-message">{errorMessage}</p>
          : !workspace ? <LoadingPlaceholder label="Laster temaer…" />
          : units.length === 0 ? <p className="curriculum-nav-message">Ingen temaer ennå.</p>
          : groupUnitsByPart(units).map((part, index) => <div key={part.name ?? index} className="curriculum-part">
            {part.name && <p className="curriculum-nav-heading">{part.name}</p>}
            <ul>{part.units.map(unit => {
              const active = unit.id === activeUnit?.id;
              const done = progress.completed.has(unit.id);
              return <li key={unit.id}>
                <NavLink to={`${base}/pensum/${unit.id}`} onClick={close}
                  className={`curriculum-unit-link${active ? " is-active" : ""}${done ? " is-done" : ""}`}>
                  {unit.number && <span className="curriculum-unit-number">{unit.number}</span>}
                  <span className="curriculum-unit-title">{unit.title}</span>
                  {done && <Check className="curriculum-unit-check" size={15} aria-label="Gjennomgått" />}
                </NavLink>
              </li>;
            })}</ul>
          </div>)}
      </nav>
    </aside>
    <div className="curriculum-content site-workspace-content"><Outlet context={context} /></div>
  </div>;
}
