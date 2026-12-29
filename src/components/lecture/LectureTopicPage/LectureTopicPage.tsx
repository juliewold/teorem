// Felles sideoppsett for forelesningssidene. Et fag gir sitt innhold og sin konfigurasjon som props:
// temaene, læringsmålene, oversikten og hvilket fag fremdriften lagres under. Oppsett, temanavigasjon,
// sidepanel, forrige/neste og lesestatus er felles.
import * as React from "react";
import { useLocation } from "react-router-dom";
import { SquareTerminal } from "lucide-react";
import { subjectConfig } from "../../../services/subjects/subjectConfig";
import { openCodeWindow } from "../../code-editor/codeWindowStore";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { LectureTopicProgress } from "../../progress/LectureTopicProgress/LectureTopicProgress";
import { useLectureTopicProgress } from "../../progress/LectureTopicProgress/useLectureTopicProgress";
import { LectureSidebar, type SidebarLecture } from "../LectureSidebar/LectureSidebar";
import { LectureLayout } from "../LectureLayout/LectureLayout";
import { useLectureSidebarOpen } from "../LectureLayout/useLectureSidebarOpen";
import { LectureTopicFooter } from "../LectureTopicFooter/LectureTopicFooter";
import { LectureOverviewHeader, LectureTopicGoals, type LectureGoal } from "../LectureOverview/LectureOverview";
import { progressKey, temaIndex, type TemaRef } from "./temaNavigasjon";

export type LectureTheme = TemaRef & { id: number; title: string; C: () => React.JSX.Element };

export type LectureTopicPageProps<Theme extends LectureTheme> = {
  // Lesestatus lagres under dette faget. Det finnes ingen standardverdi, så hvert fag må si fra om det selv.
  subjectId: string;
  // Teksten over forelesningene i sidepanelet, for eksempel «TDT4160».
  subjectCode: string;
  // Tilbakelenken øverst. Fagsiden er innholdsfortegnelsen for forelesningene.
  subjectHref: string;
  lecture: { key: string; heading: string; title: string; progressLectureKey?: string };
  // Adressen til forelesningen. Temaene får adressen base + "/" + tema-ID.
  base: string;
  themes: readonly Theme[];
  // Forelesningene i sidepanelet. Lenkene bærer med seg søket, slik at ?fra= følger med.
  lectures: readonly SidebarLecture[];
  // Tema-ID fra adressen. Ukjent ID viser oversiktssiden.
  theme: number;
  kicker: (theme: Theme) => string;
  // Læringsmålene for temaet. Null skjuler boksen.
  goals: (theme: Theme) => Omit<LectureGoal, "links">[] | null;
  // Oversikten for forelesningen. Får feilen fra lesestatus, så den kan vise den.
  overview: (state: { error: unknown }) => React.ReactNode;
  // Klassen på oversikten. Stilen for forelesningsoversikten og tema-innhold kan variere mellom fag.
  overviewClassName?: string;
  // Kalles etter at temaet er vist, for eksempel for å tegne matematikk.
  onBodyRendered?: (body: Element | null) => void;
};

export function LectureTopicPage<Theme extends LectureTheme>(props: LectureTopicPageProps<Theme>) {
  const { user } = React.useContext(AuthContext);
  return <LectureTopicPageWithProgress key={user?.id ?? "anonymous"} userId={user?.id} {...props} />;
}

function LectureTopicPageWithProgress<Theme extends LectureTheme>({
  userId, subjectId, subjectCode, subjectHref, lecture, base, themes, lectures, theme,
  kicker, goals, overview, overviewClassName = "lec-ov", onBodyRendered,
}: LectureTopicPageProps<Theme> & { userId?: string }) {
  const topicProgress = useLectureTopicProgress(userId, lecture.progressLectureKey ?? lecture.key, subjectId);
  const { search } = useLocation();
  // Adressen bruker tema-ID, ikke posisjon i listen. Ukjent ID viser oversiktssiden.
  const idx = temaIndex(themes, theme);
  const cur = idx >= 0 ? themes[idx] : null;
  const [sidebarOpen, toggleSidebar] = useLectureSidebarOpen();
  const openEditor = subjectConfig(subjectId).codeEditor ? openCodeWindow : undefined;

  React.useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [idx, lecture.key]);
  // onBodyRendered skal være stabil, for eksempel en modulfunksjon som mathifyRoot.
  React.useEffect(() => { onBodyRendered?.(document.querySelector(".lec-body")); }, [idx, lecture.key, onBodyRendered]);

  const prevHref = idx > 0 ? base + "/" + themes[idx - 1].id : idx === 0 ? base : null;
  const nextHref = idx + 1 < themes.length ? base + "/" + themes[idx + 1].id : null;

  const sidebarLectures = lectures.map(item => ({ ...item, href: item.href + search }));
  const sidebarThemes = themes.map(item => ({
    id: item.id,
    title: item.title,
    href: base + "/" + item.id,
    progress: topicProgress.get(progressKey(item)),
  }));

  const themeGoals = cur ? goals(cur) : null;

  const sidebar = (
    <LectureSidebar subjectCode={subjectCode} lectures={sidebarLectures} currentLectureKey={lecture.key}
      overviewHref={base} themes={sidebarThemes} activeThemeId={cur ? cur.id : null} onOpenEditor={openEditor} />
  );

  return (
    <LectureLayout backHref={subjectHref} backLabel="Fagsiden" sidebar={sidebar}
      sidebarOpen={sidebarOpen} onToggleSidebar={toggleSidebar} toolbarAction={openEditor && (
        <button type="button" className="lec-toggle" onClick={openEditor}>
          <SquareTerminal size={18} aria-hidden="true" />
          <span>Åpne kodeeditor</span>
        </button>
      )}>
      {cur && <LectureOverviewHeader title={cur.title} kicker={kicker(cur)} />}
      {cur ? (
        <div key={lecture.key + "-" + idx} className="lec-body">
          {themeGoals && <LectureTopicGoals goals={themeGoals} />}
          <cur.C />
          <LectureTopicFooter
            progress={<LectureTopicProgress progress={topicProgress.get(progressKey(cur))} ready={topicProgress.ready}
              savingCompleted={topicProgress.isSaving(progressKey(cur), "completed")}
              savingRating={topicProgress.isSaving(progressKey(cur), "rating")} error={topicProgress.error}
              onChange={change => void topicProgress.change(progressKey(cur), change)} />}
            previous={prevHref ? { href: prevHref, label: idx === 0 ? "Oversikten" : "Forrige tema" } : undefined}
            next={nextHref ? { href: nextHref, label: "Neste tema" } : undefined} />
        </div>
      ) : (
        <div key={lecture.key + "-overview"} className={overviewClassName}>
          {overview({ error: topicProgress.error })}
          <LectureTopicFooter next={nextHref ? { href: nextHref, label: "Start undervisningen" } : undefined} />
        </div>
      )}
    </LectureLayout>
  );
}
