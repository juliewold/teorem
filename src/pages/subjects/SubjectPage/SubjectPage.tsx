import { ArrowRight, ChevronDown, Plus, ScrollText } from "lucide-react";
import { ContentLink } from "../../../components/auth/ContentAccess/ContentAccess";
import "./SubjectPage.css";
import "./SubjectOverview.css";
import { useContext, useEffect, useMemo, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { SubjectPensum } from "../../../components/subjects/SubjectPensum/SubjectPensum";
import { SubjectResourceList, type SubjectResource } from "../../../components/subjects/SubjectResourceList/SubjectResourceList";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { ProtectedRoute } from "../../../components/auth/ProtectedRoute/ProtectedRoute";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import { subjects } from "../../../data/subjects";
import { getSubjectFeatures } from "../../../data/subjectFeatures";
import { useFeaturePublications } from "../../../hooks/useFeaturePublications";
import { withSubjectOrigin } from "../../../services/subjects/subjectOrigin";
import { hasStaticLectures } from "../../../services/subjects/subjectContent";
import { useSubjectPensum } from "../../../hooks/useSubjectPensum";
import { useSubjectProgress } from "../../../hooks/useSubjectProgress";
import { useCurriculumProgress } from "../../../hooks/useCurriculumProgress";
import { readRecentLearning } from "../../../hooks/useRecentLearning";
import { SubjectProgress } from "./SubjectProgress";

type Section = "laer-pensum" | "studiemateriale" | "oving";

// Where each old section link lands on the overview. The overview has one resource area for both.
const SECTION_ANCHOR: Record<Section, string> = { "laer-pensum": "pensum", studiemateriale: "ressurser", oving: "ressurser" };

// The study tools come first, then the secondary resources. The study plan and books come last.
const RESOURCE_ORDER = ["flashcards", "exam_bank", "algorithm_bank", "summary", "practice", "exams", "pdfs", "notes", "videos", "study"];

// Short descriptions for the side column. Features without one here use their own description.
const RESOURCE_DESCRIPTION: Record<string, string> = {
  flashcards: "Repeter begreper og formler.",
  exam_bank: "Tidligere oppgaver etter tema.",
  algorithm_bank: "Algoritmer, kjøretider og simuleringer.",
  summary: "Hele pensum samlet på én side.",
  practice: "Flervalg og tallsvar.",
  exams: "Tidligere eksamener.",
  pdfs: "Lysark og forelesningsnotater.",
  notes: "Fagnotater og sammendrag.",
  videos: "Videoer til temaene.",
  study: "Studieplan og pensumbøker.",
};

// Palette colours from the lecture module, varied across the cards.
const RESOURCE_TONE: Record<string, string> = {
  flashcards: "var(--purple)",
  exam_bank: "var(--red)",
  algorithm_bank: "var(--blue)",
  summary: "var(--teal)",
  practice: "var(--orange)",
  exams: "var(--red)",
  pdfs: "var(--blue)",
  notes: "var(--teal)",
  videos: "var(--purple)",
  study: "var(--orange)",
};

const resourceRank = (id: string) => {
  const index = RESOURCE_ORDER.indexOf(id);
  return index === -1 ? RESOURCE_ORDER.length : index;
};

export function SubjectPage({ progress = false, section }: { progress?: boolean; section?: Section }) {
  const { subjectId = "" } = useParams();
  const { user, isLoading } = useContext(AuthContext);
  if (isLoading) return <LoadingPlaceholder label="Laster fag…" />;
  const page = <SubjectContent key={subjectId} subjectId={subjectId} progress={progress} section={section} signedIn={Boolean(user)} />;
  return user || progress ? <ProtectedRoute>{page}</ProtectedRoute> : page;
}

function SubjectContent({ subjectId, progress, section, signedIn }: { subjectId: string; progress: boolean; section?: Section; signedIn: boolean }) {
  const { isAdmin, user } = useContext(AuthContext);
  const publications = useFeaturePublications(progress ? "" : subjectId);
  const { pathname, search } = useLocation();
  const { semesterSubjects, semesterSubjectsError, addSubject } = useSemesterSubjects();
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [laterOpen, setLaterOpen] = useState(false);
  const resourceProgress = useSubjectProgress(!progress && signedIn ? subjectId : undefined);
  const reviewed = useCurriculumProgress(subjectId);
  const curriculumVisible = isAdmin || publications?.get("curriculum") === true;
  const pensum = useSubjectPensum(subjectId, !progress && curriculumVisible);

  useEffect(() => {
    if (section) document.getElementById(SECTION_ANCHOR[section])?.scrollIntoView({ block: "nearest" });
  }, [section]);

  const recent = useMemo(() => readRecentLearning(user?.id), [user?.id]);

  const subject = subjects.find(item => item.id === subjectId);
  const saved = semesterSubjects.find(item => item.subjectId === subjectId);
  const code = saved?.customCode ?? subject?.code;
  const name = saved?.customName ?? subject?.name;
  if (!code || !name) return <main className="subject-page site-container"><h1>Fant ikke faget</h1></main>;

  const link = (path: string) => withSubjectOrigin(`/fag/${encodeURIComponent(subjectId)}/${path}`, search);
  const destination = pathname + search;
  const features = getSubjectFeatures(subjectId).map(feature => ({
    ...feature, published: publications?.get(feature.id) === true,
  }));
  const resourceFeatures = features.filter(feature => feature.id !== "curriculum");
  // The pensum summary belongs to the lecture module, so it follows the pensum's visibility.
  const summaryItems = hasStaticLectures(subjectId) && curriculumVisible
    ? [{ id: "summary", title: "Pensumoppsummering", path: "forelesninger/pensum", published: true, icon: ScrollText, description: "" }] : [];
  const toResource = (feature: { id: string; title: string; path: string; icon: SubjectResource["icon"]; description: string }, locked = false): SubjectResource => ({
    id: feature.id, title: feature.title, icon: feature.icon, link: link(feature.path), tone: RESOURCE_TONE[feature.id], locked,
    description: RESOURCE_DESCRIPTION[feature.id] ?? feature.description,
  });
  const resources = [...resourceFeatures.filter(feature => feature.published), ...summaryItems]
    .sort((a, b) => resourceRank(a.id) - resourceRank(b.id)).map(feature => toResource(feature));
  // Features that are not published yet are only shown to admins, who can open them before students see them.
  const later = isAdmin ? resourceFeatures.filter(feature => !feature.published) : [];
  const ready = publications !== undefined || isAdmin;

  const hasPensum = curriculumVisible && (pensum.loading || pensum.error || pensum.groups.length > 0);
  const hasResources = resources.length > 0 || later.length > 0;
  const progressData = resourceProgress.subjectProgress;
  const progressReady = signedIn && !resourceProgress.isLoading && !resourceProgress.errorMessage && progressData.total > 0;

  // The header action. The browser's resume point wins. Without one, saved progress continues the pensum
  // at the first unreviewed item. Only a reader with no progress at all is told to start.
  const pensumItems = pensum.groups.flatMap(group => group.items);
  const firstPensumPath = pensumItems[0]?.path;
  const resume = recent?.subjectId === subjectId ? recent : undefined;
  const hasProgress = signedIn && (progressData.completed > 0 || reviewed.completed.size > 0);
  const nextUnreviewed = pensum.trackable ? pensumItems.find(item => !reviewed.completed.has(item.id)) : undefined;
  const continueTarget = resume ? { to: resume.to, label: "Fortsett der du slapp" }
    : hasPensum && hasProgress ? { to: link(nextUnreviewed?.path ?? pensum.allPath), label: "Fortsett i pensum" }
    : hasPensum && firstPensumPath ? { to: link(firstPensumPath), label: "Start i pensum" }
    : undefined;

  return <main className={progress ? "subject-page site-container subject-page-tabs" : "subject-page site-container subject-overview"}>
    {progress ? <>
      <header className="public-subject-heading">
        <p className="page-label">{code}</p>
        <h1>{name}</h1>
        {subject && <p className="subject-description">{subject.description}</p>}
      </header>
      <SubjectProgress key={subjectId} subjectId={subjectId} />
    </> : <>
      <header className="subject-overview-head">
        <div className="subject-overview-title">
          <p className="page-label">{code}</p>
          <h1>{name}</h1>
          {subject && <p className="subject-description">{subject.description}</p>}
        </div>

        <div className="subject-overview-actions">
          {progressReady && <div className="subject-overview-progress">
            <div className="subject-overview-progress-row">
              <span>Fremdrift</span>
              <strong>{progressData.progress} %</strong>
            </div>
            <div className="subject-overview-progress-bar" aria-hidden="true">
              <span style={{ width: `${progressData.progress}%` }} />
            </div>
            <ContentLink className="subject-overview-progress-link" to={link("fremdrift")}>
              {progressData.completed} av {progressData.total} ressurser fullført
            </ContentLink>
          </div>}

          {continueTarget && <ContentLink className="subject-overview-resume" to={continueTarget.to}>
            {continueTarget.label} <ArrowRight size={16} aria-hidden="true" />
          </ContentLink>}
        </div>

        {(!signedIn || (!saved && subject)) && <div className="subject-save subject-overview-save">
          {!signedIn ? <ContentLink className="logged-out-primary-button" to={destination}>Logg inn for tilgang</ContentLink>
            : <button className="logged-out-primary-button" type="button" disabled={saving || Boolean(semesterSubjectsError)}
              onClick={async () => {
                setSaving(true);
                setSaveError(!(await addSubject(subjectId)));
                setSaving(false);
              }}><Plus size={18} /> {saving ? "Legger til fag…" : "Legg til i Mine fag"}</button>}
          {signedIn && (semesterSubjectsError || saveError) && <p role="alert">{semesterSubjectsError || "Kunne ikke lagre fagvalget. Prøv igjen."}</p>}
        </div>}
      </header>

      {publications === undefined && <LoadingPlaceholder label="Laster publiseringsstatus…" />}
      {publications === null && <p role="alert">Kunne ikke hente publiseringsstatus.</p>}

      {ready && <div className={`subject-overview-body${hasPensum && hasResources ? " is-split" : ""}`}>
        {hasPensum && <SubjectPensum groups={pensum.groups} loading={pensum.loading} error={pensum.error}
          allHref={pensum.allPath} allLabel={pensum.allPath === "forelesninger" ? "Alle forelesninger" : "Alle temaer"}
          link={link} reviewed={pensum.trackable ? reviewed.completed : undefined}
          topicProgress={signedIn ? topicMap(progressData.topicProgress) : undefined} />}

        {hasResources && <aside className="subject-resources" id="ressurser" aria-labelledby="subject-resources-title">
          <h2 id="subject-resources-title">Læringsressurser</h2>
          {resources.length > 0 && <SubjectResourceList resources={resources} />}
          {later.length > 0 && <div className="subject-resources-later">
            <button type="button" className="subject-overview-later-toggle" aria-expanded={laterOpen}
              aria-controls="subject-overview-later" onClick={() => setLaterOpen(open => !open)}>
              Under utvikling <ChevronDown size={15} aria-hidden="true" className={laterOpen ? "is-open" : undefined} />
            </button>
            {laterOpen && <SubjectResourceList id="subject-overview-later"
              resources={later.sort((a, b) => resourceRank(a.id) - resourceRank(b.id)).map(feature => toResource(feature))} />}
          </div>}
        </aside>}
      </div>}
    </>}
  </main>;
}

function topicMap(topics: { topicId: string; completed: number; total: number }[]) {
  return new Map(topics.map(topic => [topic.topicId, { completed: topic.completed, total: topic.total }]));
}

