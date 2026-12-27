import { buttonClass } from "../../../components/ui/Button/buttonClass";
import { Button } from "../../../components/ui/Button/Button";
import { ArrowRight, ChevronDown, Plus } from "lucide-react";
import { ContentLink } from "../../../components/auth/ContentAccess/ContentAccess";
import "./SubjectPage.css";
import "./SubjectOverview.css";
import { useContext, useEffect, useMemo, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { SubjectPensum } from "../../../components/subjects/SubjectPensum/SubjectPensum";
import { SubjectResourceCard, SubjectResourceListItem, type ResourceArtId } from "../../../components/subjects/SubjectResourceCard/SubjectResourceCard";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { ProtectedRoute } from "../../../components/auth/ProtectedRoute/ProtectedRoute";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import { subjects } from "../../../subjects/registry";
import { getSubjectFeatures } from "../../../subjects/features";
import { useFeaturePublications } from "../../../hooks/useFeaturePublications";
import { withSubjectOrigin } from "../../../services/subjects/subjectOrigin";
import { hasLectureModule, hasStaticLectures } from "../../../services/subjects/subjectContent";
import { useSubjectPensum } from "../../../hooks/useSubjectPensum";
import { useSubjectProgress } from "../../../hooks/useSubjectProgress";
import { useCurriculumProgress } from "../../../hooks/useCurriculumProgress";
import { readRecentLearning } from "../../../hooks/useRecentLearning";
import { SubjectProgress } from "./SubjectProgress";
import { SubjectPageHeader } from "../../../components/subjects/SubjectPageHeader/SubjectPageHeader";
import { OfferPanel } from "../../../components/content/OfferPanel/OfferPanel";
import { useLectureAccess, useSubjectOffers } from "../../../hooks/useContentAccess";
import { lockedFeatureIds, offerItemLabels } from "../../../services/content/contentAccess";

type Section = "laer-pensum" | "studiemateriale" | "oving";

// Where each old section link lands on the overview. The overview has one resource area for both.
const SECTION_ANCHOR: Record<Section, string> = { "laer-pensum": "pensum", studiemateriale: "ressurser", oving: "ressurser" };

// The study tools come first, then the secondary resources. The study plan and books come last.
const RESOURCE_ORDER = ["flashcards", "exams", "algorithm_bank", "summary", "practice", "pdfs", "notes", "videos", "study"];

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
  // Lock and free marks for the lectures of the pensum, and the offers of the subject. The server answers every question.
  const pensumKeys = pensum.groups.flatMap(group => group.items.map(item => item.id));
  const access = useLectureAccess(subjectId, "curriculum", pensumKeys);
  const offers = useSubjectOffers(subjectId);

  useEffect(() => {
    if (section) document.getElementById(SECTION_ANCHOR[section])?.scrollIntoView({ block: "nearest" });
  }, [section]);

  const recent = useMemo(() => readRecentLearning(user?.id), [user?.id]);

  const subject = subjects.find(item => item.id === subjectId);
  const saved = semesterSubjects.find(item => item.subjectId === subjectId);
  const code = saved?.customCode ?? subject?.code;
  const name = saved?.customName ?? subject?.name;
  if (!code || !name) return <main className="subject-page page-container"><h1>Fant ikke faget</h1></main>;

  const link = (path: string) => withSubjectOrigin(`/fag/${encodeURIComponent(subjectId)}/${path}`, search);
  const destination = pathname + search;
  const features = getSubjectFeatures(subjectId).map(feature => ({
    ...feature, published: publications?.get(feature.id) === true,
  }));
  const resourceFeatures = features.filter(feature => feature.id !== "curriculum");
  // Pages in the lecture module follow the pensum's visibility. The exam resource ("Eksamen") is one feature
  // for every subject, so the lecture module only contributes the pensum summary.
  const summaryItems = !curriculumVisible ? []
    : hasStaticLectures(subjectId) || hasLectureModule(subjectId)
      ? [{ id: "summary", title: "Pensumoppsummering", path: "forelesninger/pensum", published: true }]
      : [];
  // Where students cannot see the course notes, the administrator goes straight to their own notes. Elsewhere the
  // notes card is enough, since the side panel there switches between the two.
  const privateItems = isAdmin && publications !== undefined && publications?.get("notes") !== true
    ? [{ id: "notes", title: "Mine notater", path: "mine-notater", published: true }] : [];
  const resources = [...resourceFeatures.filter(feature => feature.published), ...summaryItems, ...privateItems]
    .sort((a, b) => resourceRank(a.id) - resourceRank(b.id));
  // Features that are not published yet are only shown to admins, who can open them before students see them.
  const later = isAdmin ? resourceFeatures.filter(feature => !feature.published).sort((a, b) => resourceRank(a.id) - resourceRank(b.id)) : [];
  const ready = publications !== undefined || isAdmin;

  const hasPensum = curriculumVisible && (pensum.loading || pensum.error || pensum.groups.length > 0);
  const hasResources = resources.length > 0 || later.length > 0;
  const progressData = resourceProgress.subjectProgress;
  const progressKnown = signedIn && !resourceProgress.isLoading && !resourceProgress.errorMessage;
  const progressReady = progressKnown && progressData.total > 0;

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

  // Offers to buy: paid offers the signed-in user does not have yet. Free offers are never sold, and a finished purchase hides the offer.
  const salesOffers = progress ? [] : (offers ?? []).filter(offer => offer.price_ore > 0 && !offer.owned);
  const lectureTitles = new Map(pensumItems.map(item => [item.id, item.title]));
  const lockedFeatures = lockedFeatureIds(offers ?? []);

  return <main className={progress ? "subject-page page-container subject-page-tabs" : "subject-page page-container subject-overview"}>
    {progress ? <>
      <SubjectPageHeader subjectId={subjectId} title="Fremdrift" description={`Hvordan du ligger an i ${name}.`} />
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

          {continueTarget && <ContentLink className={buttonClass("primary", "medium", "subject-overview-resume")} to={continueTarget.to}>
            {continueTarget.label} <ArrowRight size={16} aria-hidden="true" />
          </ContentLink>}
        </div>

        {(!signedIn || (!saved && subject)) && <div className="subject-save subject-overview-save">
          {!signedIn ? <ContentLink className={buttonClass()} to={destination}>Logg inn for tilgang</ContentLink>
            : <Button variant="quiet" disabled={saving || Boolean(semesterSubjectsError)}
              onClick={async () => {
                setSaving(true);
                setSaveError(!(await addSubject(subjectId)));
                setSaving(false);
              }}><Plus size={18} /> {saving ? "Legger til fag…" : "Legg til i Mine fag"}</Button>}
          {signedIn && (semesterSubjectsError || saveError) && <p role="alert">{semesterSubjectsError || "Kunne ikke lagre fagvalget. Prøv igjen."}</p>}
        </div>}
      </header>

      {salesOffers.length > 0 && <section className="subject-offers" aria-label="Kjøp tilgang">
        {salesOffers.map(offer => <OfferPanel key={offer.id} offer={offer} headingLevel={2}
          includes={offerItemLabels(offer, key => lectureTitles.get(key))} signedIn={Boolean(user)}
          returnPath={`/#/fag/${subjectId}`} />)}
      </section>}

      {publications === undefined && <LoadingPlaceholder label="Laster publiseringsstatus…" />}
      {publications === null && <p role="alert">Kunne ikke hente publiseringsstatus.</p>}

      {ready && <div className={`subject-overview-body${hasPensum && hasResources ? " is-split" : ""}`}>
        {hasPensum && <SubjectPensum groups={pensum.groups} loading={pensum.loading} error={pensum.error}
          all={pensum.allPath === "forelesninger" ? undefined : { href: pensum.allPath, label: "Alle temaer" }}
          link={link} reviewed={pensum.trackable && reviewed.isKnown ? reviewed.completed : undefined}
          topicProgress={progressKnown ? topicMap(progressData.topicProgress) : undefined} access={access} />}

        {hasResources && <aside className="subject-resources" id="ressurser" aria-labelledby="subject-resources-title">
          <h2 id="subject-resources-title">Læringsressurser</h2>
          {resources.length > 0 && <div className="subject-resources-grid">
            {resources.map(feature => <SubjectResourceCard key={feature.path} id={feature.id as ResourceArtId} title={feature.title}
              link={link(feature.path)} tone={RESOURCE_TONE[feature.id]} locked={lockedFeatures.has(feature.id)} />)}
          </div>}
          {later.length > 0 && <div className="subject-resources-later">
            <button type="button" className="subject-overview-later-toggle" aria-expanded={laterOpen}
              aria-controls="subject-overview-later" onClick={() => setLaterOpen(open => !open)}>
              Under utvikling <ChevronDown size={15} aria-hidden="true" className={laterOpen ? "is-open" : undefined} />
            </button>
            {laterOpen && <ul id="subject-overview-later" className="subject-overview-later-list">
              {later.map(feature => <SubjectResourceListItem key={feature.path} title={feature.title}
                link={link(feature.path)} tone={RESOURCE_TONE[feature.id]} locked={lockedFeatures.has(feature.id)} />)}
            </ul>}
          </div>}
        </aside>}
      </div>}
    </>}
  </main>;
}

function topicMap(topics: { topicId: string; completed: number; total: number }[]) {
  return new Map(topics.map(topic => [topic.topicId, { completed: topic.completed, total: topic.total }]));
}

