import { Plus } from "lucide-react";
import { ContentLink } from "../../../components/auth/ContentAccess/ContentAccess";
import "./SubjectPage.css";
import { useContext, useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { SubjectFeatureCard } from "../../../components/subjects/SubjectFeatureCard/SubjectFeatureCard";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { ProtectedRoute } from "../../../components/auth/ProtectedRoute/ProtectedRoute";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import { subjects } from "../../../data/subjects";
import { getCurriculumConfig } from "../../../data/curriculum";
import { COURSE_LECTURES } from "../../../data/tdt4120-forelesninger/lectureIndex";
import { practiceQuestions } from "../../../data/practiceQuestions";
import { getSubjectFeatureCounts } from "../../../services/subjects/subjectContentCountService";
import { hasStaticLectures } from "../../../services/subjects/subjectContent";
import { withSubjectOrigin } from "../../../services/subjects/subjectOrigin";
import { SubjectProgress } from "./SubjectProgress";

type Section = "laer-pensum" | "studiemateriale" | "oving";

export function SubjectPage({ progress = false, section }: { progress?: boolean; section?: Section }) {
  const { subjectId = "" } = useParams();
  const { user, isLoading } = useContext(AuthContext);
  if (isLoading) return <LoadingPlaceholder label="Laster fag…" />;
  const page = <SubjectContent key={subjectId} subjectId={subjectId} progress={progress} section={section} signedIn={Boolean(user)} />;
  return user || progress ? <ProtectedRoute>{page}</ProtectedRoute> : page;
}

function SubjectContent({ subjectId, progress, section, signedIn }: { subjectId: string; progress: boolean; section?: Section; signedIn: boolean }) {
  const { pathname, search } = useLocation();
  const { semesterSubjects, semesterSubjectsError, addSubject } = useSemesterSubjects();
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [counts, setCounts] = useState<Awaited<ReturnType<typeof getSubjectFeatureCounts>>>();

  useEffect(() => {
    if (progress || !subjectId || !signedIn) return;
    let active = true;
    void getSubjectFeatureCounts(subjectId).then(result => {
      if (active) setCounts(result);
    });
    return () => { active = false; };
  }, [subjectId, progress, signedIn]);

  useEffect(() => {
    if (section) document.getElementById(section === "laer-pensum" ? "studiemateriale" : section)?.scrollIntoView({ block: "nearest" });
  }, [section]);

  const subject = subjects.find(item => item.id === subjectId);
  const saved = semesterSubjects.find(item => item.subjectId === subjectId);
  const code = saved?.customCode ?? subject?.code;
  const name = saved?.customName ?? subject?.name;
  if (!code || !name) return <main className="subject-page site-container"><h1>Fant ikke faget</h1></main>;

  const link = (path: string) => withSubjectOrigin(`/fag/${encodeURIComponent(subjectId)}/${path}`, search);
  const destination = pathname + search;
  const count = (kind: keyof Awaited<ReturnType<typeof getSubjectFeatureCounts>>) => signedIn ? counts?.[kind] : undefined;
  const lectures = hasStaticLectures(subjectId);
  const units = getCurriculumConfig(subjectId)?.units;
  const curriculumCount = lectures ? COURSE_LECTURES.filter(lecture => lecture.ready).length : (count("topics") || units?.length || count("topics"));
  const practice = practiceQuestions.filter(item => item.subjectId === subjectId).length;
  const materials = [
    { title: "Pensumgjennomgang", description: lectures
      ? "Forstå pensum steg for steg med figurer, forklaringer og interaktive simuleringer."
      : "Utforsk publiserte temaer og undertemaer i faget.", path: lectures ? "forelesninger" : "tema",
      total: curriculumCount, summary: quantity(curriculumCount, lectures ? "forelesning" : "tema", lectures ? "forelesninger" : "temaer") },
    { title: "Notater", description: "Les fagnotater og sammendrag.", path: "notater",
      total: count("notes"), summary: quantity(count("notes"), "notat", "notater") },
    { title: "Forelesningsnotater", description: "Finn forelesningsnotater og presentasjoner.", path: "pdfs",
      total: count("pdfs"), summary: quantity(count("pdfs"), "forelesningsnotat", "forelesningsnotater") },
    { title: "Videoer", description: "Finn videoer til fagets temaer.", path: "videoer",
      total: count("videos"), summary: quantity(count("videos"), "video", "videoer") },
  ];
  const practiceFeatures = [
    { title: "Oppgaver", description: "Øv med flervalg og tallsvar.", path: "oppgaver",
      total: practice, summary: quantity(practice, "øvingsoppgave", "øvingsoppgaver") },
    { title: "Flashcards", description: "Repeter begreper med flashcards.", path: "flashcards",
      total: count("flashcards"), summary: quantity(count("flashcards"), "flashcard", "flashcards") },
    { title: "Tidligere eksamener", description: "Finn tidligere eksamener og se oppgaveoversikten.", path: "eksamen",
      total: count("exams"), summary: quantity(count("exams"), "eksamen", "eksamener") },
  ];

  const groups = [
    { id: "studiemateriale", title: "Studiemateriale", features: materials.filter(feature => feature.total !== 0) },
    { id: "oving", title: "Øving og eksamensforberedelser", features: practiceFeatures.filter(feature => feature.total !== 0) },
    { id: "under-utvikling", title: "Under utvikling", features: [...materials, ...practiceFeatures].filter(feature => feature.total === 0) },
  ];

  return <main className="subject-page site-container subject-page-tabs">
    <header className="public-subject-heading">
      <p className="page-label">{code}</p>
      <h1>{name}</h1>
      {subject && <p className="subject-description">{subject.description}</p>}
    </header>

    {progress ? (
      <SubjectProgress key={subjectId} subjectId={subjectId} />
    ) : <>
      {(!signedIn || (!saved && subject)) && <div className="subject-save">
        {!signedIn ? <ContentLink className="logged-out-primary-button" to={destination}>Logg inn for tilgang</ContentLink>
          : <button className="logged-out-primary-button" type="button" disabled={saving || Boolean(semesterSubjectsError)}
            onClick={async () => {
              setSaving(true);
              setSaveError(!(await addSubject(subjectId)));
              setSaving(false);
            }}><Plus size={18} /> {saving ? "Legger til fag…" : "Legg til i Mine fag"}</button>}
        {signedIn && (semesterSubjectsError || saveError) && <p role="alert">{semesterSubjectsError || "Kunne ikke lagre fagvalget. Prøv igjen."}</p>}
      </div>}

      {groups.filter(group => group.features.length > 0).map(({ id, title, features }) => (
        <section key={id} id={id} className="subject-content-section">
          <h2>{title}</h2>
          <div className="subject-features-grid">
            {features.map(feature => <SubjectFeatureCard key={feature.path} title={feature.title}
              description={feature.description} link={link(feature.path)} summary={feature.summary}
              isEmpty={feature.total === 0} />)}
          </div>
        </section>
      ))}
    </>}
  </main>;
}

function quantity(count: number | undefined, singular: string, plural: string) {
  return count ? `${count} ${count === 1 ? singular : plural}` : undefined;
}
